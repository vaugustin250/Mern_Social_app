import express from "express";
import { getAllUsers, getAllPosts, deletePost } from "../controllers/adminController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
const router = express.Router();
router.get("/users", auth, admin, getAllUsers);
router.get("/posts", auth, admin, getAllPosts);
router.delete("/posts/:id", auth, admin, deletePost);
export default router;
