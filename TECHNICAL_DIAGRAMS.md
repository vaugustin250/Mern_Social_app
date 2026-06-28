# 📊 MERN App - Visual Flowcharts & Diagrams

## 1. Application Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        MERN SOCIAL MEDIA APP                        │
└─────────────────────────────────────────────────────────────────────┘

                              INTERNET/HTTP
                    ┌──────────────────────────────┐
                    │                              │
                    ↓                              ↓
        ┌──────────────────────┐      ┌──────────────────────┐
        │  FRONTEND (React)    │      │  EXTERNAL SERVICES  │
        │  Port: 3001          │      │                      │
        ├──────────────────────┤      ├──────────────────────┤
        │ Components           │      │ Cloudinary           │
        │ Pages                │      │ - Image Upload       │
        │ State Management     │      │ - Image Storage      │
        │ Router               │      │ - CDN Delivery       │
        │ LocalStorage (JWT)   │      │                      │
        └──────────┬───────────┘      └──────────────────────┘
                   │
                   │ REST API + WebSocket
                   │ (axios + Socket.io)
                   │
        ┌──────────↓───────────┐
        │  BACKEND (Express)   │
        │  Port: 3000          │
        ├──────────────────────┤
        │ Routes               │
        │ Controllers          │
        │ Middleware           │
        │ Socket.io            │
        │ Cron Jobs            │
        └──────────┬───────────┘
                   │
                   │ Mongoose ODM
                   │
        ┌──────────↓───────────┐
        │ MONGODB ATLAS        │
        │ (Cloud Database)     │
        ├──────────────────────┤
        │ Collections:         │
        │ - users              │
        │ - posts              │
        │ - comments           │
        │ - hashtags (P1)      │
        │ - polls (P1)         │
        │ - reposts (P1)       │
        │ - scheduledposts(P1) │
        │ - messages           │
        │ - notifications      │
        └──────────────────────┘
```

---

## 2. Request/Response Flow

```
┌─────────────────┐
│  USER ACTION    │
│  (Frontend)     │
└────────┬────────┘
         │
         ↓
    ┌─────────────────────────┐
    │ 1. PREPARE REQUEST      │
    ├─────────────────────────┤
    │ • Get data from form    │
    │ • Upload files if any   │
    │ • Get JWT token         │
    │ • Build request body    │
    └────────┬────────────────┘
             │
             ↓
    ┌─────────────────────────────┐
    │ 2. HTTP REQUEST             │
    ├─────────────────────────────┤
    │ Method: POST/GET/PUT/DELETE │
    │ URL: /api/endpoint          │
    │ Header: Authorization: ...  │
    │ Body: JSON data             │
    └────────┬────────────────────┘
             │
             ↓
    ┌─────────────────────────────┐
    │ 3. BACKEND PROCESSING       │
    ├─────────────────────────────┤
    │ ✓ Logger middleware         │
    │ ✓ Auth middleware           │
    │ ✓ Body parser               │
    │ ✓ Route matching            │
    │ ✓ Controller logic          │
    │ ✓ Database operations       │
    └────────┬────────────────────┘
             │
             ↓
    ┌─────────────────────────────┐
    │ 4. DATABASE TRANSACTION     │
    ├─────────────────────────────┤
    │ • Query or Insert           │
    │ • Update collections        │
    │ • Save to MongoDB           │
    └────────┬────────────────────┘
             │
             ↓
    ┌─────────────────────────────┐
    │ 5. BUILD RESPONSE           │
    ├─────────────────────────────┤
    │ Status: 200/201/400/401/500 │
    │ Body: JSON data             │
    │ Headers: Content-Type, etc. │
    └────────┬────────────────────┘
             │
             ↓
    ┌─────────────────────────────┐
    │ 6. HTTP RESPONSE            │
    ├─────────────────────────────┤
    │ Send to frontend            │
    └────────┬────────────────────┘
             │
             ↓
    ┌─────────────────────────────┐
    │ 7. FRONTEND PROCESSES       │
    ├─────────────────────────────┤
    │ • Parse response            │
    │ • Update state              │
    │ • Re-render components      │
    │ • Show notifications        │
    └─────────────────────────────┘
```

---

## 3. Authentication Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION FLOW                       │
└──────────────────────────────────────────────────────────────┘

REGISTRATION:
──────────────
User enters:         Backend:              Database:
username ────┐       ┌──────────────────┐
email    ────┤──→ 1. Hash password ──→ 2. Save user
password ────┤       2. Verify unique
             └──────→ 3. Save to DB      ← Store in MongoDB

LOGIN:
──────
User enters:         Backend:              Response:
email    ────┐       ┌──────────────────┐
password ────┤──→ 1. Find user     ──→ 2. Generate JWT
             │       2. Compare hash     └─ Return token
             │       3. Verify correct
             └──────→ 4. Create token

TOKEN STORAGE:
───────────────
Browser LocalStorage:
{
  token: "eyJhbGciOiJIUzI1NiIs...",
  userId: "64e456...",
  username: "john"
}

AUTHENTICATED REQUEST:
─────────────────────
1. Get token from localStorage
2. Add to request header:
   Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
3. Backend receives request
4. Extract token from header
5. Verify signature with secret: "mySuperSecretKey123"
6. Check expiration (24 hours)
7. If valid: process request
   If invalid: return 401 Unauthorized

TOKEN EXPIRATION:
─────────────────
Created:    Expires after 24 hours:
00:00 ────────────────────────→ 24:00
      ↑                          ↑
   Valid                     Expired (need to login again)

LOGOUT:
───────
1. User clicks Logout
2. Delete token from localStorage
3. Navigate to /login
4. No more API requests possible
   (no token = 401 Unauthorized)
```

---

## 4. Post Creation Flow (Detailed)

```
┌────────────────────────────────────────────────────────────────┐
│                   POST CREATION PROCESS                        │
└────────────────────────────────────────────────────────────────┘

STEP 1: USER INPUT
──────────────────
User fills form:
├─ Text input: "Love #javascript and #react!"
├─ Select image file
├─ Create poll (optional): 
│  ├─ Question: "Best framework?"
│  └─ Options: ["React", "Vue", "Angular"]
└─ Add more hashtags (optional)

STEP 2: IMAGE UPLOAD (if selected)
───────────────────────────────────
Frontend:                 Cloudinary:           Response:
─────────               ─────────────          ─────────
File object ────────→ Upload to CDN ────→ Secure URL
            ↓                              https://res.cloudinary...
        Show preview

STEP 3: EXTRACT HASHTAGS
────────────────────────
Text: "Love #javascript and #react!"
         │
         ↓ Regex: /#\w+/g
         │
Result: ["javascript", "react"]

STEP 4: PREPARE PAYLOAD
───────────────────────
{
  text: "Love #javascript and #react!",
  image: "https://res.cloudinary.com/...",  ← if uploaded
  poll: {
    question: "Best framework?",
    options: ["React", "Vue", "Angular"]
  },
  hashtags: ["javascript", "react"]
}

STEP 5: SEND REQUEST
────────────────────
POST /api/posts/create
Headers:
  Authorization: Bearer token
  Content-Type: application/json
Body: above payload

STEP 6: BACKEND VALIDATION
──────────────────────────
✓ Text not empty?
✓ Text length < 5000 chars?
✓ User authenticated?
✓ User exists in database?
✓ Poll has 2-5 options?
✓ All validations pass? ✓

STEP 7: CREATE DOCUMENTS
────────────────────────
Create Post:           Create Poll:           Create/Update Hashtags:
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│ _id: ...     │      │ _id: ...     │      │ javascript:  │
│ text: ...    │      │ question: ...│      │   count: 46  │
│ image: ...   │  →   │ options: [...│  →   │   posts: [...│
│ author: uid  │      │ post: postId │      ├──────────────┤
│ hashtags: ...│      │              │      │ react:       │
│ poll: pollId │      │              │      │   count: 52  │
│ likes: []    │      │              │      │   posts: [...│
│ comments: [] │      │              │      └──────────────┘
└──────────────┘      └──────────────┘

STEP 8: SAVE TO DATABASE
────────────────────────
MongoDB:
┌─ posts collection
│  └─ Insert post document
├─ polls collection
│  └─ Insert poll document
└─ hashtags collection
   ├─ Update javascript (count+1)
   └─ Update react (count+1)

STEP 9: SEND RESPONSE
─────────────────────
Status: 201 Created
Body:
{
  success: true,
  data: {
    _id: "64f789...",
    text: "Love #javascript and #react!",
    image: "https://res.cloudinary.com/...",
    author: { _id: uid, username: "john", ... },
    poll: { _id: pollId, question: "...", ... },
    hashtags: ["javascript", "react"],
    likes: [],
    comments: [],
    createdAt: "2024-01-15T10:30:00Z"
  }
}

STEP 10: FRONTEND UPDATE
────────────────────────
1. Receive response
2. Parse JSON
3. Update state: setPosts([newPost, ...oldPosts])
4. Component re-renders
5. Show success notification
6. New post appears at top of feed
7. Clear form inputs
8. User can see their post immediately
```

---

## 5. Phase 1 Features Overview

```
┌─────────────────────────────────────────────────────────────┐
│                   PHASE 1 FEATURES                          │
└─────────────────────────────────────────────────────────────┘

1. HASHTAG TRENDING SYSTEM
   ────────────────────────
   Post → Extract #tags → Update counts → Display trending → User clicks
                            ↓                                    ↓
                        Hashtags collection                Show filtered feed
                        (tag: String, count: Number)

2. POLLS & VOTING
   ───────────────
   Create Post → Add poll → Save options → Display → User votes
      ↓                        ↓              ↓           ↓
   Poll component        Poll collection   PollViewer  Check 1 vote/user
                                                       Update counts

3. REPOSTS
   ────────
   Find post → Click Repost → Enter caption → Save Repost → Show in feed
       ↓           ↓              ↓               ↓             ↓
   PostCard   RepostButton   Modal         Reposts collection  Repost badge

4. COLLECTIONS
   ────────────
   Create collection → Name/description → Public/private → Save posts
         ↓                   ↓                  ↓              ↓
   Collections page    Add to User.collections  Toggle   Link posts

5. SCHEDULED POSTS
   ────────────────
   Schedule → Set time (5+ min) → Upload image → Save → Cron job publishes
      ↓           ↓                    ↓           ↓         ↓
   Form     DateTime picker      Cloudinary   ScheduledPosts  Auto-publish
                                                collection     Every 60 sec
```

---

## 6. Database Schema Relationships

```
┌─────────────────────────────────────────────────────────────┐
│              DATABASE SCHEMA RELATIONSHIPS                   │
└─────────────────────────────────────────────────────────────┘

Users Collection:
┌──────────────────┐
│ _id              │ ← Primary key
│ username         │
│ email            │
│ followers: [id]  │ ← Reference to other users
│ following: [id]  │ ← Reference to other users
│ collections []   │ ← Phase 1: Embedded array
└──────────────────┘
      ↑  ↓
      │  └─→ Post Author ─→ Posts Collection
      │                     ┌──────────────────┐
      │                     │ _id              │
      │                     │ author: userId ──┼─→ Users Collection
      │                     │ comments: [id] ──┼─→ Comments Collection
      │                     │ poll: id ────────┼─→ Polls Collection
      │                     │ hashtags: [str]  │
      │                     └──────────────────┘
      │                              ↓
      │                         Hashtags Collection
      │                         ┌──────────────────┐
      │                         │ tag: String      │
      │                         │ posts: [postId]  │
      │                         │ count: Number    │
      │                         └──────────────────┘
      │
      └─→ Messages ─→ Messages Collection
                      ┌──────────────────┐
                      │ sender: userId ──┼─→ Users Collection
                      │ recipient: userId│
                      │ text: String     │
                      └──────────────────┘

Posts → Polls (optional)
└─ Polls Collection
   ┌──────────────────┐
   │ question: String │
   │ options: []      │
   │ post: postId ────┼─→ Posts Collection
   └──────────────────┘

Posts → Reposts (Phase 1)
└─ Reposts Collection
   ┌──────────────────┐
   │ originalPost: id ┼─→ Posts Collection
   │ reposter: userId ┼─→ Users Collection
   └──────────────────┘

Scheduled Posts (Phase 1)
└─ ScheduledPosts Collection
   ┌──────────────────┐
   │ author: userId ──┼─→ Users Collection
   │ scheduledAt: Date│
   │ publishedPostId ─┼─→ Posts Collection (after publish)
   └──────────────────┘
```

---

## 7. Real-time Communication (Socket.io)

```
┌─────────────────────────────────────────────────────────────┐
│                  SOCKET.IO REAL-TIME FLOW                   │
└─────────────────────────────────────────────────────────────┘

USER 1 (Browser 1)          SERVER                USER 2 (Browser 2)
─────────────────          ──────                ─────────────────
   │                          │                         │
   ├─ Connects ───────────────→ io.on('connection')     │
   │                          │ stores socket.id         │
   │                          │                         │
   ├─ Emit: user-online ─────→ connectedUsers.set() ───→ Broadcast: user online
   │                          │                         │
   ├─ Emit: send-message ────→ Save to DB              │
   │                          │ (Async operation)       │
   │                          │                         │
   │                          ├─ Find recipient socket  │
   │                          │ io.to(recipient).emit() │
   │                          ├────────────────────────→ Emit: receive-message
   │                          │                         │ Message appears instantly
   │                          │                         │
   │                          │ Emit: typing ──────────→ Show "User typing..."
   │                          │                         │
   ├─ Disconnect ────────────→ io.on('disconnect')     │
   │                          │ Remove from users       │
   │                          │ Broadcast: user offline │
   └─────────────────────────→ connectedUsers.delete() ─┘

STORED DATA (Backend):
connectUsers Map:
{
  "userId1": "socket.id#1",
  "userId2": "socket.id#2",
  "userId3": "socket.id#3"
}

MESSAGE FLOW (Detailed):
1. User 1 types message
2. Socket client emits: socket.emit('send-message', data)
3. Server receives: socket.on('send-message', (data) => {...})
4. Server saves to MongoDB (async)
5. Server looks up recipient's socket ID
6. Server broadcasts: io.to(socketId).emit('receive-message', data)
7. User 2's socket receives message
8. User 2's component updates state
9. UI re-renders with new message
10. All happens in ~100ms ⚡
```

---

## 8. Scheduled Post Publishing Flow

```
┌─────────────────────────────────────────────────────────────┐
│             SCHEDULED POST AUTO-PUBLISH FLOW                │
└─────────────────────────────────────────────────────────────┘

USER ACTION:
1. Navigate to /scheduled-posts
2. Fill form:
   ├─ Text: "Great news coming!"
   ├─ Image: upload.jpg → Cloudinary → get URL
   └─ Schedule for: Jan 20, 2024 at 3:00 PM

3. POST /api/scheduledPosts/schedule
4. Backend saves to ScheduledPosts collection:
   {
     text: "Great news coming!",
     image: "cloudinary-url",
     scheduledAt: "2024-01-20T15:00:00Z",
     isPublished: false,
     hashtags: ["news", "update"]
   }

5. Frontend shows countdown timer:
   "3 days 2 hours 45 minutes until publish"

AUTOMATIC PUBLISHING:
─────────────────────
Every 60 seconds, cron job runs:

┌─ Server startup (server.js)
│  └─ setupScheduledPostCron() called
│     └─ node-cron.schedule('*/1 * * * *')  ← Every 60 seconds
│        └─ Call publishScheduledPosts()

publishScheduledPosts():
├─ Query ScheduledPosts where:
│  ├─ scheduledAt <= now (current time)
│  └─ isPublished = false
│
└─ For each scheduled post found:
   ├─ Create new Post document:
   │  {
   │    text: "Great news coming!",
   │    image: "cloudinary-url",
   │    author: userId,
   │    hashtags: ["news", "update"],
   │    likes: [],
   │    comments: []
   │  }
   │
   ├─ Save Post to MongoDB
   │
   ├─ Update hashtags:
   │  └─ "news": count++, add post to posts array
   │  └─ "update": count++, add post to posts array
   │
   ├─ Mark scheduled post as published:
   │  └─ isPublished = true
   │  └─ publishedPostId = new Post._id
   │
   └─ Send notification to user:
      └─ "Your post was published!"

FRONTEND SEES:
└─ Scheduled posts list updates
   ├─ Countdown stops
   ├─ Shows "Published!"
   └─ Post appears in feed

TIMING EXAMPLE:
───────────────
Scheduled for: 2024-01-20 15:00:00 UTC

14:59:00 - Not published (time not reached)
15:00:00 - Cron job runs, publishes post ✓
15:00:30 - User sees post in feed
```

---

## 9. Authentication Middleware Flow

```
┌─────────────────────────────────────────────────────────────┐
│          MIDDLEWARE & REQUEST PROCESSING ORDER              │
└─────────────────────────────────────────────────────────────┘

REQUEST ARRIVES:
┌─────────────────────────────────────────────────────────────┐
│ POST /api/posts/create                                      │
│ Authorization: Bearer eyJhbGciOiJIUzI1NiIs...              │
│ Body: { text: "...", image: "..." }                         │
└────────────┬────────────────────────────────────────────────┘
             │
             ↓ (server.js)
┌─────────────────────────────────────────────────────────────┐
│ MIDDLEWARE 1: Logger Middleware                             │
├─────────────────────────────────────────────────────────────┤
│ • Log timestamp: 2024-01-15T10:30:00Z                       │
│ • Log method: POST                                          │
│ • Log URL: /api/posts/create                                │
│ • Pass to next middleware                                   │
└────────────┬────────────────────────────────────────────────┘
             │
             ↓
┌─────────────────────────────────────────────────────────────┐
│ MIDDLEWARE 2: Body Parser                                   │
├─────────────────────────────────────────────────────────────┤
│ • Parse JSON body                                           │
│ • req.body = { text: "...", image: "..." }                  │
│ • Pass to next middleware                                   │
└────────────┬────────────────────────────────────────────────┘
             │
             ↓
┌─────────────────────────────────────────────────────────────┐
│ MIDDLEWARE 3: Auth Middleware (verifyToken)                │
├─────────────────────────────────────────────────────────────┤
│ • Extract token from header:                                │
│   Authorization: Bearer [TOKEN]                             │
│                                                             │
│ • Verify token signature:                                   │
│   ✓ Use secret: "mySuperSecretKey123"                       │
│   ✓ Check signature valid                                   │
│                                                             │
│ • Check expiration:                                         │
│   ✓ exp > current_time (not expired)                        │
│                                                             │
│ • Extract payload:                                          │
│   {                                                         │
│     userId: "64e456...",                                    │
│     iat: 1698734327,                                        │
│     exp: 1698820727                                         │
│   }                                                         │
│                                                             │
│ • Set on request object:                                    │
│   req.user = { id: "64e456..." }                            │
│                                                             │
│ • Pass to next middleware                                   │
│                                                             │
│ If token invalid: Return 401 Unauthorized                   │
│ If token expired: Return 401 Token Expired                  │
│ If no token: Return 401 No Token Provided                   │
└────────────┬────────────────────────────────────────────────┘
             │
             ↓ (routes/postRoutes.js)
┌─────────────────────────────────────────────────────────────┐
│ ROUTE MATCHING: POST /api/posts/create                      │
├─────────────────────────────────────────────────────────────┤
│ • Find matching route                                       │
│ • Call controller function                                  │
└────────────┬────────────────────────────────────────────────┘
             │
             ↓ (controllers/postController.js)
┌─────────────────────────────────────────────────────────────┐
│ CONTROLLER: createPost()                                    │
├─────────────────────────────────────────────────────────────┤
│ • Access authenticated user: req.user.id                    │
│ • Access request body: req.body                             │
│ • Perform business logic                                    │
│ • Save to database                                          │
│ • Return response                                           │
└────────────┬────────────────────────────────────────────────┘
             │
             ↓
┌─────────────────────────────────────────────────────────────┐
│ RESPONSE SENT TO CLIENT                                     │
├─────────────────────────────────────────────────────────────┤
│ Status: 201 Created                                         │
│ Body: { success: true, data: {...} }                        │
└─────────────────────────────────────────────────────────────┘

KEY POINT:
Each middleware adds to the request and passes it forward.
By the time it reaches the controller, the request has:
✓ Body parsed
✓ User authenticated
✓ Ready for processing
```

---

## 10. Error Handling Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  ERROR HANDLING FLOW                        │
└─────────────────────────────────────────────────────────────┘

ERROR OCCURS AT ANY POINT:

Request → Middleware → Route → Controller → Database
                        ↓
                   ERROR THROWN
                        ↓
         Backend Error Handler Catches It
                        ↓
        ┌───────────────────────────────┐
        │ Identify Error Type           │
        ├───────────────────────────────┤
        │ 1. Validation Error (400)     │
        │    └─ User entered bad data   │
        │                               │
        │ 2. Auth Error (401)           │
        │    └─ Token invalid/expired   │
        │                               │
        │ 3. Permission Error (403)     │
        │    └─ User not authorized     │
        │                               │
        │ 4. Not Found Error (404)      │
        │    └─ Resource doesn't exist  │
        │                               │
        │ 5. Server Error (500)         │
        │    └─ Unexpected error        │
        └──────────────────┬────────────┘
                           │
                           ↓
        ┌─────────────────────────────┐
        │ Send Error Response          │
        ├─────────────────────────────┤
        │ Status: [appropriate code]  │
        │ Body: {                     │
        │   success: false,           │
        │   message: "Error message", │
        │   error: details            │
        │ }                           │
        └──────────────────┬──────────┘
                           │
                           ↓
        ┌─────────────────────────────┐
        │ Frontend Receives Error      │
        ├─────────────────────────────┤
        │ • Parse error message       │
        │ • Show user notification    │
        │ • Log to console            │
        │ • Suggest solution          │
        └─────────────────────────────┘

EXAMPLE ERROR RESPONSES:

1. Missing Field (400):
   Status: 400 Bad Request
   {
     success: false,
     message: "Text is required"
   }

2. Token Expired (401):
   Status: 401 Unauthorized
   {
     success: false,
     message: "Token expired, please login again"
   }

3. Post Not Found (404):
   Status: 404 Not Found
   {
     success: false,
     message: "Post not found"
   }

4. Database Error (500):
   Status: 500 Server Error
   {
     success: false,
     message: "Database connection error"
   }
```

---

## Summary

This diagram set shows:
✅ Complete architecture
✅ Request/response flows
✅ Authentication process
✅ Database relationships
✅ Real-time communication
✅ Phase 1 features
✅ Error handling
✅ Middleware processing

All components work together to create a functional, scalable social media platform!

