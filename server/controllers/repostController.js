import Repost from "../models/Repost.js";
import Post from "../models/Post.js";
import Notification from "../models/Notification.js";

export const repostPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { caption } = req.body;
    const userId = req.userId;
    
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    
    // Check if already reposted
    const existingRepost = await Repost.findOne({
      originalPost: postId,
      reposter: userId
    });
    
    if (existingRepost) {
      return res.status(400).json({ message: "Already reposted" });
    }
    
    const repost = new Repost({
      originalPost: postId,
      reposter: userId,
      caption: caption || ""
    });
    
    await repost.save();
    await repost.populate("originalPost reposter", "text author name username profilePic");
    
    // Create notification
    if (post.author.toString() !== userId) {
      await Notification.create({
        recipient: post.author,
        sender: userId,
        type: "repost"
      });
    }
    
    res.status(201).json(repost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeRepost = async (req, res) => {
  try {
    const { repostId } = req.params;
    const userId = req.userId;
    
    const repost = await Repost.findById(repostId);
    if (!repost) {
      return res.status(404).json({ message: "Repost not found" });
    }
    
    if (repost.reposter.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    
    await Repost.findByIdAndDelete(repostId);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRepostsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    
    const reposts = await Repost.find({ originalPost: postId })
      .populate("reposter", "name username profilePic")
      .sort({ createdAt: -1 });
    
    res.json(reposts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRepostCount = async (req, res) => {
  try {
    const { postId } = req.params;
    const count = await Repost.countDocuments({ originalPost: postId });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
