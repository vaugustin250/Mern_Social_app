import express from "express";
import auth from "../middleware/auth.js";
import {
  createCollection,
  addPostToCollection,
  getCollections,
  deleteCollection
} from "../controllers/collectionController.js";

const router = express.Router();

router.post("/", auth, createCollection);
router.post("/add-post", auth, addPostToCollection);
router.get("/:userId", auth, getCollections);
router.delete("/:collectionId", auth, deleteCollection);

export default router;
