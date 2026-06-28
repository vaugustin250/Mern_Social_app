import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import Notification from "../models/Notification.js";
import cloudinary from "../utils/cloudinary.js";
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { updateHashtagsOnPostCreate } from "./hashtagController.js";

// 🔧 Configure Cloudinary storage for Multer
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "social_posts",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});

export const upload = multer({ storage });

// ✅ Create Post
export const createPost = async (req, res) => {
  try {
    console.log("📩 Incoming post:", req.body);
    console.log("📷 File info:", req.file);

    const { text } = req.body;
    if (!text && !req.file) {
      return res.status(400).json({ message: "Post must contain text or image" });
    }

    const imageUrl = req.file?.path || "";

    const post = new Post({
      author: req.userId,
      text,
      image: imageUrl,
    });

    await post.save();
    
    // Update hashtags
    if (text) {
      await updateHashtagsOnPostCreate(text, post._id);
    }
    
    res.status(201).json(post);
  } catch (err) {
    console.error("❌ Post creation error:", err);
    res.status(500).json({ message: "Failed to create post", error: err.message });
  }
};

// ✅ Get feed
export const getFeed = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name username profilePic")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    console.error("❌ Feed error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Like post
export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const idx = post.likes.indexOf(req.userId);
    if (idx === -1) {
      post.likes.push(req.userId);
      if (String(post.author) !== req.userId) {
        await Notification.create({
          recipient: post.author,
          sender: req.userId,
          type: "like",
          post: post._id,
        });
      }
    } else {
      post.likes.splice(idx, 1);
    }

    await post.save();
    res.json(post);
  } catch (err) {
    console.error("❌ Like error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Comment on post
export const commentPost = async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = new Comment({
      author: req.userId,
      post: post._id,
      text,
    });

    await comment.save();
    post.comments.push(comment._id);
    await post.save();

    if (String(post.author) !== req.userId) {
      await Notification.create({
        recipient: post.author,
        sender: req.userId,
        type: "comment",
        post: post._id,
      });
    }

    res.json(comment);
  } catch (err) {
    console.error("❌ Comment error:", err);
    res.status(500).json({ message: err.message });
  }
};
