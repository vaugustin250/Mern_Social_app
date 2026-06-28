import express from "express";
import { 
  sendMessage, 
  getMessages, 
  getConversations,
  searchMessages,
  deleteMessage 
} from "../controllers/chatController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, sendMessage);
router.get("/", auth, getMessages);
router.get("/conversations/list", auth, getConversations);
router.get("/search", auth, searchMessages);
router.delete("/:messageId", auth, deleteMessage);

export default router;
