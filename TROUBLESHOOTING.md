# 🔧 Troubleshooting Guide

## Common Issues & Solutions

---

## 1️⃣ Messages Not Sending

### Problem
Messages don't appear after clicking Send

### Diagnosis
```javascript
// Check in browser console:
1. Open DevTools (F12)
2. Go to Console tab
3. Look for errors
4. Check Network tab for POST requests
```

### Solutions

**Solution A: Socket.io Not Connected**
```javascript
// Check connection status
console.log("Socket connected:", socket?.connected);
// Should print: true

// Check browser console Network tab
// Look for WebSocket connection to :5000
```

**Fix**: 
- Restart backend server: `npm start` in server folder
- Refresh frontend page
- Check that backend is running on port 5000

**Solution B: API Endpoint Error**
```
Error in Network tab?
- Status 401? → Token expired, login again
- Status 500? → Backend error, check server console
- Status 404? → Route doesn't exist
```

**Solution C: Not Friends Yet**
- Can only message users who are your friends
- Go to `/friends` page
- Send and accept friend request first
- Try messaging again

---

## 2️⃣ Friend Requests Not Showing

### Problem
Can't see pending friend requests

### Solutions

**Quick Fix 1: Refresh Page**
```
1. Go to /friends
2. Click "Requests" tab
3. Press F5 to refresh
4. Check again
```

**Quick Fix 2: Use Different Accounts**
- Use Account A to send request to Account B
- Switch to Account B to see request
- Make sure you're logged in as Account B

**Fix 3: Check Backend Logs**
```bash
# In server folder terminal
npm start
# Should show no errors

# Look for error messages
```

**Fix 4: Verify MongoDB**
```bash
# Check if MongoDB is running
# Windows: MongoDB should be running as service
# If not:
1. Start MongoDB service
2. Try again
```

---

## 3️⃣ Offline Status Stuck

### Problem
User shows as online even though they closed the app

### Root Cause
Socket.io disconnect event not firing properly

### Solutions

**Immediate Fix**
1. Refresh the page
2. Close and reopen messages
3. User should show as offline

**Permanent Fix: Check Server Logs**
```bash
# In server terminal, watch for:
"User disconnected: [socket.id]"

# If you don't see this, socket disconnect not firing
# Restart backend: Ctrl+C then npm start
```

**Browser Cache Issue**
```
1. Hard refresh (Ctrl+Shift+R on Windows)
2. Or Ctrl+F5
3. Or Cmd+Shift+R on Mac
```

---

## 4️⃣ Typing Indicator Not Working

### Problem
Don't see "typing..." animation when user types

### Solutions

**Check 1: Both users online?**
- Both must be on `/messages` page
- Both must see each other online (green dot)

**Check 2: Browser Console**
```javascript
// Type in console while other user types:
socket.on("userTyping", console.log)
// Should log: {from: "userId"}
```

**Check 3: Restart Socket Connection**
- Close messages page
- Open messages page again
- Try typing again

---

## 5️⃣ Messages Not Persisting

### Problem
Messages disappear when page refreshes

### Root Cause
Messages not being saved to database

### Solutions

**Check 1: MongoDB Connection**
```bash
# In server console, look for:
"✅ MongoDB connected successfully"

# If you see error:
1. Check .env file has MONGO_URI
2. Verify MongoDB is running
3. Restart server
```

**Check 2: Check Backend API**
```javascript
// Test in browser console:
fetch('http://localhost:5000/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  },
  body: JSON.stringify({
    to: 'userId',
    text: 'Test message'
  })
})
.then(r => r.json())
.then(console.log)
// Should return message object with _id
```

---

## 6️⃣ Can't Find Users to Add as Friends

### Problem
Search in Discover tab returns no results

### Solutions

**Check 1: Users Actually Exist**
- Are other users registered?
- Are they searching correctly?
- Username should match exactly (case-insensitive)

**Check 2: API Endpoint Missing**
- Do you have `/api/users/search` endpoint?
- If not, implement it:

```javascript
// In server/controllers/userController.js
export const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;
    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { username: { $regex: query, $options: "i" } }
      ]
    }).select("-password").limit(20);
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// In server/routes/userRoutes.js
router.get("/search", auth, searchUsers);
```

---

## 7️⃣ CORS Error

### Problem
```
Access to XMLHttpRequest blocked by CORS policy
```

### Solution

**In server.js, verify CORS config:**
```javascript
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,  // IMPORTANT
  })
);
```

**Also check Socket.io:**
```javascript
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});
```

---

## 8️⃣ Token Expired

### Problem
```
Error: 401 Unauthorized
or
Error: Invalid token
```

### Solution
```javascript
// In browser console:
localStorage.removeItem("token");
localStorage.removeItem("userId");

// Then:
1. Go to /login
2. Login again
3. Try again
```

**Prevent in Future:**
- Token expiry should be set to 7 days or more
- Check `authController.js` for token generation

---

## 9️⃣ Styling Not Applied

### Problem
CSS not showing, elements look broken

### Solutions

**Fix 1: Clear Cache**
```bash
# Terminal
# Stop frontend (Ctrl+C)
# Delete node_modules and cache
rmdir /s node_modules     # Windows
rm -rf node_modules       # Mac/Linux

npm install
npm start
```

**Fix 2: Check CSS Files Exist**
```
client/src/styles/
├── friends.css              ✅ Should exist
└── direct-messages.css      ✅ Should exist
```

**Fix 3: Verify Imports in Components**
```javascript
// At top of Friends.js:
import "../styles/friends.css";

// At top of DirectMessages.js:
import "../styles/direct-messages.css";
```

**Fix 4: Browser DevTools**
```
1. Open DevTools (F12)
2. Go to Elements tab
3. Inspect element
4. Check Styles panel
5. Look for CSS files listed

If CSS files not showing:
- CSS import failed
- File path wrong
- npm start failed
```

---

## 🔟 Backend Server Crashes

### Problem
```
Server stopped unexpectedly
or
npm start fails
```

### Diagnosis

**Check 1: Node Version**
```bash
node --version
# Should be v14 or higher
```

**Check 2: Dependencies Missing**
```bash
npm install
npm start
```

**Check 3: Port Already in Use**
```bash
# If error: "Port 5000 already in use"
# Kill process on port 5000

# Windows:
netstat -ano | findstr :5000
taskkill /PID [PID_NUMBER] /F

# Mac/Linux:
lsof -i :5000
kill -9 [PID]
```

**Check 4: Environment Variables**
```
Check .env file exists with:
- MONGO_URI
- PORT
- FRONTEND_URL
```

**Check 5: MongoDB Error**
```bash
# Server shows MongoDB connection error?

# Windows: Check Services
# Services > MongoDB Server > Start it

# Mac/Linux:
brew services start mongodb-community

# Or verify it's running:
mongosh
# Should connect successfully
```

---

## Performance Issues

### Problem
App is slow or laggy

### Solutions

**Check 1: Browser DevTools Performance**
```
1. F12 > Performance tab
2. Record for 10 seconds
3. Look for long tasks
4. Check network waterfall
```

**Check 2: Reduce Network Requests**
- Don't refresh friends list too often
- Implement debouncing on search
- Limit conversation list to 50 items

**Check 3: Database Indexes**
```bash
# Add to MongoDB:
db.messages.createIndex({ from: 1, to: 1 });
db.messages.createIndex({ createdAt: -1 });
db.users.createIndex({ friends: 1 });
```

---

## Authentication Issues

### Problem
Can't login or token errors

### Solutions

**Check 1: Reset Everything**
```javascript
// In browser console:
localStorage.clear();
// Refresh page
// Login again
```

**Check 2: Backend Auth Routes**
- Verify `/api/auth/register` works
- Verify `/api/auth/login` works
- Check password hashing is working

**Check 3: Test Auth Flow**
```bash
# In terminal, test registration:
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","username":"test123","email":"test@test.com","password":"pass123"}'

# Should return user object with token
```

---

## Database Issues

### Problem
"MongoDB connection error" on server startup

### Solutions

**Check 1: Is MongoDB Running?**
```bash
# Windows:
# Services > look for MongoDB
# Or run: mongosh

# Mac/Linux:
brew services list | grep mongo
# Or run: mongosh
```

**Check 2: Connection String**
```
.env should have:
MONGO_URI=mongodb://localhost:27017/mern-social-app

Or for MongoDB Atlas:
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

**Check 3: Firewall/Network**
- If MongoDB Atlas: Whitelist your IP
- If local: Ensure MongoDB port 27017 is open

---

## WebSocket Connection Issues

### Problem
```
WebSocket connection failed
or
Socket.io not connecting
```

### Solutions

**Check 1: Server Running**
```bash
# Terminal should show:
🚀 Server running on port 5000
```

**Check 2: Browser Console**
```javascript
// Open console and check:
// Should see connection log when /messages loads

// Check Socket.io client version
// Should be 4.x
```

**Check 3: CORS for Socket.io**
```javascript
// Verify in server.js:
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});
```

---

## Still Having Issues?

### Debug Checklist

```
□ Both servers running (backend + frontend)?
□ No error messages in console?
□ CORS is configured?
□ MongoDB is running?
□ .env has correct variables?
□ Tokens are in localStorage?
□ Users are friends?
□ Both on correct pages?
□ Browser cache cleared?
□ Hard refresh done (Ctrl+Shift+R)?
□ Console shows no red errors?
```

### Get Help

1. **Check Console**: F12 > Console tab
2. **Check Network**: F12 > Network tab
3. **Check Server Logs**: Terminal window
4. **Check Browser**: Try different browser
5. **Try Incognito**: Ctrl+Shift+N (Chrome)

### Emergency Reset

```bash
# Complete reset if everything broken:

# 1. Stop servers (Ctrl+C in both terminals)

# 2. Backend reset:
cd server
npm install
npm start

# 3. Frontend reset:
cd ../client
npm install
npm start

# 4. Clear browser:
# Ctrl+Shift+Delete > Clear all
```

---

**Most issues resolve by:**
1. ✅ Restarting both servers
2. ✅ Clearing browser cache
3. ✅ Refreshing page (Ctrl+Shift+R)
4. ✅ Checking console for errors

🎯 **99% of issues fixed with these 4 steps!**
