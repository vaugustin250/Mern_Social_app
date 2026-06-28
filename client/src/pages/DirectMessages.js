import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import io from "socket.io-client";
import { useSearchParams } from "react-router-dom";
import "../styles/direct-messages.css";

const DirectMessages = () => {
  const [searchParams] = useSearchParams();
  const initialUserId = searchParams.get("userId");
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState(new Set());
  const messagesEndRef = useRef(null);
  const token = localStorage.getItem("token");
  const currentUserId = localStorage.getItem("userId");

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  // Fetch conversations
  const fetchConversations = async () => {
    try {
      setLoading(true);
      const API = getAPI();
      const { data } = await API.get("/chat/conversations/list");
      setConversations(data);
    } catch (err) {
      console.error("Error fetching conversations:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch messages for selected chat
  const fetchMessages = async (userId) => {
    try {
      const API = getAPI();
      const { data } = await API.get(`/chat?withUserId=${userId}`);
      setMessages(data);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  // Fetch a specific user and select them for chat
  const fetchAndSelectUser = async (userId) => {
    try {
      const API = getAPI();
      const { data } = await API.get(`/users/${userId}`);
      setSelectedChat(data);
      await fetchMessages(userId);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  // Initialize Socket.io
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const newSocket = io(window.location.origin, {
      auth: { token },
    });

    newSocket.on("connect", () => {
      console.log("Connected to socket server");
      newSocket.emit("userOnline", currentUserId);
    });

    newSocket.on("receiveDirectMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    newSocket.on("userTyping", (data) => {
      if (selectedChat && data.from === selectedChat._id) {
        setIsTyping(true);
      }
    });

    newSocket.on("userStopTyping", () => {
      setIsTyping(false);
    });

    newSocket.on("userStatusChanged", (data) => {
      setOnlineUsers((prev) => {
        const updated = new Set(prev);
        if (data.status === "online") {
          updated.add(data.userId);
        } else {
          updated.delete(data.userId);
        }
        return updated;
      });
    });

    setSocket(newSocket);

    return () => newSocket.close();
  }, [token, currentUserId]);

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedChat) return;

    try {
      const API = getAPI();
      const { data } = await API.post("/chat", {
        to: selectedChat._id,
        text: messageText,
      });

      setMessages((prev) => [...prev, data]);
      setMessageText("");

      // Emit through socket
      socket?.emit("sendDirectMessage", {
        to: selectedChat._id,
        from: currentUserId,
        message: messageText,
        timestamp: new Date(),
      });

      socket?.emit("stopTyping", {
        to: selectedChat._id,
        from: currentUserId,
      });

      // Refresh conversations to update last message
      fetchConversations();
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  // Handle typing
  const handleTyping = () => {
    socket?.emit("typing", {
      to: selectedChat._id,
      from: currentUserId,
    });
  };

  const handleStopTyping = () => {
    socket?.emit("stopTyping", {
      to: selectedChat._id,
      from: currentUserId,
    });
  };

  // Delete message
  const deleteMessage = async (messageId) => {
    try {
      const API = getAPI();
      await API.delete(`/chat/${messageId}`);
      setMessages(messages.filter((m) => m._id !== messageId));
    } catch (err) {
      console.error("Error deleting message:", err);
    }
  };

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load initial conversations
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchConversations();
    
    // If userId is in URL params, fetch that user and select them
    if (initialUserId) {
      fetchAndSelectUser(initialUserId);
    }
  }, []);

  // Load messages when chat is selected
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (selectedChat) {
      fetchMessages(selectedChat._id);
    }
  }, [selectedChat]);

  const isUserOnline = selectedChat && onlineUsers.has(selectedChat._id);

  return (
    <div className="direct-messages-container">
      <div className="dm-header">
        <h1>💬 Direct Messages</h1>
      </div>

      <div className="dm-content">
        {/* Conversations List */}
        <div className="conversations-panel">
          <div className="panel-header">
            <h3>Conversations</h3>
          </div>

          {loading ? (
            <p className="loading">Loading conversations...</p>
          ) : conversations.length === 0 ? (
            <p className="empty-state">No conversations yet</p>
          ) : (
            <div className="conversations-list">
              {conversations.map((conv) => (
                <div
                  key={conv.userId}
                  className={`conversation-item ${
                    selectedChat?._id === conv.userId ? "active" : ""
                  }`}
                  onClick={() => setSelectedChat(conv.user)}
                >
                  <div className="conv-avatar-container">
                    <img
                      src={
                        conv.user.profilePic || "https://via.placeholder.com/50"
                      }
                      alt={conv.user.name}
                      className="conv-avatar"
                    />
                    {onlineUsers.has(conv.userId) && (
                      <span className="online-badge"></span>
                    )}
                  </div>
                  <div className="conv-info">
                    <h4>{conv.user.name}</h4>
                    <p className="last-message">
                      {conv.lastMessage.substring(0, 40)}
                      {conv.lastMessage.length > 40 ? "..." : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chat Panel */}
        <div className="chat-panel">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="chat-header">
                <div className="chat-header-info">
                  <img
                    src={
                      selectedChat.profilePic || "https://via.placeholder.com/50"
                    }
                    alt={selectedChat.name}
                    className="chat-avatar"
                  />
                  <div>
                    <h3>{selectedChat.name}</h3>
                    <p className={`status ${isUserOnline ? "online" : ""}`}>
                      {isUserOnline ? "🟢 Online" : "⚫ Offline"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="messages-container">
                {messages.length === 0 ? (
                  <p className="empty-state">
                    No messages yet. Start the conversation!
                  </p>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg._id}
                      className={`message ${
                        msg.from._id === currentUserId ? "sent" : "received"
                      }`}
                    >
                      <div className="message-content">
                        <p>{msg.text}</p>
                        <span className="message-time">
                          {new Date(msg.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                      {msg.from._id === currentUserId && (
                        <button
                          className="delete-btn"
                          onClick={() => deleteMessage(msg._id)}
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))
                )}
                {isTyping && (
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <form className="message-form" onSubmit={sendMessage}>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onFocus={handleTyping}
                  onBlur={handleStopTyping}
                  className="message-input"
                />
                <button type="submit" className="send-btn">
                  Send
                </button>
              </form>
            </>
          ) : (
            <div className="empty-state-large">
              <p>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DirectMessages;
