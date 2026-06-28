# 📱 SocialApp - Instagram-Like Social Media Platform

A full-stack MERN (MongoDB, Express, React, Node.js) social media application with real-time messaging, stories, and comprehensive social features.

## ✨ Features

### 👤 User Profile
- Complete user profiles with profile picture, bio, website, location
- Followers/Following system
- Verified badges for users
- Privacy settings (public/private accounts)
- User search functionality

### 📸 Posts & Feed
- Create posts with text and images (Cloudinary integration)
- Like/Unlike posts
- Comments on posts
- Real-time feed with chronological sorting
- Trending feed view

### 📖 Stories
- Create stories with 24-hour expiration
- View stories from following users
- Story viewing analytics
- Auto-delete after 24 hours

### 👥 Friends & Connections
- Send/Accept/Decline friend requests
- Block/Unblock users
- View friends list
- Discover new users
- Friend suggestions

### 💬 Direct Messages
- Real-time messaging with Socket.io
- One-to-one conversations
- Online/Offline status indicators
- Typing indicators
- Message deletion
- Message history

### 🔍 Discovery
- Explore trending posts
- Search users and hashtags
- Suggested users section
- Browse user profiles

### 🔔 Notifications
- Like notifications
- Comment notifications
- Friend request notifications
- Follow notifications
- Follow notifications
- Real-time updates

### 🌓 Theme Support
- Light/Dark mode toggle
- Persistent theme preferences

## 🏗️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Cloudinary** - Image hosting
- **Multer** - File upload

### Frontend
- **React 19** - UI library
- **React Router v7** - Routing
- **Axios** - HTTP client
- **Socket.io-client** - Real-time updates
- **CSS3** - Styling

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Cloudinary account
- Git

## 🚀 Installation

### 1. Clone Repository
```bash
git clone <repository-url>
cd mern-social-app
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `.env` file in server directory:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/social-app
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

### 4. Start Servers

**Backend:**
```bash
cd server
npm start
```

**Frontend (new terminal):**
```bash
cd client
npm start
```

The app will be available at `http://localhost:3000`

## 📁 Project Structure

```
mern-social-app/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   ├── Comment.js
│   │   ├── Story.js
│   │   ├── Message.js
│   │   └── Notification.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   ├── userController.js
│   │   ├── friendsController.js
│   │   ├── chatController.js
│   │   └── storyController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── postRoutes.js
│   │   ├── userRoutes.js
│   │   ├── friendsRoutes.js
│   │   ├── chatRoutes.js
│   │   └── storyRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── cloudinary.js
│   └── server.js
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Profile.js
│   │   │   ├── Friends.js
│   │   │   ├── DirectMessages.js
│   │   │   ├── Explore.js
│   │   │   ├── Stories.js
│   │   │   └── AdminDashboard.js
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PostCard.js
│   │   │   └── ChatWindow.js
│   │   ├── styles/
│   │   │   ├── app.css
│   │   │   ├── home.css
│   │   │   ├── explore.css
│   │   │   ├── stories.css
│   │   │   └── ...
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── package.json
```

## 🔐 Authentication

### Register
```POST /api/auth/register```
```json
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```POST /api/auth/login```
```json
{
  "emailOrUsername": "johndoe",
  "password": "password123"
}
```

## 📝 API Endpoints

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts/feed` - Get feed
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/comment` - Comment on post

### Users
- `GET /api/users/search?query=...` - Search users
- `GET /api/users/:id` - Get user profile
- `POST /api/users/:id/follow` - Follow user

### Friends
- `POST /api/friends/:userId/request` - Send friend request
- `POST /api/friends/:userId/accept` - Accept request
- `POST /api/friends/:userId/decline` - Decline request
- `GET /api/friends/my-friends` - Get friends list

### Messages
- `POST /api/chat` - Send message
- `GET /api/chat?with=userId` - Get messages
- `GET /api/chat/conversations/list` - Get all conversations

### Stories
- `POST /api/stories/create` - Create story
- `GET /api/stories/following` - Get following stories
- `POST /api/stories/:storyId/view` - View story
- `DELETE /api/stories/:storyId` - Delete story

## 🔄 Real-Time Features (Socket.io)

### Events
- `userOnline` - User comes online
- `userOffline` - User goes offline
- `sendDirectMessage` - Send DM
- `receiveDirectMessage` - Receive DM
- `typing` - Show typing indicator
- `stopTyping` - Hide typing indicator
- `userStatusChanged` - Broadcast online status
- `sendFriendRequest` - Send friend request notification
- `receiveFriendRequest` - Receive friend request
- `acceptFriendRequest` - Accept friend request
- `friendRequestAccepted` - Request accepted notification

## 📸 Image Upload

Images are uploaded using **Cloudinary**:
- Profile pictures
- Posts
- Stories

Configure in `.env`:
```
CLOUDINARY_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

## 🎯 Usage Tips

1. **Register** a new account
2. **Login** to access the app
3. **Create a post** with text or image
4. **Search** for friends and send requests
5. **View stories** from your followers
6. **Send messages** to friends in real-time
7. **Like and comment** on posts
8. **Explore** trending content

## 🐛 Troubleshooting

### CORS Error
Ensure backend CORS is configured for your frontend URL in `server.js`

### MongoDB Connection Error
- Check MongoDB URI in `.env`
- Ensure network access is allowed in MongoDB Atlas

### Image Upload Fails
- Verify Cloudinary credentials in `.env`
- Check file size limits

### Real-time Messages Not Working
- Ensure Socket.io is connecting
- Check browser console for errors
- Verify frontend Socket.io URL matches backend

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

## 📧 Support

For issues and questions, please create an issue in the repository.

---

**Made with ❤️ using MERN Stack**
