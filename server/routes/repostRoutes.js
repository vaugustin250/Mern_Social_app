import express from "express";
import auth from "../middleware/auth.js";
import { 
  repostPost, 
  removeRepost, 
  getRepostsByPost, 
  getRepostCount 
} from "../controllers/repostController.js";

const router = express.Router();

router.post("/:postId/repost", auth, repostPost);
router.delete("/:repostId", auth, removeRepost);
router.get("/:postId/reposts", auth, getRepostsByPost);
router.get("/:postId/count", getRepostCount);

export default router;
