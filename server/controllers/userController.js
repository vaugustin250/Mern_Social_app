import User from "../models/User.js";
import Notification from "../models/Notification.js";
import Post from "../models/Post.js";

export const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query || query.trim().length < 2) {
      return res.json([]);
    }

    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { username: { $regex: query, $options: "i" } }
      ]
    })
    .select("_id name username profilePic bio")
    .limit(20);

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const u = await User.findById(req.params.id).select("-password").populate("followers following", "name username profilePic");
    if (!u) return res.status(404).json({ message: "User not found" });
    
    // Count posts by this user
    const postCount = await Post.countDocuments({ author: req.params.id });
    
    // Convert to object and add postCount
    const userObj = u.toObject();
    userObj.posts = { length: postCount };
    
    res.json(userObj);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { name, bio, website, location, phone } = req.body;
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Update basic fields
    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (website) user.website = website;
    if (location) user.location = location;
    if (phone) user.phone = phone;

    // Update profile picture if provided
    if (req.file) {
      user.profilePic = `/uploads/${req.file.filename}`;
    }

    await user.save();
    res.json({ success: true, message: "Profile updated successfully", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const followToggle = async (req, res) => {
  try {
    const toFollow = await User.findById(req.params.id);
    const me = await User.findById(req.userId);
    if (!toFollow) return res.status(404).json({ message: "Not found" });
    const idx = toFollow.followers.indexOf(req.userId);
    if (idx === -1) {
      toFollow.followers.push(req.userId);
      me.following.push(toFollow._id);
      await Notification.create({ recipient: toFollow._id, sender: req.userId, type: "follow" });
    } else {
      toFollow.followers.splice(idx, 1);
      const idx2 = me.following.indexOf(toFollow._id);
      if (idx2 !== -1) me.following.splice(idx2,1);
    }
    await toFollow.save();
    await me.save();
    
    // Return updated user with populated followers/following
    const updated = await User.findById(req.params.id).select("-password").populate("followers following", "name username profilePic");
    res.json({ success: true, user: updated });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getNotifications = async (req, res) => {
  try {
    const notifs = await Notification.find({ recipient: req.userId }).populate("sender", "name username profilePic").sort({ createdAt: -1 });
    res.json(notifs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const markNotifRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { read: true });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
