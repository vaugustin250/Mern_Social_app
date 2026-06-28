import express from "express";
import {
  createPost,
  getFeed,
  likePost,
  commentPost,
  upload,
} from "../controllers/postController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, upload.single("image"), createPost);
router.get("/feed", verifyToken, getFeed);
router.post("/:postId/like", verifyToken, likePost);
router.post("/:postId/comment", verifyToken, commentPost);

export default router;
