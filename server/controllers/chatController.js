import Message from "../models/Message.js";
import User from "../models/User.js";

export const sendMessage = async (req, res) => {
  try {
    const { to, text } = req.body;
    const msg = new Message({ from: req.userId, to, text });
    await msg.save();
    
    // Populate sender info
    await msg.populate("from", "name username profilePic");
    await msg.populate("to", "name username profilePic");
    
    res.status(201).json(msg);
  } catch (err) { 
    res.status(500).json({ message: err.message }); 
  }
};

export const getMessages = async (req, res) => {
  try {
    const { withUserId } = req.query;
    const messages = await Message.find({
      $or: [
        { from: req.userId, to: withUserId },
        { from: withUserId, to: req.userId }
      ]
    }).populate("from", "name username profilePic")
     .populate("to", "name username profilePic")
     .sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) { 
    res.status(500).json({ message: err.message }); 
  }
};

// Get conversation list (last message with each user)
export const getConversations = async (req, res) => {
  try {
    const userId = req.userId;
    
    // Get all messages where user is sender or receiver
    const messages = await Message.find({
      $or: [
        { from: userId },
        { to: userId }
      ]
    })
    .populate("from", "name username profilePic")
    .populate("to", "name username profilePic")
    .sort({ createdAt: -1 });

    // Group by conversation partner
    const conversations = {};
    
    messages.forEach(msg => {
      const partnerId = msg.from._id.toString() === userId 
        ? msg.to._id.toString() 
        : msg.from._id.toString();
      
      const partner = msg.from._id.toString() === userId 
        ? msg.to 
        : msg.from;

      if (!conversations[partnerId]) {
        conversations[partnerId] = {
          userId: partnerId,
          user: partner,
          lastMessage: msg.text,
          lastMessageTime: msg.createdAt,
          unread: 0
        };
      }
    });

    // Sort by most recent
    const sortedConversations = Object.values(conversations)
      .sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));

    res.json(sortedConversations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search conversations
export const searchMessages = async (req, res) => {
  try {
    const { query } = req.query;
    const userId = req.userId;

    const messages = await Message.find({
      $or: [
        { from: userId },
        { to: userId }
      ],
      text: { $regex: query, $options: "i" }
    })
    .populate("from", "name username profilePic")
    .populate("to", "name username profilePic")
    .sort({ createdAt: -1 })
    .limit(20);

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete message
export const deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const message = await Message.findById(messageId);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (message.from.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Message.findByIdAndDelete(messageId);
    res.json({ success: true, message: "Message deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

