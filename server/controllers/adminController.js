import User from "../models/User.js";
import Post from "../models/Post.js";

export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};
export const getAllPosts = async (req, res) => {
  const posts = await Post.find().populate("author", "name username");
  res.json(posts);
};
export const deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};
