import mongoose from "mongoose";

const scheduledPostSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, trim: true },
  image: { type: String, default: "" },
  scheduledAt: { type: Date, required: true },
  isPublished: { type: Boolean, default: false },
  publishedPostId: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
  hashtags: [String],
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("ScheduledPost", scheduledPostSchema);
