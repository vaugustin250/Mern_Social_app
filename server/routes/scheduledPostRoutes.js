import express from "express";
import auth from "../middleware/auth.js";
import {
  schedulePost,
  getScheduledPosts,
  cancelScheduledPost
} from "../controllers/scheduledPostController.js";

const router = express.Router();

router.post("/schedule", auth, schedulePost);
router.get("/my-scheduled", auth, getScheduledPosts);
router.delete("/:postId", auth, cancelScheduledPost);

export default router;
