import ScheduledPost from "../models/ScheduledPost.js";
import Post from "../models/Post.js";
import { updateHashtagsOnPostCreate } from "./hashtagController.js";

export const schedulePost = async (req, res) => {
  try {
    const { text, image, scheduledAt } = req.body;
    const userId = req.userId;
    
    if (!scheduledAt) {
      return res.status(400).json({ message: "Schedule time is required" });
    }
    
    const scheduledTime = new Date(scheduledAt);
    if (scheduledTime <= new Date()) {
      return res.status(400).json({ message: "Schedule time must be in the future" });
    }
    
    // Extract hashtags
    const hashtagRegex = /#\w+/g;
    const hashtags = text.match(hashtagRegex) || [];
    const cleanHashtags = hashtags.map(tag => tag.substring(1).toLowerCase());
    
    const scheduledPost = new ScheduledPost({
      author: userId,
      text,
      image: image || "",
      scheduledAt: scheduledTime,
      hashtags: cleanHashtags
    });
    
    await scheduledPost.save();
    res.status(201).json(scheduledPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getScheduledPosts = async (req, res) => {
  try {
    const userId = req.userId;
    const posts = await ScheduledPost.find({ author: userId })
      .sort({ scheduledAt: 1 });
    
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const cancelScheduledPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.userId;
    
    const scheduledPost = await ScheduledPost.findById(postId);
    if (!scheduledPost) {
      return res.status(404).json({ message: "Scheduled post not found" });
    }
    
    if (scheduledPost.author.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    
    await ScheduledPost.findByIdAndDelete(postId);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Function to publish scheduled posts (run periodically via cron job)
export const publishScheduledPosts = async () => {
  try {
    const now = new Date();
    const postsToPublish = await ScheduledPost.find({
      scheduledAt: { $lte: now },
      isPublished: false
    });
    
    for (const scheduledPost of postsToPublish) {
      // Create actual post
      const newPost = new Post({
        author: scheduledPost.author,
        text: scheduledPost.text,
        image: scheduledPost.image
      });
      
      await newPost.save();
      
      // Update hashtags
      await updateHashtagsOnPostCreate(scheduledPost.text, newPost._id);
      
      // Mark as published
      scheduledPost.isPublished = true;
      scheduledPost.publishedPostId = newPost._id;
      await scheduledPost.save();
      
      console.log(`✅ Scheduled post published: ${newPost._id}`);
    }
  } catch (err) {
    console.error("Error publishing scheduled posts:", err);
  }
};

// Setup cron job to run every minute
export const setupScheduledPostCron = () => {
  setInterval(publishScheduledPosts, 60000); // Run every minute
};
