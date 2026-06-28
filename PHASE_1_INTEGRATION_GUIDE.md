# Phase 1 Frontend Integration Guide

## Quick Integration Examples

This guide shows how to integrate the new Phase 1 frontend components into existing pages.

---

## 1. Integrate RepostButton into PostCard

**File:** `client/src/components/PostCard.js`

**Current Code (Example):**
```jsx
<button className="btn btn-outline-primary">
  <span>🔄</span> Repost
</button>
```

**Updated Code:**
```jsx
import RepostButton from "./RepostButton";

// In your JSX:
<RepostButton 
  postId={post._id} 
  authorId={post.author._id}
  onRepostSuccess={() => {
    // Refresh post data if needed
    fetchPost();
  }}
/>
```

---

## 2. Add TrendingHashtags to Explore Page

**File:** `client/src/pages/Explore.js`

**Add Import:**
```jsx
import TrendingHashtags from "../components/TrendingHashtags";
```

**Add to JSX (typically in a sidebar):**
```jsx
<div className="explore-container">
  <div className="main-feed">
    {/* Existing explore content */}
  </div>
  
  <aside className="trending-sidebar">
    <TrendingHashtags />
  </aside>
</div>
```

---

## 3. Integrate PollComponent & PollViewer into CreatePost

**File:** `client/src/CreatePost.jsx`

**Add Imports:**
```jsx
import PollComponent from "./components/PollComponent";
import PollViewer from "./components/PollViewer";
```

**Add State:**
```jsx
const [createPoll, setCreatePoll] = useState(false);
const [pollData, setPollData] = useState(null);
```

**Add to Form:**
```jsx
<button 
  type="button" 
  onClick={() => setCreatePoll(!createPoll)}
  className="btn btn-secondary"
>
  {createPoll ? "Remove Poll" : "Add Poll"}
</button>

{createPoll && (
  <PollComponent 
    onPollCreated={(poll) => {
      setPollData(poll);
      setCreatePoll(false);
    }}
  />
)}

{pollData && (
  <div className="poll-preview">
    <h4>Poll Preview:</h4>
    <PollViewer pollId={pollData._id} />
  </div>
)}
```

---

## 4. Display Repost Indicator on Posts

**File:** `client/src/components/PostCard.js`

**Add to Post Metadata:**
```jsx
<div className="post-metadata">
  {post.repostCount && post.repostCount > 0 && (
    <span className="repost-indicator">
      🔄 {post.repostCount} reposts
    </span>
  )}
</div>
```

---

## 5. Add Collections Link in Profile

**File:** `client/src/pages/Profile.js`

**Add Navigation:**
```jsx
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

// In profile actions:
<button 
  className="btn btn-secondary"
  onClick={() => navigate("/collections")}
>
  📁 My Collections
</button>
```

---

## 6. Add Scheduled Posts Link in Profile

**File:** `client/src/pages/Profile.js`

**Add Navigation:**
```jsx
<button 
  className="btn btn-info"
  onClick={() => navigate("/scheduled-posts")}
>
  ⏰ Schedule Posts
</button>
```

---

## 7. Add Poll Voting to Post Display

**File:** `client/src/components/PostCard.js`

**Add to Post Display:**
```jsx
{post.poll && (
  <div className="post-poll">
    <PollViewer pollId={post.poll._id} />
  </div>
)}
```

---

## 8. Show Trending in Home Sidebar

**File:** `client/src/pages/Home.js`

**Add Sidebar:**
```jsx
<div className="home-container">
  <div className="feed">
    {/* Existing feed */}
  </div>
  
  <aside className="sidebar">
    <TrendingHashtags />
  </aside>
</div>
```

---

## Styling Imports Needed

**In your main page files, import the styles:**

```jsx
// In Explore.js or component using RepostButton
import "../styles/repost-button.css";

// In Collections.js (already imported)
import "../styles/collections.css";

// In ScheduledPosts.js (already imported)
import "../styles/scheduled-posts.css";
```

---

## API Response Examples

### TrendingHashtags Response
```json
{
  "trending": [
    {
      "_id": "64f123...",
      "tag": "javascript",
      "count": 245,
      "posts": ["postId1", "postId2"],
      "lastUsedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Poll Response
```json
{
  "_id": "64f456...",
  "question": "Best JavaScript framework?",
  "options": [
    {
      "text": "React",
      "votes": ["userId1", "userId2"],
      "voteCount": 2
    },
    {
      "text": "Vue",
      "votes": ["userId3"],
      "voteCount": 1
    }
  ],
  "expiresAt": "2024-01-20T00:00:00Z"
}
```

### Repost Response
```json
{
  "_id": "64f789...",
  "originalPost": "postId",
  "reposter": "userId",
  "caption": "Check this out!",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Collection Response
```json
{
  "_id": "64f999...",
  "name": "Inspiration",
  "description": "Amazing design ideas",
  "posts": ["postId1", "postId2"],
  "isPublic": true,
  "user": "userId",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Scheduled Post Response
```json
{
  "_id": "64fa11...",
  "author": "userId",
  "text": "Great news coming soon!",
  "image": "https://cloudinary.com/...",
  "scheduledAt": "2024-01-20T15:00:00Z",
  "isPublished": false,
  "hashtags": ["news", "update"],
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

## State Management Pattern (All Components)

All components follow this pattern for consistency:

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

const getAPI = () => {
  return axios.create({
    baseURL: "/api",
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
};

useEffect(() => {
  fetchData();
}, []);

const fetchData = async () => {
  try {
    setLoading(true);
    const api = getAPI();
    const { data: response } = await api.get("/endpoint");
    setData(response);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

---

## Error Handling Pattern

All components use this error pattern:

```jsx
{loading && <p className="loading">Loading...</p>}
{error && <p className="error">Error: {error}</p>}
{data.length === 0 && <p className="empty">No data found</p>}
{data.length > 0 && (
  // Render data
)}
```

---

## Responsive Design

All components are responsive and include:
- Mobile menu optimizations
- Grid layouts that adapt to screen size
- Touch-friendly buttons (min 44x44px)
- Readable font sizes
- Proper spacing for mobile

---

## Browser Compatibility

Components tested and compatible with:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS 12+)

---

## Performance Tips

1. **Lazy Load Components:** Use React.lazy() for non-critical pages
2. **Memoization:** Wrap components with React.memo() if props don't change
3. **API Caching:** Consider caching trending hashtags
4. **Pagination:** Add pagination for large lists
5. **Virtual Scrolling:** Consider for very large collection lists

---

## Common Integration Issues & Solutions

### Issue: "Cannot find module TrendingHashtags"
**Solution:** Check import path is correct
```jsx
// ✅ Correct
import TrendingHashtags from "../components/TrendingHashtags";

// ❌ Wrong
import TrendingHashtags from "./components/TrendingHashtags";
```

### Issue: "Token not found" in API calls
**Solution:** Ensure user is logged in before using components
```jsx
const token = localStorage.getItem("token");
if (!token) {
  navigate("/login");
  return null;
}
```

### Issue: Poll not appearing in post
**Solution:** Check Post model includes poll reference
```jsx
{post.poll && (
  <PollViewer pollId={post.poll} />
)}
```

### Issue: Scheduled post not publishing
**Solution:** Check server cron job is running and time is in future
```jsx
// Minimum 5 minutes in future
const minTime = new Date(Date.now() + 5 * 60000);
```

---

## Component Dependencies

| Component | Dependencies |
|-----------|--------------|
| TrendingHashtags | axios, react-router-dom |
| PollComponent | axios, useState |
| PollViewer | axios, useState, useEffect |
| RepostButton | axios, useState, useEffect |
| Collections | axios, useState, useEffect |
| ScheduledPosts | axios, useState, useEffect, Cloudinary |

---

## Testing Each Component

### Test TrendingHashtags
```bash
1. Navigate to /explore
2. Verify hashtags load
3. Click a hashtag
4. Should navigate to /explore?hashtag=tagname
```

### Test PollComponent
```bash
1. Open create post form
2. Click "Add Poll"
3. Add 3 poll options
4. Click "Create Poll"
5. Verify poll is created and displayed
```

### Test PollViewer
```bash
1. View a post with a poll
2. Click vote option
3. Verify vote count increases
4. Try voting again - should fail
5. Verify "You voted" indicator shows
```

### Test RepostButton
```bash
1. View a post (not your own)
2. Click repost button
3. Enter optional caption
4. Confirm repost
5. Verify repost count increases
6. Click again to remove repost
```

### Test Collections
```bash
1. Navigate to /collections
2. Create new collection
3. Add posts to collection
4. View collection details
5. Delete collection
6. Verify deletion
```

### Test ScheduledPosts
```bash
1. Navigate to /scheduled-posts
2. Schedule a post 10 minutes in future
3. Verify countdown timer
4. Wait for auto-publish (60 seconds)
5. Cancel a scheduled post
6. Verify cancellation
```

---

## Next: Full Integration Checklist

- [ ] RepostButton integrated in PostCard
- [ ] TrendingHashtags on Explore page
- [ ] PollComponent in CreatePost form
- [ ] PollViewer in post display
- [ ] Collections link in Profile
- [ ] ScheduledPosts link in Profile
- [ ] All components styled and responsive
- [ ] All API endpoints tested
- [ ] Error messages display correctly
- [ ] Loading states work properly
- [ ] Mobile responsiveness verified
- [ ] Cross-browser testing passed

