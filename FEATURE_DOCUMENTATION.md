# 📖 Friends & Direct Messaging Feature Documentation

## Overview

This document describes the comprehensive friends management and direct messaging features added to your MERN social app.

---

## 🏗️ Architecture

### Backend Architecture
```
┌─────────────────────────────────────────────────────┐
│                    Server (Express)                  │
├─────────────────────────────────────────────────────┤
│  Routes Layer:                                      │
│  - /api/friends/*  (friendsRoutes.js)              │
│  - /api/chat/*     (chatRoutes.js)                 │
├─────────────────────────────────────────────────────┤
│  Controller Layer:                                  │
│  - friendsController.js (8 functions)              │
│  - chatController.js (5 functions)                 │
├─────────────────────────────────────────────────────┤
│  Model Layer (MongoDB):                             │
│  - User (with friends, friendRequests, blocked)    │
│  - Message (chat messages)                         │
├─────────────────────────────────────────────────────┤
│  Socket.io Layer:                                   │
│  - Real-time messaging                             │
│  - Status updates                                  │
│  - Typing indicators                               │
└─────────────────────────────────────────────────────┘
```

### Frontend Architecture
```
┌─────────────────────────────────────────────────────┐
│              React App (Client)                     │
├─────────────────────────────────────────────────────┤
│  Pages:                                             │
│  - Friends.js (friend management)                  │
│  - DirectMessages.js (chat interface)              │
├─────────────────────────────────────────────────────┤
│  State Management:                                  │
│  - React useState hooks                            │
│  - axios for HTTP requests                         │
│  - Socket.io client for real-time events          │
├─────────────────────────────────────────────────────┤
│  Styling:                                           │
│  - friends.css                                     │
│  - direct-messages.css                             │
└─────────────────────────────────────────────────────┘
```

---

## 👥 Friends Management

### Features

#### 1. Send Friend Request
**Endpoint**: `POST /api/friends/:userId/request`

**What it does**:
- Sends friend request to another user
- Adds request to recipient's `friendRequests` array
- Creates notification
- Validates user exists and prevents duplicate requests

**Request Body**: None (userId in params)

**Response**:
```json
{
  "success": true,
  "message": "Friend request sent"
}
```

**Error Handling**:
- ❌ Cannot request yourself
- ❌ Already friends
- ❌ Request already sent
- ❌ User not found

---

#### 2. Accept Friend Request
**Endpoint**: `POST /api/friends/:userId/accept`

**What it does**:
- Moves user from `friendRequests` to `friends` on both sides
- Creates notification for sender
- Removes request from list

**Response**:
```json
{
  "success": true,
  "message": "Friend request accepted"
}
```

---

#### 3. Decline Friend Request
**Endpoint**: `POST /api/friends/:userId/decline`

**What it does**:
- Removes request without adding to friends

**Response**:
```json
{
  "success": true,
  "message": "Friend request declined"
}
```

---

#### 4. Remove Friend
**Endpoint**: `POST /api/friends/:userId/remove`

**What it does**:
- Removes friendship from both users
- Bidirectional removal

**Response**:
```json
{
  "success": true,
  "message": "Friend removed"
}
```

---

#### 5. Get Friends List
**Endpoint**: `GET /api/friends/:userId`

**What it does**:
- Returns all friends of a user
- Includes populated friend data (name, username, profilePic, bio)

**Response**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "username": "johndoe",
    "profilePic": "https://...",
    "bio": "Love coding!"
  }
]
```

---

#### 6. Get Pending Requests
**Endpoint**: `GET /api/friends/requests`

**What it does**:
- Returns current user's pending friend requests
- Includes sender details

**Response**:
```json
[
  {
    "from": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Jane Smith",
      "username": "jane123",
      "profilePic": "https://...",
      "bio": "Designer"
    },
    "createdAt": "2025-01-15T10:30:00Z"
  }
]
```

---

#### 7. Get My Friends
**Endpoint**: `GET /api/friends/my-friends`

**What it does**:
- Returns current user's friends list
- Alias for getting own friends

---

#### 8. Block/Unblock User
**Endpoints**: 
- `POST /api/friends/:userId/block`
- `POST /api/friends/:userId/unblock`

**What it does**:
- Adds/removes user from blocked list
- Prevents communication when blocked

---

### UI Components

#### Friends Page Tabs

**Friends Tab**:
```
┌─────────────────────────────────────────┐
│  Name                      │ Message    │
│  @username                 │ Remove     │
│  Bio text here...          │            │
└─────────────────────────────────────────┘
```

**Requests Tab**:
```
┌─────────────────────────────────────────┐
│  Avatar │ Name               │ ✓ Accept │
│         │ @username          │ ✗ Decline│
└─────────────────────────────────────────┘
```

**Discover Tab**:
- Search input
- User results with "Add Friend" button

---

## 💬 Direct Messaging

### Features

#### 1. Send Message
**Endpoint**: `POST /api/chat`

**Request Body**:
```json
{
  "to": "507f1f77bcf86cd799439011",
  "text": "Hey! How are you?"
}
```

**Response**:
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "from": { "_id": "...", "name": "..." },
  "to": { "_id": "...", "name": "..." },
  "text": "Hey! How are you?",
  "createdAt": "2025-01-15T10:30:00Z"
}
```

**Process**:
1. Save message to MongoDB
2. Populate sender and receiver info
3. Emit via Socket.io to recipient
4. Update conversation list

---

#### 2. Get Messages
**Endpoint**: `GET /api/chat?withUserId=<userId>`

**What it does**:
- Returns all messages between current user and specified user
- Sorted by creation time (oldest first)

**Response**:
```json
[
  {
    "_id": "...",
    "from": { "_id": "...", "name": "Alice" },
    "to": { "_id": "...", "name": "Bob" },
    "text": "Hi Bob!",
    "createdAt": "2025-01-15T10:00:00Z"
  }
]
```

---

#### 3. Get Conversations
**Endpoint**: `GET /api/chat/conversations/list`

**What it does**:
- Returns list of all conversations
- Groups messages by conversation partner
- Shows last message and timestamp
- Sorted by most recent first

**Response**:
```json
[
  {
    "userId": "507f1f77bcf86cd799439011",
    "user": {
      "_id": "...",
      "name": "John",
      "username": "john123",
      "profilePic": "https://..."
    },
    "lastMessage": "See you tomorrow!",
    "lastMessageTime": "2025-01-15T15:30:00Z",
    "unread": 0
  }
]
```

---

#### 4. Search Messages
**Endpoint**: `GET /api/chat/search?query=<searchTerm>`

**What it does**:
- Searches messages containing the query term
- Case-insensitive search
- Limits to 20 results

**Response**: Array of matching messages

---

#### 5. Delete Message
**Endpoint**: `DELETE /api/chat/:messageId`

**What it does**:
- Removes message from database
- Only sender can delete their own messages
- Authorization check included

**Response**:
```json
{
  "success": true,
  "message": "Message deleted"
}
```

---

### UI Components

#### Messages Page Layout

**Left Panel (Conversations)**:
```
┌──────────────────┐
│ Conversations    │
├──────────────────┤
│ [●] Alice        │ ← Online indicator
│     Last message │
│                  │
│ [⚫] Bob          │ ← Offline
│     Previous msg │
└──────────────────┘
```

**Right Panel (Chat)**:
```
┌──────────────────────────────────┐
│ Alice                    🟢Online │
├──────────────────────────────────┤
│                                  │
│               Hello! 10:30 AM    │
│                                  │
│ Hi Alice!     11:00 AM           │
│                                  │
│            🟢 Typing...          │
│                                  │
├──────────────────────────────────┤
│ [Message input.....] [Send]      │
└──────────────────────────────────┘
```

---

## 🔌 Socket.io Real-Time Features

### Connection Flow

```
1. User Opens Messages Page
   ↓
2. Socket.io Connects
   ↓
3. emit("userOnline", userId)
   ↓
4. Server tracks connection
   ↓
5. Server broadcasts "userStatusChanged"
   ↓
6. All connected users see status
```

### Events

#### User Online
```javascript
// Client emits
socket.emit("userOnline", "userId123");

// Server broadcasts
io.emit("userStatusChanged", { 
  userId: "userId123", 
  status: "online" 
});

// Other clients receive
socket.on("userStatusChanged", (data) => {
  // Update UI
});
```

#### Send Direct Message
```javascript
// Client emits
socket.emit("sendDirectMessage", {
  to: "recipientId",
  from: "senderId",
  message: "Hello!",
  timestamp: new Date()
});

// Server routes to recipient
recipientSocket.emit("receiveDirectMessage", {
  from: "senderId",
  message: "Hello!",
  timestamp: new Date()
});
```

#### Typing Indicator
```javascript
// User starts typing
socket.emit("typing", {
  to: "recipientId",
  from: "senderId"
});

// Recipient sees typing indicator
socket.on("userTyping", (data) => {
  // Show typing animation
});

// User stops typing
socket.emit("stopTyping", {
  to: "recipientId",
  from: "senderId"
});
```

#### Friend Request Notification
```javascript
// Send request
socket.emit("sendFriendRequest", {
  to: "recipientId",
  from: "senderId"
});

// Real-time notification
socket.on("receiveFriendRequest", (data) => {
  // Show notification
});
```

---

## 📊 Data Models

### User Schema (Updated)
```javascript
{
  name: String,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  profilePic: String,
  bio: String,
  followers: [ObjectId],
  following: [ObjectId],
  
  // NEW FIELDS
  friends: [ObjectId],           // Bidirectional friends
  friendRequests: [{
    from: ObjectId,              // Who sent request
    createdAt: Date              // When sent
  }],
  blockedUsers: [ObjectId],      // Users I've blocked
  
  role: String (user/admin),
  createdAt: Date,
  updatedAt: Date
}
```

### Message Schema (Unchanged)
```javascript
{
  from: ObjectId (ref: User),
  to: ObjectId (ref: User),
  text: String,
  createdAt: Date (default: Date.now)
}
```

---

## 🎯 Use Cases

### Use Case 1: Making Friends
```
1. User A searches User B on /friends
2. Clicks "Add Friend"
3. POST /api/friends/:userId/request
4. User B gets notification
5. User B accepts on /friends page
6. POST /api/friends/:userId/accept
7. Both added to each other's friends
8. Can now message directly
```

### Use Case 2: Sending Message
```
1. User A goes to /messages
2. Selects User B from conversation list
3. Types message
4. Submits form
5. POST /api/chat (save to DB)
6. Socket.io emits message
7. User B receives in real-time
8. Chat updates instantly
```

### Use Case 3: Viewing Online Status
```
1. Socket connects
2. emit("userOnline", userId)
3. Server tracks connection
4. broadcast("userStatusChanged")
5. Other users see green dot
6. On disconnect → shows offline
7. Persistence across page refresh
```

---

## 🔒 Security Features

1. **Authentication**: JWT token required for all endpoints
2. **Authorization**: 
   - Can only accept requests sent to you
   - Can only delete your own messages
   - Can only view your own conversations
3. **Validation**: 
   - No duplicate friend requests
   - No self-friend requests
   - No messaging blocked users
4. **Data Sanitization**: 
   - Text trimming
   - XSS protection via React

---

## 📱 Responsive Design

### Desktop Layout
- Sidebar: 300px conversations
- Main: Full-width chat
- Grid: Auto-fill friend cards

### Mobile Layout (<768px)
- Horizontal scrolling conversations
- Full-width messages
- Stack-based friend cards
- Touch-friendly buttons

---

## 🎨 Styling Features

- **Color variables**: Supports CSS custom properties
- **Animations**: Smooth transitions and fadeins
- **Icons**: Emoji-based UI (no extra font files)
- **Dark/Light theme**: Inherits from global theme
- **Accessibility**: Semantic HTML, good contrast

---

## 🚀 Performance Considerations

### Optimizations
1. **Lazy loading**: Conversations load on demand
2. **Message pagination**: Could add later
3. **Socket.io namespacing**: Could organize by user ID
4. **Indexed queries**: MongoDB indexes on from/to fields
5. **Caching**: Could cache friends list

### Database Indexes (Recommended)
```javascript
// Add to Message model
db.messages.createIndex({ from: 1, to: 1 });
db.messages.createIndex({ createdAt: -1 });

// Add to User model
db.users.createIndex({ friends: 1 });
db.users.createIndex({ friendRequests.from: 1 });
```

---

## 🧪 Testing Guide

### Manual Testing
```javascript
// Test 1: Friend Request Flow
1. Register user1 and user2
2. Login as user1
3. Go to /friends → Discover
4. Search user2
5. Click Add Friend
6. Login as user2 → See request
7. Accept request
8. Both see each other as friends

// Test 2: Messaging Flow
1. User1 and user2 are friends
2. User1 goes to /messages
3. Selects user2 from list
4. Types message
5. User2 receives in real-time
6. Can delete own messages
```

---

## 📞 Support & Debugging

### Common Errors

**"Friend request already sent"**
- Clear friend requests first
- Use different users

**Messages not appearing**
- Check Socket.io connection
- Verify both users are friends
- Check browser console for errors

**Offline status stuck**
- Refresh page
- Check server logs
- Restart Socket.io

---

**End of Documentation**
