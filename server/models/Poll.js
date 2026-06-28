import mongoose from "mongoose";

const pollSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [
    {
      text: { type: String, required: true },
      votes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      voteCount: { type: Number, default: 0 }
    }
  ],
  post: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  expiresAt: { type: Date },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Poll", pollSchema);
