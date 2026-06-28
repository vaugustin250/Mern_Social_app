import mongoose from "mongoose";

const repostSchema = new mongoose.Schema({
  originalPost: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  reposter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  caption: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Repost", repostSchema);
