import Poll from "../models/Poll.js";
import Post from "../models/Post.js";

export const createPoll = async (req, res) => {
  try {
    const { question, options, postId, expiresAt } = req.body;
    
    if (!question || !options || options.length < 2) {
      return res.status(400).json({ message: "Poll needs a question and at least 2 options" });
    }
    
    const pollOptions = options.map(opt => ({
      text: opt,
      votes: [],
      voteCount: 0
    }));
    
    const poll = new Poll({
      question,
      options: pollOptions,
      post: postId,
      expiresAt
    });
    
    await poll.save();
    res.status(201).json(poll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const votePoll = async (req, res) => {
  try {
    const { pollId, optionIndex } = req.body;
    const userId = req.userId;
    
    const poll = await Poll.findById(pollId);
    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }
    
    if (optionIndex < 0 || optionIndex >= poll.options.length) {
      return res.status(400).json({ message: "Invalid option" });
    }
    
    // Check if user already voted
    const hasVoted = poll.options.some(opt => opt.votes.includes(userId));
    if (hasVoted) {
      return res.status(400).json({ message: "You already voted" });
    }
    
    // Add vote
    poll.options[optionIndex].votes.push(userId);
    poll.options[optionIndex].voteCount += 1;
    
    await poll.save();
    res.json(poll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPoll = async (req, res) => {
  try {
    const { pollId } = req.params;
    const poll = await Poll.findById(pollId);
    
    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }
    
    res.json(poll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
