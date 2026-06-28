import express from "express";
import auth from "../middleware/auth.js";
import { getTrendingHashtags, getPostsByHashtag } from "../controllers/hashtagController.js";

const router = express.Router();

router.get("/trending", getTrendingHashtags);
router.get("/:tag/posts", auth, getPostsByHashtag);

export default router;
