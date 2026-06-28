import express from "express";
import auth from "../middleware/auth.js";
import upload from "../middleware/upload.js";
import {
  createStory,
  getFollowingStories,
  viewStory,
  deleteStory
} from "../controllers/storyController.js";

const router = express.Router();

router.post("/create", auth, upload.single("image"), createStory);
router.get("/following", auth, getFollowingStories);
router.post("/:storyId/view", auth, viewStory);
router.delete("/:storyId", auth, deleteStory);

export default router;
