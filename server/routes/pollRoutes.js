import express from "express";
import auth from "../middleware/auth.js";
import { createPoll, votePoll, getPoll } from "../controllers/pollController.js";

const router = express.Router();

router.post("/", auth, createPoll);
router.post("/:pollId/vote", auth, votePoll);
router.get("/:pollId", auth, getPoll);

export default router;
