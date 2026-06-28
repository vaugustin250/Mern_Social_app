import User from "../models/User.js";

export const createCollection = async (req, res) => {
  try {
    const { name, description, isPublic } = req.body;
    const userId = req.userId;
    
    if (!name) {
      return res.status(400).json({ message: "Collection name is required" });
    }
    
    const user = await User.findById(userId);
    user.collections.push({
      name,
      description: description || "",
      isPublic: isPublic || false,
      posts: []
    });
    
    await user.save();
    res.status(201).json(user.collections[user.collections.length - 1]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addPostToCollection = async (req, res) => {
  try {
    const { collectionId, postId } = req.body;
    const userId = req.userId;
    
    const user = await User.findById(userId);
    const collection = user.collections.id(collectionId);
    
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }
    
    if (collection.posts.includes(postId)) {
      return res.status(400).json({ message: "Post already in collection" });
    }
    
    collection.posts.push(postId);
    await user.save();
    
    res.json(collection);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCollections = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId)
      .select("collections")
      .populate("collections.posts");
    
    res.json(user.collections);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCollection = async (req, res) => {
  try {
    const { collectionId } = req.params;
    const userId = req.userId;
    
    const user = await User.findById(userId);
    user.collections.id(collectionId).remove();
    
    await user.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
