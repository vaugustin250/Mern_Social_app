# 🚀 Professional Social Media App - Complete Setup & Usage Guide

## 📦 Project Overview

A **fully-featured professional social media application** built with the MERN stack (MongoDB, Express, React, Node.js) featuring:

✅ Real-time messaging  
✅ Story sharing (24-hour auto-delete)  
✅ Profile management  
✅ Friend system  
✅ Post feed with likes/comments  
✅ User exploration  
✅ Dark/Light theme  
✅ Fully responsive design  

---

## 🖥 System Requirements

- Node.js v18+
- MongoDB (local or cloud - Atlas)
- npm or yarn package manager
- Windows/Mac/Linux OS

---

## 🔧 Installation & Setup

### Step 1: Clone/Navigate to Project

```bash
cd c:\Users\agust\mern-social-app
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ../client
npm install
cd ../
```

### Step 4: Configure Environment Variables

Create `.env` file in `server/` directory:

```env
# MongoDB
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
# OR for local MongoDB:
MONGO_URI=mongodb://localhost:27017/mern-social-app

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here_12345

# Port
PORT=5000

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

---

## 🚀 Running the Application

### Option 1: Run Both Servers (Recommended)

**Terminal 1 - Backend**
```bash
cd c:\Users\agust\mern-social-app\server
node server.js
```

Expected output:
```
🚀 Server running on port 5000
✅ MongoDB connected successfully
```

**Terminal 2 - Frontend**
```bash
cd c:\Users\agust\mern-social-app\client
npm start
```

Expected output:
```
Compiled successfully!
You can now view client in the browser.
Local:            http://localhost:3000
```

### Option 2: Use NPM Scripts

**Terminal 1 - Backend**
```bash
cd server
npm start
```

**Terminal 2 - Frontend**
```bash
cd client
npm start
```

---

## 🌐 Access the Application

Once both servers are running:

```
🔗 App URL: http://localhost:3000
📊 Backend API: http://localhost:5000
```

Open http://localhost:3000 in your browser to start using the app!

---

## 📋 User Registration

1. Click "Register" on login page
2. Fill in:
   - Email address
   - Password (min 6 characters)
3. Click "Create Account"
4. You'll be logged in automatically

---

## 🎯 Main Features Usage

### 1. 🏠 Feed - View Posts
- See posts from followed users
- Create new posts with text/image
- Like and comment on posts
- See real-time updates

### 2. 🔍 Explore - Discover Content
- Browse all posts
- Search for users
- Discover trending content
- Find new people to follow

### 3. 📖 Stories - Share & View
- **Create Story**: Click "➕ New Story"
  - Upload image (drag & drop or click)
  - Add optional caption
  - Click "Upload Story"
  - ✅ Story live for 24 hours
  
- **View Stories**: Click story thumbnail
  - Navigate with ❮ ❯ buttons
  - Click ✕ to close

### 4. 👥 Friends - Manage Relationships
- **Search**: Type username in search bar
- **Send Request**: Click "Add Friend"
- **Accept**: Go to Requests tab
- **View Friends**: Browse friends list

### 5. 💬 Messages - Direct Chat
- **Open Chat**: Click on user/start new
- **Send Message**: Type and press Enter/click Send
- **Real-time**: Messages appear instantly (Socket.io)
- **Online Status**: See when users are online

### 6. 👤 Profile - Your Profile
- **View**: Click profile icon or from post
- **Edit**: Click "✏️ Edit Profile"
  - Update profile picture
  - Add/edit bio
  - Add website, location, phone
  - Save changes
- **View Stats**: See followers/following count
- **See Followers**: Click follower count to view list

---

## 🎨 Personalization

### Theme Toggle
- Click moon (🌙) icon in navbar to switch to dark mode
- Click sun (☀️) icon to switch to light mode
- Preference saves automatically

### Mobile View
- App works perfectly on all devices
- Navbar collapses to hamburger menu (☰) on mobile
- Touch-friendly buttons and forms

---

## 🔐 Security Best Practices

✅ **Do's**:
- Use strong password (min 8 characters, mix of letters/numbers)
- Keep your login token secure
- Don't share password with anyone
- Log out when using shared computer

❌ **Don'ts**:
- Don't share your password
- Don't use browser remember password on shared devices
- Don't expose API keys/secrets in client code
- Don't commit .env files to version control

---

## 🛠 Troubleshooting

### Issue: Port 5000 already in use

**Solution**:
```bash
# Windows - Kill process using port 5000
Get-Process -Name node | Stop-Process -Force
```

### Issue: Port 3000 already in use

**Solution**:
```bash
# Set different port
$env:PORT=3001
npm start
```

### Issue: Cannot connect to MongoDB

**Solutions**:
1. Check MongoDB is running locally:
   ```bash
   mongod
   ```
2. Verify connection string in `.env`
3. Check MongoDB Atlas credentials
4. Ensure firewall allows connection

### Issue: API calls returning 401 (Unauthorized)

**Solution**:
- Try logging out and logging in again
- Clear localStorage: Open DevTools (F12) → Application → Storage → LocalStorage → Clear All
- Refresh page

### Issue: Real-time messages not working

**Solution**:
- Check WebSocket connection in DevTools Console
- Verify Socket.io server running on port 5000
- Refresh page
- Check browser WebSocket support (Chrome/Firefox/Edge OK)

### Issue: Image upload not working

**Solution**:
- Check file size (< 5MB recommended)
- Verify image format (JPG, PNG, GIF, WebP)
- Check browser file upload permissions
- Try different browser

---

## 📊 Project Structure

```
mern-social-app/
├── server/
│   ├── controllers/       # Business logic
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API endpoints
│   ├── middleware/       # Auth, validation
│   ├── utils/            # Helper functions
│   ├── server.js         # Main server file
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── pages/        # Page components
│   │   ├── components/   # Reusable components
│   │   ├── styles/       # CSS files
│   │   ├── App.js        # Main app component
│   │   └── index.js      # Entry point
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## 🔌 API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/users/:id` | Get user profile |
| PUT | `/api/users/:id` | Update profile |
| GET | `/api/users/search` | Search users |
| POST | `/api/posts` | Create post |
| GET | `/api/posts/feed` | Get feed |
| POST | `/api/posts/:id/like` | Like post |
| POST | `/api/stories/create` | Create story |
| GET | `/api/stories/following` | Get stories |
| POST | `/api/chat` | Send message |
| GET | `/api/chat/conversations/list` | Get chats |
| POST | `/api/friends/:id/request` | Send friend request |
| GET | `/api/friends/requests` | Get requests |

---

## 📈 Performance Tips

1. **Image Optimization**:
   - Compress images before uploading
   - Use modern formats (WebP)
   - Recommend max 5MB file size

2. **Caching**:
   - Browser caches API responses
   - Clear cache if issues occur (Ctrl+Shift+Delete)

3. **Network**:
   - Check internet speed
   - Close unused tabs
   - Use wired connection for better stability

---

## 🐛 Development Tips

### Debug Mode

Open DevTools (F12) to:
- Check console for errors
- View network requests
- Debug JavaScript
- Check localStorage
- Monitor WebSocket (Socket.io)

### Common Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| 400 | Bad Request | Check input data |
| 401 | Unauthorized | Login again |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Check server logs |

---

## 📚 Documentation Files

- `FIXES_SUMMARY.md` - All issues fixed
- `TESTING_GUIDE.md` - Complete testing checklist
- `README.md` - Project overview
- This file - Setup & usage guide

---

## 🚢 Deployment (Production)

### Prepare for Production

1. **Build React**:
   ```bash
   cd client
   npm run build
   ```

2. **Set Environment Variables**:
   ```env
   NODE_ENV=production
   MONGO_URI=[your_production_mongodb]
   JWT_SECRET=[strong_secret_key]
   ```

3. **Deploy Options**:
   - **Heroku**: Automatic deployment from GitHub
   - **AWS**: EC2 + S3 for images
   - **DigitalOcean**: Droplet + managed database
   - **Vercel**: Frontend only (require backend elsewhere)
   - **Railway**: Modern alternative to Heroku

---

## 📞 Getting Help

### Resources
- 📖 [React Documentation](https://react.dev)
- 📖 [Express Guide](https://expressjs.com)
- 📖 [MongoDB Docs](https://docs.mongodb.com)
- 📖 [Socket.io Docs](https://socket.io/docs)

### Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run production build
npm run build

# Check for errors
npm run lint

# Clear npm cache
npm cache clean --force
```

---

## ✨ Features Completed

### Authentication & User Management
- ✅ User registration
- ✅ User login with JWT
- ✅ Logout
- ✅ Session persistence
- ✅ Protected routes

### Profile Management
- ✅ View profile
- ✅ Edit profile (picture, bio, location, etc.)
- ✅ Followers/following system
- ✅ User search
- ✅ Verified badge support

### Social Features
- ✅ Create posts
- ✅ Like/unlike posts
- ✅ Comment on posts
- ✅ View post feed
- ✅ User profiles from posts

### Story System
- ✅ Create 24-hour stories
- ✅ View stories
- ✅ Navigate between stories
- ✅ Auto-delete after 24 hours
- ✅ View tracking

### Messaging System
- ✅ Direct messaging
- ✅ Real-time message delivery
- ✅ Conversations list
- ✅ Message history
- ✅ Online/offline status
- ✅ Typing indicators

### Friends System
- ✅ Send friend requests
- ✅ Accept/decline requests
- ✅ Remove friends
- ✅ Friend list
- ✅ Block/unblock users

### UI/UX Features
- ✅ Dark/Light theme toggle
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Smooth animations
- ✅ Professional styling
- ✅ Loading states
- ✅ Error handling

---

## 🎯 Next Steps

1. **Register & Explore**: Create an account and test all features
2. **Invite Friends**: Share with others and test messaging
3. **Share Stories**: Upload and view stories with others
4. **Customize Profile**: Add your bio, location, website
5. **Give Feedback**: Let me know what you'd like improved

---

## 📅 Last Updated
**October 28, 2025**

## 📊 Status
✅ **Production Ready**

## 🎉 Enjoy Your Social Media App!

You now have a fully-functional, professional-grade social media application!

---

**Questions?** Check the troubleshooting section or consult the documentation files.

**Ready to deploy?** Follow the deployment guide above.

**Want to customize?** The codebase is well-structured and documented for easy modifications.

🚀 **Let's go build something amazing!**
