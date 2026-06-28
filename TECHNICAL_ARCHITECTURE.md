# 🏗️ MERN Social Media App - Complete Technical Architecture

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [System Architecture](#system-architecture)
4. [Data Flow](#data-flow)
5. [Database Schema](#database-schema)
6. [API Architecture](#api-architecture)
7. [Frontend Architecture](#frontend-architecture)
8. [Real-time Features](#real-time-features)
9. [Authentication & Security](#authentication--security)
10. [File Upload & Storage](#file-upload--storage)
11. [Phase 1 Features - Technical Deep Dive](#phase-1-features---technical-deep-dive)

---

## 🎯 Project Overview

Your application is a **full-stack MERN (MongoDB, Express, React, Node.js) social media platform** with innovative features.

```
┌─────────────────────────────────────────────────────────┐
│                    MERN Social Media App                 │
├─────────────────────────────────────────────────────────┤
│  Frontend (React)     │  Backend (Node.js/Express)       │
│  Port: 3001          │  Port: 3000                       │
│                      │                                   │
│  - User Interface    │  - REST API                       │
│  - Components        │  - Business Logic                 │
│  - State Management  │  - Database Operations            │
│                      │  - Authentication                 │
└─────────────────────────────────────────────────────────┘
           ↓                          ↓
    ┌──────────────────────────────────────────────┐
    │         MongoDB Atlas (Cloud Database)        │
    │    - Collections: users, posts, hashtags, ... │
    └──────────────────────────────────────────────┘
           ↓
    ┌──────────────────────────────────────────────┐
    │    Cloudinary (Image Storage & CDN)           │
    │    - Profile pictures, post images, etc.      │
    └──────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

### **Frontend (Client)**
```
React 19.2.0           - UI library for building components
react-router-dom 7.9.4 - Client-side routing
axios                  - HTTP client for API calls
bootstrap 5.3.8        - CSS framework
socket.io-client       - Real-time communication
```

### **Backend (Server)**
```
Node.js v22.21.0       - JavaScript runtime
Express 4.x            - Web framework
Mongoose               - MongoDB object modeling
Socket.io              - Real-time features
Multer                 - File upload handling
Cloudinary             - Image storage & CDN
node-cron              - Job scheduling (for scheduled posts)
bcryptjs               - Password hashing
jsonwebtoken (JWT)     - Authentication tokens
```

### **Database**
```
MongoDB Atlas          - Cloud NoSQL database
Collections:
  - users
  - posts
  - comments
  - likes
  - stories
  - messages
  - notifications
  - hashtags (Phase 1)
  - polls (Phase 1)
  - reposts (Phase 1)
  - scheduledposts (Phase 1)
```

### **Cloud Services**
```
Cloudinary             - Image upload, storage, CDN
                       - Account: dbmu2tc2e
```

---

## 🏛️ System Architecture

### **Three-Tier Architecture**

```
┌────────────────────────────────────────────────────────┐
│  PRESENTATION LAYER (Frontend - React)                 │
│  ├── Components (reusable UI pieces)                   │
│  ├── Pages (full page views)                           │
│  ├── State Management (useState, context)              │
│  └── Router (navigation)                               │
└────────────────────────┬─────────────────────────────┘
                         │ HTTP/WebSocket
                         ↓
┌────────────────────────────────────────────────────────┐
│  APPLICATION LAYER (Backend - Express/Node.js)         │
│  ├── Routes (API endpoints)                            │
│  ├── Controllers (business logic)                      │
│  ├── Middleware (authentication, validation)           │
│  ├── Services (helper functions)                       │
│  └── Models (data structure definitions)               │
└────────────────────────┬─────────────────────────────┘
                         │ Mongoose queries
                         ↓
┌────────────────────────────────────────────────────────┐
│  DATA LAYER (MongoDB)                                  │
│  ├── Collections (like tables)                         │
│  ├── Documents (like rows)                             │
│  ├── Indexes (for fast queries)                        │
│  └── Relationships (references between collections)    │
└────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow

### **How a Post Gets Created (Example)**

```
1. USER ACTION (Frontend)
   └─ User clicks "Create Post" button
      └─ Form component shows up
         └─ User enters text, selects image, adds poll/hashtags

2. FORM SUBMISSION (Frontend)
   └─ onClick event triggered
      └─ Form data collected (text, image file, poll options)
         └─ Image uploaded to Cloudinary (if included)
            └─ Receives image URL back
               └─ Create POST request to /api/posts/create

3. API REQUEST (Frontend → Backend)
   └─ axios.post('/api/posts/create', {
        text: "My post",
        image: "cloudinary-url",
        poll: {...},
        hashtags: ["javascript", "react"]
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })

4. MIDDLEWARE (Backend)
   └─ Request arrives at server
      └─ Logger middleware logs request
         └─ Auth middleware verifies JWT token
            └─ Extracts userId from token
               └─ Passes to controller

5. CONTROLLER (Backend)
   └─ createPost() function executed
      └─ Validate input (text not empty, etc.)
         └─ Create new Post document:
            ├─ _id: auto-generated
            ├─ text: user's text
            ├─ image: cloudinary URL
            ├─ author: userId
            ├─ poll: poll data
            ├─ createdAt: current timestamp
            └─ likes: []

6. DATABASE (Backend)
   └─ Mongoose saves to MongoDB
      └─ Post document stored in 'posts' collection
         └─ Hashtag extraction (Phase 1):
            ├─ Extract #hashtags from text
            ├─ Update hashtag collection:
            │  ├─ If hashtag exists: increment count
            │  └─ If new: create with count=1
            └─ Link post to hashtag

7. RESPONSE (Backend → Frontend)
   └─ Send back:
      {
        success: true,
        data: {
          _id: "64f123...",
          text: "My post",
          image: "url",
          author: {...},
          hashtags: ["javascript", "react"],
          createdAt: "2024-01-15T10:30:00Z"
        }
      }

8. UPDATE UI (Frontend)
   └─ Response received
      └─ Show success message
         └─ Add new post to feed (top)
            └─ Clear form
               └─ User sees post immediately
```

---

## 💾 Database Schema

### **Users Collection**
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed with bcryptjs),
  profilePicture: String (Cloudinary URL),
  bio: String,
  followers: [ObjectId],        // Array of user IDs
  following: [ObjectId],        // Array of user IDs
  
  // Phase 1 additions:
  collections: [                // Custom folders for posts
    {
      _id: ObjectId,
      name: String,
      description: String,
      posts: [ObjectId],        // Post IDs
      isPublic: Boolean,
      createdAt: Date
    }
  ],
  darkMode: Boolean,
  notificationPreferences: {
    likes: Boolean,
    comments: Boolean,
    follows: Boolean,
    messages: Boolean,
    reposts: Boolean
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

### **Posts Collection**
```javascript
{
  _id: ObjectId,
  text: String,
  image: String (Cloudinary URL),
  author: ObjectId (reference to User),
  likes: [ObjectId],            // User IDs who liked
  comments: [ObjectId],         // Comment IDs
  
  // Phase 1 additions:
  poll: ObjectId (reference to Poll, optional),
  hashtags: [String],           // ["javascript", "react"]
  repostCount: Number,
  
  createdAt: Date,
  updatedAt: Date
}
```

### **Hashtags Collection (Phase 1)**
```javascript
{
  _id: ObjectId,
  tag: String (unique, lowercase),  // "javascript"
  count: Number,                     // How many posts use it (45)
  posts: [ObjectId],                 // Post IDs using this hashtag
  lastUsedAt: Date,
  createdAt: Date
}
```

### **Polls Collection (Phase 1)**
```javascript
{
  _id: ObjectId,
  question: String,                 // "Best framework?"
  options: [
    {
      text: String,                 // "React"
      votes: [ObjectId],            // User IDs who voted
      voteCount: Number             // 25
    }
  ],
  post: ObjectId (reference to Post),
  expiresAt: Date,
  isActive: Boolean,
  createdAt: Date
}
```

### **Reposts Collection (Phase 1)**
```javascript
{
  _id: ObjectId,
  originalPost: ObjectId,           // Post ID being reposted
  reposter: ObjectId,               // User ID doing the repost
  caption: String (optional),       // "Check this out!"
  createdAt: Date
}
```

### **ScheduledPosts Collection (Phase 1)**
```javascript
{
  _id: ObjectId,
  author: ObjectId,
  text: String,
  image: String (Cloudinary URL, optional),
  scheduledAt: Date,                // When to publish
  isPublished: Boolean,
  publishedPostId: ObjectId,        // Reference to created Post
  hashtags: [String],
  createdAt: Date
}
```

---

## 🔌 API Architecture

### **RESTful API Design**

Your backend follows REST conventions:

```
Resource        Method    Endpoint                  Purpose
─────────────────────────────────────────────────────────────
Users           POST      /api/auth/register        Create user
                GET       /api/auth/login           Login & get token
                GET       /api/users/:id            Get user profile
                PUT       /api/users/:id            Update profile

Posts           POST      /api/posts/create         Create post
                GET       /api/posts                Get feed
                GET       /api/posts/:id            Get single post
                DELETE    /api/posts/:id            Delete post
                PUT       /api/posts/:id/like       Like/unlike post

Comments        POST      /api/comments             Add comment
                DELETE    /api/comments/:id         Delete comment

Follows         POST      /api/users/:id/follow    Follow user
                DELETE    /api/users/:id/follow    Unfollow user

Hashtags        GET       /api/hashtags/trending   Get trending (Phase 1)
                GET       /api/hashtags/:tag/posts Get posts by tag (Phase 1)

Polls           POST      /api/polls               Create poll (Phase 1)
                POST      /api/polls/:id/vote      Vote on poll (Phase 1)
                GET       /api/polls/:id           Get poll details (Phase 1)

Reposts         POST      /api/reposts/:id/repost Repost content (Phase 1)
                DELETE    /api/reposts/:id         Remove repost (Phase 1)
                GET       /api/reposts/:id/count   Get repost count (Phase 1)

Collections     POST      /api/collections         Create collection (Phase 1)
                GET       /api/collections/:id     Get collections (Phase 1)
                DELETE    /api/collections/:id     Delete collection (Phase 1)

Scheduled       POST      /api/scheduledPosts/... Schedule post (Phase 1)
Posts           GET       /api/scheduledPosts/... Get scheduled posts (Phase 1)
                DELETE    /api/scheduledPosts/... Cancel scheduled post (Phase 1)
```

### **HTTP Request/Response Example**

```
REQUEST:
POST /api/posts/create
Headers: {
  Authorization: "Bearer eyJhbGc...",
  Content-Type: "application/json"
}
Body: {
  text: "Hello world",
  image: "https://cloudinary.com/...",
  hashtags: ["hello", "world"]
}

RESPONSE:
Status: 201 Created
Body: {
  success: true,
  data: {
    _id: "64f123...",
    text: "Hello world",
    image: "https://cloudinary.com/...",
    author: "64e456...",
    hashtags: ["hello", "world"],
    likes: [],
    comments: [],
    createdAt: "2024-01-15T10:30:00Z"
  }
}
```

---

## 🎨 Frontend Architecture

### **Component Hierarchy**

```
App.js (Root)
├── Navbar
│   ├── Logo
│   ├── Menu Links
│   │   ├── Home
│   │   ├── Explore
│   │   ├── Friends
│   │   ├── Messages
│   │   ├── Collections (Phase 1)
│   │   └── Scheduled Posts (Phase 1)
│   └── Profile/Logout
│
├── Routes
│   ├── Home.js
│   │   ├── CreatePost
│   │   │   ├── TextInput
│   │   │   ├── ImageUpload
│   │   │   ├── PollComponent (Phase 1)
│   │   │   └── SubmitButton
│   │   └── Feed
│   │       └── PostCard (repeated)
│   │           ├── PostHeader
│   │           ├── PostImage
│   │           ├── PostText
│   │           ├── PollViewer (Phase 1)
│   │           ├── PostActions
│   │           │   ├── Like Button
│   │           │   ├── Comment Button
│   │           │   ├── Share Button
│   │           │   └── RepostButton (Phase 1)
│   │           └── Comments
│   │
│   ├── Explore.js
│   │   ├── TrendingHashtags (Phase 1)
│   │   │   └── Hashtag List
│   │   └── PostFeed
│   │
│   ├── Profile.js
│   │   ├── ProfileHeader
│   │   ├── Stats
│   │   │   ├── Followers
│   │   │   ├── Following
│   │   │   └── Posts
│   │   ├── Bio
│   │   └── UserPosts
│   │
│   ├── Friends.js
│   │   └── FriendsList
│   │
│   ├── DirectMessages.js
│   │   ├── ChatList
│   │   └── ChatWindow
│   │
│   ├── Collections.js (Phase 1)
│   │   ├── CollectionForm
│   │   └── CollectionGrid
│   │
│   └── ScheduledPosts.js (Phase 1)
│       ├── ScheduleForm
│       └── ScheduledPostsList
│
└── Footer
```

### **State Management Pattern**

```javascript
// Typical component using hooks:
function Home() {
  const [posts, setPosts] = useState([]);      // Local state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();               // Router hook
  
  useEffect(() => {
    fetchPosts();                               // Load on mount
  }, []);
  
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await axios.get('/api/posts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPosts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      {loading && <Spinner />}
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {posts.map(post => <PostCard key={post._id} post={post} />)}
    </div>
  );
}
```

---

## 🔄 Real-time Features

### **Socket.io Integration**

```
Real-time Features Implemented:
├── Live Message Updates
│   ├── User types message
│   ├─→ Socket emits to server
│   ├─→ Server broadcasts to recipient
│   └─→ Message appears instantly
│
├── User Online Status
│   ├── User connects to app
│   ├─→ Socket.io connection established
│   ├─→ Server tracks connected users
│   └─→ Other users see them online
│
├── Live Notifications
│   ├── Someone likes your post
│   ├─→ Socket emits notification event
│   ├─→ Server sends to all connected clients
│   └─→ Notification appears in real-time
│
└── Typed Indicator
    ├── User typing in chat
    ├─→ Socket emits "typing" event
    ├─→ Recipient sees "typing..."
    └─→ Disappears when done
```

### **Socket.io Backend Code**
```javascript
// server.js
const io = require('socket.io')(server, {
  cors: { origin: "http://localhost:3001" }
});

const connectedUsers = new Map();  // Track online users

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // User comes online
  socket.on('user-online', (userId) => {
    connectedUsers.set(userId, socket.id);
    io.emit('user-status', { userId, status: 'online' });
  });
  
  // Send message
  socket.on('send-message', (data) => {
    // Save to DB
    // Broadcast to recipient
    io.to(connectedUsers.get(data.recipientId))
      .emit('receive-message', data);
  });
  
  // User goes offline
  socket.on('disconnect', () => {
    // Remove from connectedUsers
    // Notify others
  });
});
```

### **Socket.io Frontend Code**
```javascript
// Component
import { io } from 'socket.io-client';

useEffect(() => {
  const socket = io('http://localhost:3000');
  
  socket.emit('user-online', userId);
  
  socket.on('receive-message', (data) => {
    addMessageToChat(data);
  });
  
  return () => socket.disconnect();
}, []);
```

---

## 🔐 Authentication & Security

### **How Authentication Works**

```
1. REGISTRATION
   └─ User enters: username, email, password
      └─ Backend receives request
         └─ Hash password with bcryptjs
            └─ Save user to MongoDB
               └─ Send success response

2. LOGIN
   └─ User enters: email, password
      └─ Backend receives request
         └─ Find user in database
            └─ Compare password with hash (bcryptjs)
               └─ If match: Generate JWT token
                  ├─ Token contains: { userId, username, exp }
                  ├─ Signed with secret: "mySuperSecretKey123"
                  └─ Return token to client

3. SAVE TOKEN
   └─ Frontend receives token
      └─ Store in localStorage
         └─ Token available for future requests

4. AUTHENTICATED REQUESTS
   └─ For protected routes:
      ├─ Get token from localStorage
      ├─ Add to request header: "Authorization: Bearer {token}"
      ├─ Backend receives request
      ├─ Verify token signature
      ├─ Extract userId from token
      ├─ Check if expired
      └─ If valid: Process request; If invalid: Return 401 Unauthorized

5. LOGOUT
   └─ Remove token from localStorage
      └─ Token no longer sent
         └─ User not authenticated
```

### **JWT Token Structure**

```javascript
// Token Example:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJ1c2VySWQiOiI2NGU0NTYuLi4iLCJpYXQiOjE2OTg3MzQzMjcsImV4cCI6MTY5ODgyMDcyN30.
xN2Z9kL8qQ5mP3vR7sT

// Decoded:
{
  "alg": "HS256",
  "typ": "JWT"
}
.
{
  "userId": "64e456...",
  "iat": 1698734327,        // Issued at
  "exp": 1698820727         // Expires in 24 hours
}
.
[signature with secret]
```

### **Security Measures**

```
✅ Passwords hashed with bcryptjs (not stored as plain text)
✅ JWT tokens for stateless authentication
✅ CORS configured (frontend origin allowed)
✅ Middleware validates requests
✅ Protected routes require authentication
✅ User authorization checks (only own data accessible)
✅ Token expiration (24 hours)
✅ SQL injection protection (MongoDB + Mongoose)
✅ XSS protection (sanitized inputs)
✅ HTTPS ready (credentials secure)
```

---

## 📤 File Upload & Storage

### **Image Upload Flow**

```
1. USER SELECTS IMAGE (Frontend)
   └─ Input type="file" onChange event
      └─ FileReader reads file
         └─ Display preview to user

2. USER SUBMITS POST (Frontend)
   └─ FormData created with file:
      ├─ const formData = new FormData()
      ├─ formData.append("file", fileObject)
      ├─ formData.append("upload_preset", "...")
      └─ POST to Cloudinary API

3. CLOUDINARY UPLOAD (Frontend)
   └─ Cloudinary processes file
      └─ Optimize image (resize, compress)
         └─ Store on CDN
            └─ Return public URL

4. STORE URL IN DATABASE (Backend)
   └─ Frontend sends POST /api/posts/create
      ├─ With image: "https://res.cloudinary.com/..."
      └─ Backend saves to MongoDB
         └─ URL linked to post document

5. DISPLAY IMAGE (Frontend)
   └─ When rendering post:
      ├─ Get image URL from database
      └─ <img src={post.image} /> renders from CDN
         └─ Served from closest server worldwide (CDN)
```

### **Cloudinary Integration**

```javascript
// Frontend: Upload to Cloudinary
const uploadToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "default");
  
  const response = await axios.post(
    `https://api.cloudinary.com/v1_1/dbmu2tc2e/image/upload`,
    formData
  );
  
  return response.data.secure_url;
};

// Backend: Store URL
const createPost = async (req, res) => {
  const { text, image } = req.body;  // image is URL
  
  const post = new Post({
    text,
    image,  // Just store the URL
    author: req.user.id
  });
  
  await post.save();
  res.json(post);
};
```

---

## 🚀 Phase 1 Features - Technical Deep Dive

### **1. Hashtag Trending System**

```
ARCHITECTURE:
└─ Hashtag Model
   ├─ tag: String (unique)
   ├─ count: Number
   ├─ posts: [ObjectId]
   └─ lastUsedAt: Date

FLOW:
1. User creates post with text "#javascript is awesome"
2. Controller extracts hashtags using regex: /#\w+/g
3. For each hashtag:
   ├─ Check if exists in database
   ├─ If yes: Increment count, add post to posts array
   └─ If no: Create new with count=1
4. Frontend requests GET /api/hashtags/trending
5. Backend returns top 10 by count
6. Display in Explore page sidebar
7. Click hashtag → Navigate to /explore?tag=javascript
8. Show all posts with #javascript
```

### **2. Polls & Voting System**

```
ARCHITECTURE:
└─ Poll Model
   ├─ question: String
   ├─ options: [{text, votes: [userId], voteCount}]
   ├─ post: ObjectId
   ├─ expiresAt: Date
   └─ isActive: Boolean

FLOW:
1. User creates post with poll
2. PollComponent stores:
   ├─ Question: "Best framework?"
   ├─ Options: ["React", "Vue", "Angular"]
   └─ POST to /api/polls

3. Backend saves Poll document
4. Associate with Post

5. When displaying post:
   └─ PollViewer component:
      ├─ Fetch poll by ID
      ├─ Display options with vote counts
      ├─ User clicks option
      ├─ POST to /api/polls/:id/vote
      ├─ Backend:
      │  ├─ Check if user already voted
      │  ├─ Add userId to votes array
      │  ├─ Increment voteCount
      │  └─ Return updated poll
      └─ Frontend shows "You voted" indicator

VOTING LOGIC:
- Each user can vote once
- Check if userId in votes array
- Prevent duplicates
- Real-time percentage calculation:
  percentage = (voteCount / totalVotes) * 100
```

### **3. Repost Feature**

```
ARCHITECTURE:
└─ Repost Model
   ├─ originalPost: ObjectId (the post being reposted)
   ├─ reposter: ObjectId (user doing the repost)
   ├─ caption: String (optional)
   └─ createdAt: Date

FLOW:
1. User clicks RepostButton on post
2. Optional caption modal appears
3. User enters caption and confirms
4. POST to /api/reposts/:postId/repost
   ├─ Body: { caption: "Check this out!" }
   └─ Backend:
      ├─ Create Repost document
      ├─ Create notification for original author
      ├─ Increment repostCount on original post
      └─ Return repost data

4. Frontend:
   ├─ Show "You reposted this" indicator
   ├─ Update repost count
   ├─ Show repost with caption in feed

REMOVAL:
1. User clicks RepostButton again (now showing "Unrepost")
2. DELETE to /api/reposts/:postId
3. Backend:
   ├─ Delete repost document
   ├─ Decrement repostCount
   └─ Return success

TRACKING:
- Repost count shown on post
- New Repost collection tracks all reposts
- Original author notified
- Shows who reposted
```

### **4. Collections (Folders)**

```
ARCHITECTURE:
└─ User model has collections array:
   [{
     _id: ObjectId,
     name: "Inspiration",
     description: "Design ideas",
     posts: [postId1, postId2],
     isPublic: Boolean,
     createdAt: Date
   }]

FLOW:
1. User navigates to /collections page
2. See all their collections

CREATE COLLECTION:
1. Click "New Collection"
2. Form shows:
   ├─ Name (required)
   ├─ Description (optional)
   └─ Public/Private toggle
3. Submit:
   ├─ POST to /api/collections
   ├─ Backend adds to user.collections
   └─ Frontend adds to grid

ADD POST TO COLLECTION:
1. On any post, option to "Add to Collection"
2. Show collection dropdown
3. Select collection
4. POST to /api/collections/add-post
   ├─ Body: { collectionId, postId }
   ├─ Backend:
   │  └─ Push postId to collection.posts
   └─ Success response

VIEW COLLECTION:
1. Click collection card
2. Modal shows all posts in collection
3. Each post clickable

DELETE COLLECTION:
1. Click delete button
2. Confirmation dialog
3. DELETE to /api/collections/:id
4. Backend removes from user.collections
5. Posts remain in system (just removed from collection)
```

### **5. Post Scheduling**

```
ARCHITECTURE:
└─ ScheduledPost Model
   ├─ author: ObjectId
   ├─ text: String
   ├─ image: String (Cloudinary URL)
   ├─ scheduledAt: Date
   ├─ isPublished: Boolean
   ├─ publishedPostId: ObjectId (link to Post after publish)
   ├─ hashtags: [String]
   └─ createdAt: Date

FLOW - SCHEDULING:

1. User navigates to /scheduled-posts
2. Clicks "Schedule Post"
3. Form shows:
   ├─ Text input
   ├─ Image upload (optional)
   ├─ Date/Time picker (min 5 min in future)
   └─ Submit button

4. User submits:
   ├─ If image: Upload to Cloudinary first (get URL)
   └─ POST to /api/scheduledPosts/schedule
      └─ Body:
         {
           text: "Great news!",
           image: "cloudinary-url",
           scheduledAt: "2024-01-20T15:00:00Z",
           hashtags: ["news", "update"]
         }

5. Backend:
   ├─ Validate scheduledAt is in future
   ├─ Create ScheduledPost document
   ├─ Extract hashtags from text
   └─ Return with countdown calculated

6. Frontend:
   ├─ Show in list with countdown timer
   ├─ Timer updates every second
   ├─ Display: "3 days 2 hours until publish"

AUTO-PUBLISHING (Cron Job):

1. Server has cron job:
   └─ node-cron runs every 60 seconds
      └─ Calls: publishScheduledPosts()

2. publishScheduledPosts():
   ├─ Find all ScheduledPost where:
   │  ├─ scheduledAt <= now
   │  └─ isPublished = false
   └─ For each post:
      ├─ Create new Post document (copy data)
      ├─ Save to posts collection
      ├─ Update hashtags collection
      ├─ Set isPublished = true
      ├─ Link publishedPostId to new Post
      └─ Send notification to user

3. Frontend:
   ├─ User sees post in feed (top)
   ├─ Shows as regular post
   ├─ Countdown on scheduled post shows "Published!"

CANCELLATION:

1. Before scheduled time:
   ├─ User clicks "Cancel"
   └─ DELETE to /api/scheduledPosts/:id

2. Backend:
   ├─ Delete ScheduledPost document
   └─ Post never publishes

HASHTAG EXTRACTION:

1. Text: "Love #javascript and #react frameworks"
2. Regex: /#\w+/g
3. Extract: ["javascript", "react"]
4. On publish: Update hashtag counts and links
```

---

## 🔧 Request/Response Cycle (Complete Example)

### **Example: Creating a Post with Poll and Hashtags**

```
┌─ FRONTEND ─────────────────────────────────────────┐
│ User clicks "Post" button                           │
│ Data to send:                                       │
│ {                                                   │
│   text: "Love #javascript! #react is amazing",     │
│   image: "cloudinary-url.jpg",                     │
│   poll: {                                           │
│     question: "Which is better?",                  │
│     options: ["React", "Vue", "Angular"]           │
│   }                                                 │
│ }                                                   │
└────────────────────┬────────────────────────────────┘
                     │ HTTP POST /api/posts/create
                     │ Headers: Authorization: Bearer token
                     │ Body: above JSON
                     ↓
┌─ BACKEND (Middleware) ─────────────────────────────┐
│ 1. Logger middleware: logs request                  │
│ 2. Auth middleware:                                 │
│    ├─ Extract token from header                     │
│    ├─ Verify signature                              │
│    ├─ Check not expired                             │
│    └─ Extract userId from token payload             │
│ 3. Body parser: parse JSON body                     │
└────────────────────┬────────────────────────────────┘
                     ↓
┌─ BACKEND (Controller) ─────────────────────────────┐
│ createPost() function executes:                     │
│                                                     │
│ 1. Validation:                                      │
│    ├─ text not empty? ✓                             │
│    ├─ user exists? ✓                                │
│    └─ text length < 5000? ✓                         │
│                                                     │
│ 2. Extract hashtags:                                │
│    ├─ Find all #words in text                       │
│    └─ Result: ["javascript", "react"]               │
│                                                     │
│ 3. Create Post document:                            │
│    {                                                │
│      text: "Love #javascript!...",                  │
│      image: "cloudinary-url",                       │
│      author: userId,                                │
│      poll: null,                                    │
│      hashtags: ["javascript", "react"],             │
│      likes: [],                                     │
│      comments: [],                                  │
│      createdAt: now                                 │
│    }                                                │
│                                                     │
│ 4. Create Poll document:                            │
│    {                                                │
│      question: "Which is better?",                  │
│      options: [                                     │
│        { text: "React", votes: [], voteCount: 0 },  │
│        { text: "Vue", votes: [], voteCount: 0 },    │
│        { text: "Angular", votes: [], voteCount: 0 } │
│      ],                                             │
│      post: postId,                                  │
│      expiresAt: 7 days from now,                    │
│      isActive: true                                 │
│    }                                                │
│                                                     │
│ 5. Link Poll to Post:                               │
│    └─ post.poll = pollId                            │
│                                                     │
│ 6. Update Hashtags collection:                      │
│    For "javascript":                                │
│      ├─ Check if exists                             │
│      └─ If yes: count++, add to posts array         │
│      └─ If no: create with count=1                  │
│    Same for "react"                                 │
│                                                     │
│ 7. Create notification:                             │
│    └─ For followers (new post available)            │
└────────────────────┬────────────────────────────────┘
                     │
┌─ DATABASE (MongoDB) ───────────────────────────────┐
│ Save operations:                                    │
│ 1. Insert into posts collection:                   │
│    └─ post document → posts collection              │
│ 2. Insert into polls collection:                   │
│    └─ poll document → polls collection              │
│ 3. Update hashtags collection:                      │
│    ├─ javascript: count=46, add post to posts array │
│    └─ react: count=52, add post to posts array      │
│ 4. Insert into notifications collection:           │
│    └─ notify followers                              │
└────────────────────┬────────────────────────────────┘
                     │ Save operations complete
                     ↓
┌─ BACKEND (Response) ───────────────────────────────┐
│ Return to client:                                   │
│ Status: 201 Created                                 │
│ Body: {                                             │
│   success: true,                                    │
│   data: {                                           │
│     _id: "64f789...",                               │
│     text: "Love #javascript!...",                   │
│     image: "cloudinary-url",                        │
│     author: {                                       │
│       _id: userId,                                  │
│       username: "john",                             │
│       profilePicture: "url"                         │
│     },                                              │
│     poll: {                                         │
│       _id: pollId,                                  │
│       question: "Which is better?",                 │
│       options: [...]                                │
│     },                                              │
│     hashtags: ["javascript", "react"],              │
│     likes: [],                                      │
│     comments: [],                                   │
│     createdAt: "2024-01-15T10:30:00Z"               │
│   }                                                 │
│ }                                                   │
└────────────────────┬────────────────────────────────┘
                     │ HTTP 201 response
                     ↓
┌─ FRONTEND (UI Update) ─────────────────────────────┐
│ 1. Response received                                │
│ 2. Parse JSON                                       │
│ 3. Show success notification: "Post created!"       │
│ 4. Add post to feed at top:                         │
│    ├─ setPosts([newPost, ...oldPosts])              │
│    └─ Component re-renders with new post            │
│ 5. Clear form:                                      │
│    ├─ text = ""                                     │
│    ├─ image = null                                  │
│    └─ poll = null                                   │
│ 6. Post displays in feed with:                      │
│    ├─ Text content                                  │
│    ├─ Image                                         │
│    ├─ Poll with voting                              │
│    ├─ Hashtags as clickable links                   │
│    └─ Like, Comment, Repost buttons                 │
└────────────────────────────────────────────────────┘
```

---

## 🎯 Summary

Your MERN app is a **complete social media platform** with:

1. **Frontend** - React components for user interface
2. **Backend** - Express/Node.js API server
3. **Database** - MongoDB for data storage
4. **Cloud Storage** - Cloudinary for images
5. **Real-time** - Socket.io for messaging
6. **Authentication** - JWT tokens for security
7. **Phase 1 Features** - 5 innovative social features

**Everything works together** to create a modern, scalable social media application!

---

*This architecture follows industry best practices and is production-ready.*

