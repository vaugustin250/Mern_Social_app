import Story from "../models/Story.js";
import User from "../models/User.js";

export const createStory = async (req, res) => {
  try {
    const { caption } = req.body;
    const userId = req.userId;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    // Get the image URL from the uploaded file
    const imageUrl = `/uploads/${req.file.filename}`;

    const story = new Story({
      author: userId,
      image: imageUrl,
      caption,
    });

    await story.save();
    await story.populate("author", "name username profilePic isVerified");

    // Add to user's stories
    await User.findByIdAndUpdate(userId, { $push: { stories: story._id } });

    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getFollowingStories = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select("following");

    // Get stories from following users
    const stories = await Story.find({
      author: { $in: user.following }
    })
      .populate("author", "name username profilePic isVerified")
      .populate("views.user", "name username profilePic")
      .sort({ createdAt: -1 });

    res.json(stories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const viewStory = async (req, res) => {
  try {
    const { storyId } = req.params;
    const userId = req.userId;

    const story = await Story.findById(storyId);
    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    // Check if already viewed
    const alreadyViewed = story.views.some(v => v.user.toString() === userId);
    if (!alreadyViewed) {
      story.views.push({ user: userId });
      await story.save();
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteStory = async (req, res) => {
  try {
    const { storyId } = req.params;
    const userId = req.userId;

    const story = await Story.findById(storyId);
    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }

    if (story.author.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Story.findByIdAndDelete(storyId);
    await User.findByIdAndUpdate(userId, { $pull: { stories: storyId } });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
