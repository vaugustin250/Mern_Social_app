import mongoose from "mongoose";

const hashtagSchema = new mongoose.Schema({
  tag: { type: String, required: true, unique: true, lowercase: true },
  count: { type: Number, default: 1 },
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }],
  createdAt: { type: Date, default: Date.now },
  lastUsedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Hashtag", hashtagSchema);
