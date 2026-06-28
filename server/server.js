import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import friendsRoutes from "./routes/friendsRoutes.js";
import storyRoutes from "./routes/storyRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import hashtagRoutes from "./routes/hashtagRoutes.js";
import pollRoutes from "./routes/pollRoutes.js";
import repostRoutes from "./routes/repostRoutes.js";
import collectionRoutes from "./routes/collectionRoutes.js";
import scheduledPostRoutes from "./routes/scheduledPostRoutes.js";
import { setupScheduledPostCron } from "./controllers/scheduledPostController.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001", process.env.FRONTEND_URL].filter(Boolean),
    credentials: true,
  })
);
app.use(express.json());

// Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/friends", friendsRoutes);
app.use("/api/stories", storyRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/hashtags", hashtagRoutes);
app.use("/api/polls", pollRoutes);
app.use("/api/reposts", repostRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/scheduled-posts", scheduledPostRoutes);

app.get("/", (req, res) => res.send("🌐 API is running..."));

// Serve React static files in production or when built
const clientPath = path.join(__dirname, "../client/build");
app.use(express.static(clientPath));

// Catch-all route to serve index.html for React Router
app.get("*", (req, res) => {
  res.sendFile(path.join(clientPath, "index.html"), (err) => {
    if (err) {
      res.status(404).json({ message: "Not found" });
    }
  });
});

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:3001", process.env.FRONTEND_URL].filter(Boolean),
    methods: ["GET", "POST"],
  },
});

// Track connected users
const connectedUsers = new Map();

io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // User comes online
  socket.on("userOnline", (userId) => {
    connectedUsers.set(userId, socket.id);
    io.emit("userStatusChanged", { userId, status: "online" });
  });

  // Direct message
  socket.on("sendDirectMessage", (data) => {
    const { to, from, message, timestamp } = data;
    const recipientSocketId = connectedUsers.get(to);
    
    if (recipientSocketId) {
      io.to(recipientSocketId).emit("receiveDirectMessage", {
        from,
        message,
        timestamp
      });
    }
  });

  // Friend request notification
  socket.on("sendFriendRequest", (data) => {
    const { to, from } = data;
    const recipientSocketId = connectedUsers.get(to);
    
    if (recipientSocketId) {
      io.to(recipientSocketId).emit("receiveFriendRequest", {
        from,
        message: "You have a new friend request"
      });
    }
  });

  // Accept friend request
  socket.on("acceptFriendRequest", (data) => {
    const { to, from } = data;
    const recipientSocketId = connectedUsers.get(to);
    
    if (recipientSocketId) {
      io.to(recipientSocketId).emit("friendRequestAccepted", {
        from,
        message: "Friend request accepted"
      });
    }
  });

  // Typing indicator
  socket.on("typing", (data) => {
    const { to, from } = data;
    const recipientSocketId = connectedUsers.get(to);
    
    if (recipientSocketId) {
      io.to(recipientSocketId).emit("userTyping", { from });
    }
  });

  socket.on("stopTyping", (data) => {
    const { to, from } = data;
    const recipientSocketId = connectedUsers.get(to);
    
    if (recipientSocketId) {
      io.to(recipientSocketId).emit("userStopTyping", { from });
    }
  });

  // User goes offline
  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
    
    // Find and remove the user
    for (const [userId, socketId] of connectedUsers.entries()) {
      if (socketId === socket.id) {
        connectedUsers.delete(userId);
        io.emit("userStatusChanged", { userId, status: "offline" });
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 3000;

// Setup scheduled post cron job
setupScheduledPostCron();
console.log("⏰ Scheduled post cron job started");

server.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
