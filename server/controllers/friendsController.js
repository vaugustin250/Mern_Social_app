import User from "../models/User.js";
import Notification from "../models/Notification.js";

// Send friend request
export const sendFriendRequest = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.userId;

    if (currentUser === userId) {
      return res.status(400).json({ message: "Cannot send request to yourself" });
    }

    const recipient = await User.findById(userId);
    if (!recipient) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if already friends
    if (recipient.friends.includes(currentUser)) {
      return res.status(400).json({ message: "Already friends" });
    }

    // Check if request already sent
    const alreadyRequested = recipient.friendRequests.some(req => req.from.toString() === currentUser);
    if (alreadyRequested) {
      return res.status(400).json({ message: "Friend request already sent" });
    }

    // Add to friend requests
    recipient.friendRequests.push({ from: currentUser });
    await recipient.save();

    // Create notification
    await Notification.create({
      recipient: userId,
      sender: currentUser,
      type: "friendRequest"
    });

    res.json({ success: true, message: "Friend request sent" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Accept friend request
export const acceptFriendRequest = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.userId;

    const recipient = await User.findById(currentUser);
    const sender = await User.findById(userId);

    if (!sender || !recipient) {
      return res.status(404).json({ message: "User not found" });
    }

    // Remove from friend requests
    recipient.friendRequests = recipient.friendRequests.filter(
      req => req.from.toString() !== userId
    );

    // Add to friends list
    if (!recipient.friends.includes(userId)) {
      recipient.friends.push(userId);
    }
    if (!sender.friends.includes(currentUser)) {
      sender.friends.push(currentUser);
    }

    // Also ensure followers/following reflect the new friendship (mutual follow)
    // Add sender to recipient's followers/following if not present
    if (!recipient.followers.includes(userId)) {
      recipient.followers.push(userId);
    }
    if (!recipient.following.includes(userId)) {
      recipient.following.push(userId);
    }

    // Add recipient to sender's followers/following if not present
    if (!sender.followers.includes(currentUser)) {
      sender.followers.push(currentUser);
    }
    if (!sender.following.includes(currentUser)) {
      sender.following.push(currentUser);
    }

    await recipient.save();
    await sender.save();

    // Create notification
    await Notification.create({
      recipient: userId,
      sender: currentUser,
      type: "friendAccepted"
    });

    res.json({ success: true, message: "Friend request accepted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Decline friend request
export const declineFriendRequest = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.userId;

    const user = await User.findById(currentUser);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.friendRequests = user.friendRequests.filter(
      req => req.from.toString() !== userId
    );

    await user.save();
    res.json({ success: true, message: "Friend request declined" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Remove friend
export const removeFriend = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.userId;

    const user = await User.findById(currentUser);
    const friend = await User.findById(userId);

    if (!user || !friend) {
      return res.status(404).json({ message: "User not found" });
    }

    user.friends = user.friends.filter(id => id.toString() !== userId);
    friend.friends = friend.friends.filter(id => id.toString() !== currentUser);
  // Also remove follower/following relationships caused by the friendship
  user.followers = user.followers.filter(id => id.toString() !== userId);
  user.following = user.following.filter(id => id.toString() !== userId);
  friend.followers = friend.followers.filter(id => id.toString() !== currentUser);
  friend.following = friend.following.filter(id => id.toString() !== currentUser);
    await user.save();
    await friend.save();

    res.json({ success: true, message: "Friend removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get friends list
export const getFriends = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId)
      .populate("friends", "name username profilePic bio");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user.friends);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get current user's friend requests
export const getFriendRequests = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate(
      "friendRequests.from",
      "name username profilePic bio"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user.friendRequests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get current user's friends
export const getMyFriends = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate("friends", "name username profilePic bio");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user.friends);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Block user
export const blockUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.userId;

    if (currentUser === userId) {
      return res.status(400).json({ message: "Cannot block yourself" });
    }

    const user = await User.findById(currentUser);
    if (!user.blockedUsers.includes(userId)) {
      user.blockedUsers.push(userId);
      await user.save();
    }

    res.json({ success: true, message: "User blocked" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Unblock user
export const unblockUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUser = req.userId;

    const user = await User.findById(currentUser);
    user.blockedUsers = user.blockedUsers.filter(id => id.toString() !== userId);
    await user.save();

    res.json({ success: true, message: "User unblocked" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get blocked users
export const getBlockedUsers = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate("blockedUsers", "name username profilePic");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user.blockedUsers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
