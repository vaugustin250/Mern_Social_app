import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/friends.css";

const Friends = () => {
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [activeTab, setActiveTab] = useState("friends");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getAPI = () => {
    const token = localStorage.getItem("token");
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  // Fetch friends
  const fetchFriends = async () => {
    try {
      setLoading(true);
      const API = getAPI();
      const { data } = await API.get("/friends/my-friends");
      setFriends(data);
    } catch (err) {
      console.error("Error fetching friends:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch friend requests
  const fetchRequests = async () => {
    try {
      const API = getAPI();
      const { data } = await API.get("/friends/requests");
      setFriendRequests(data);
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  // Search users
  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      const API = getAPI();
      const { data } = await API.get(`/users/search?query=${query}`);
      setSearchResults(data);
    } catch (err) {
      console.error("Error searching users:", err);
    }
  };

  // Send friend request
  const sendFriendRequest = async (userId) => {
    try {
      const API = getAPI();
      await API.post(`/friends/${userId}/request`);
      alert("Friend request sent!");
      setSearchResults(searchResults.filter(u => u._id !== userId));
    } catch (err) {
      alert(err.response?.data?.message || "Error sending request");
    }
  };

  // Accept friend request
  const acceptRequest = async (userId) => {
    try {
      const API = getAPI();
      await API.post(`/friends/${userId}/accept`);
      setFriendRequests(friendRequests.filter(r => r.from._id !== userId));
      fetchFriends();
    } catch (err) {
      console.error("Error accepting request:", err);
    }
  };

  // Decline friend request
  const declineRequest = async (userId) => {
    try {
      const API = getAPI();
      await API.post(`/friends/${userId}/decline`);
      setFriendRequests(friendRequests.filter(r => r.from._id !== userId));
    } catch (err) {
      console.error("Error declining request:", err);
    }
  };

  // Remove friend
  const removeFriend = async (userId) => {
    if (!window.confirm("Remove this friend?")) return;

    try {
      const API = getAPI();
      await API.post(`/friends/${userId}/remove`);
      setFriends(friends.filter(f => f._id !== userId));
    } catch (err) {
      console.error("Error removing friend:", err);
    }
  };

  useEffect(() => {
    fetchFriends();
    fetchRequests();
  }, []);

  return (
    <div className="friends-container">
      <div className="friends-header">
        <h1>Friends & Connections</h1>
      </div>

      <div className="friends-tabs">
        <button
          className={`tab-btn ${activeTab === "friends" ? "active" : ""}`}
          onClick={() => setActiveTab("friends")}
        >
          Friends ({friends.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "requests" ? "active" : ""}`}
          onClick={() => setActiveTab("requests")}
        >
          Requests ({friendRequests.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "discover" ? "active" : ""}`}
          onClick={() => setActiveTab("discover")}
        >
          Discover
        </button>
      </div>

      {/* Friends Tab */}
      {activeTab === "friends" && (
        <div className="tab-content">
          {loading ? (
            <p className="loading">Loading friends...</p>
          ) : friends.length === 0 ? (
            <p className="empty-state">
              You don't have any friends yet. Send friend requests!
            </p>
          ) : (
            <div className="friends-grid">
              {friends.map((friend) => (
                <div key={friend._id} className="friend-card">
                  <img
                    src={friend.profilePic || "https://via.placeholder.com/150"}
                    alt={friend.name}
                    className="friend-avatar"
                  />
                  <h3>{friend.name}</h3>
                  <p className="username">@{friend.username}</p>
                  <p className="bio">{friend.bio || "No bio"}</p>
                  <div className="friend-actions">
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => navigate(`/messages?userId=${friend._id}`)}
                    >
                      Message
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFriend(friend._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Friend Requests Tab */}
      {activeTab === "requests" && (
        <div className="tab-content">
          {friendRequests.length === 0 ? (
            <p className="empty-state">No friend requests</p>
          ) : (
            <div className="requests-list">
              {friendRequests.map((request) => (
                <div key={request.from._id} className="request-item">
                  <img
                    src={
                      request.from.profilePic || "https://via.placeholder.com/100"
                    }
                    alt={request.from.name}
                    className="request-avatar"
                  />
                  <div className="request-info">
                    <h4>{request.from.name}</h4>
                    <p>@{request.from.username}</p>
                  </div>
                  <div className="request-actions">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => acceptRequest(request.from._id)}
                    >
                      ✓ Accept
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => declineRequest(request.from._id)}
                    >
                      ✗ Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Discover Tab */}
      {activeTab === "discover" && (
        <div className="tab-content">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for users..."
              value={searchQuery}
              onChange={handleSearch}
              className="search-input"
            />
          </div>

          {searchResults.length === 0 && searchQuery.length > 0 ? (
            <p className="empty-state">No users found</p>
          ) : (
            <div className="search-results">
              {searchResults.map((user) => (
                <div key={user._id} className="user-result">
                  <img
                    src={user.profilePic || "https://via.placeholder.com/100"}
                    alt={user.name}
                    className="result-avatar"
                  />
                  <div className="result-info">
                    <h4>{user.name}</h4>
                    <p>@{user.username}</p>
                    <p className="bio">{user.bio || "No bio"}</p>
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => sendFriendRequest(user._id)}
                  >
                    + Add Friend
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Friends;
