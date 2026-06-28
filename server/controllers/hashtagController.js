import Hashtag from "../models/Hashtag.js";
import Post from "../models/Post.js";

// Extract hashtags from text
export const extractHashtags = (text) => {
  const regex = /#\w+/g;
  const tags = text.match(regex) || [];
  return tags.map(tag => tag.substring(1).toLowerCase());
};

// Update hashtag counts when post is created
export const updateHashtagsOnPostCreate = async (text, postId) => {
  const tags = extractHashtags(text);
  
  for (const tag of tags) {
    const hashtag = await Hashtag.findOne({ tag });
    if (hashtag) {
      hashtag.count += 1;
      hashtag.posts.push(postId);
      hashtag.lastUsedAt = new Date();
      await hashtag.save();
    } else {
      await Hashtag.create({ tag, count: 1, posts: [postId] });
    }
  }
};

// Get trending hashtags
export const getTrendingHashtags = async (req, res) => {
  try {
    const trending = await Hashtag.find()
      .sort({ count: -1, lastUsedAt: -1 })
      .limit(10)
      .select("tag count");
    
    res.json(trending);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get posts by hashtag
export const getPostsByHashtag = async (req, res) => {
  try {
    const { tag } = req.params;
    const hashtag = await Hashtag.findOne({ tag: tag.toLowerCase() })
      .populate({
        path: "posts",
        populate: { path: "author", select: "name username profilePic" }
      });
    
    if (!hashtag) {
      return res.json([]);
    }
    
    res.json(hashtag.posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
