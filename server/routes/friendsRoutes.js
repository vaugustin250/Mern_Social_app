import express from "express";
import auth from "../middleware/auth.js";
import {
  sendFriendRequest,
  acceptFriendRequest,
  declineFriendRequest,
  removeFriend,
  getFriends,
  getFriendRequests,
  getMyFriends,
  blockUser,
  unblockUser,
  getBlockedUsers
} from "../controllers/friendsController.js";

const router = express.Router();

// Friend request operations
router.post("/:userId/request", auth, sendFriendRequest);
router.post("/:userId/accept", auth, acceptFriendRequest);
router.post("/:userId/decline", auth, declineFriendRequest);
router.post("/:userId/remove", auth, removeFriend);

// Get friends and requests
router.get("/requests", auth, getFriendRequests);
router.get("/my-friends", auth, getMyFriends);
router.get("/:userId", auth, getFriends);

// Block operations
router.post("/:userId/block", auth, blockUser);
router.post("/:userId/unblock", auth, unblockUser);
router.get("/blocked/list", auth, getBlockedUsers);

export default router;
