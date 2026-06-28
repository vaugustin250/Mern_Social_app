# 🎯 Phase 1 Browser Testing Checklist

Complete this checklist to validate all Phase 1 features are working correctly.

---

## ✅ Pre-Testing Setup

- [ ] Server running: `npm start` in `/server` folder
- [ ] Client running: `npm start` in `/client` folder
- [ ] Browser console open (F12) to check for errors
- [ ] Logged in to application with valid account
- [ ] MongoDB connection verified (check server logs)
- [ ] No compilation errors in terminal

---

## 🏠 Navigation Testing

- [ ] Navbar displays all 7 menu items (Feed, Explore, Stories, Friends, Messages, Collections, Scheduled)
- [ ] Clicking each navbar link navigates to correct page
- [ ] Navbar is responsive on mobile (hamburger menu)
- [ ] Profile link navigates to own profile
- [ ] Theme toggle (light/dark mode) works

---

## #️⃣ Hashtag Trending System Tests

**Location:** Explore page sidebar

- [ ] Trending hashtags section loads without errors
- [ ] Shows top 10 hashtags with post counts
- [ ] Each hashtag displays a number (post count)
- [ ] Clicking a hashtag navigates to Explore with that hashtag filtered
- [ ] Refresh button updates trending list
- [ ] Emoji icons display correctly

**Testing Steps:**
1. Navigate to Explore page
2. Look for TrendingHashtags in sidebar
3. Click a hashtag
4. Verify posts with that hashtag display
5. Return to Explore
6. Click refresh button
7. Verify list updates

---

## 🗳️ Poll/Voting Tests

**Location:** Home/Explore feed (on posts with polls)

### Poll Creation

- [ ] CreatePost form has "Add Poll" button
- [ ] Clicking adds poll creation interface
- [ ] Can add 2-5 poll options
- [ ] Can remove poll options
- [ ] Poll options have input fields
- [ ] Submit post with poll completes successfully
- [ ] New post appears in feed with poll displayed

**Testing Steps:**
1. Click "Create Post" button
2. Enter post text
3. Click "Add Poll"
4. Add 3-5 poll options (e.g., "React", "Vue", "Angular")
5. Click "Create Poll"
6. Verify post appears with poll in feed

### Poll Voting

- [ ] Posts with polls display poll options
- [ ] Can click to vote on an option
- [ ] Vote count updates immediately
- [ ] Vote percentage bar displays
- [ ] Cannot vote twice (button disabled after voting)
- [ ] "You voted for..." indicator shows
- [ ] Expiration date displays if set

**Testing Steps:**
1. Find a post with a poll
2. Click an option to vote
3. Verify vote count increases
4. Try to click another option - should fail
5. See "You voted" indicator
6. Check vote percentages update

---

## 🔄 Repost Feature Tests

**Location:** PostCard buttons (next to like/comment)

### Repost Creation

- [ ] Each post has a "Repost" button (🔄 icon)
- [ ] Clicking repost on own post shows error message
- [ ] Clicking repost on other's post shows caption modal
- [ ] Can add optional caption in modal
- [ ] Can cancel caption modal
- [ ] Clicking "Repost" button completes action
- [ ] Repost count increases

**Testing Steps:**
1. Find someone else's post
2. Click repost button
3. Enter an optional caption (e.g., "Love this!")
4. Click confirm
5. Verify repost appears on your profile

### Repost Removal

- [ ] After reposting, button shows as "active" (different color)
- [ ] Clicking active button removes repost
- [ ] Repost count decreases
- [ ] Confirmation appears

**Testing Steps:**
1. Find a post you've reposted
2. Click the repost button (should show active state)
3. Confirm removal
4. Verify repost is removed

---

## 📁 Collections Tests

**Location:** New page at `/collections` or via navbar

### Create Collection

- [ ] Collections page loads without errors
- [ ] "+ New Collection" button visible
- [ ] Clicking button shows form
- [ ] Form has fields: Name, Description, Public/Private toggle
- [ ] Can enter collection name and description
- [ ] Can toggle public/private
- [ ] Can submit form and create collection
- [ ] New collection appears in grid

**Testing Steps:**
1. Navigate to Collections page
2. Click "New Collection"
3. Enter name (e.g., "Inspiration")
4. Enter description
5. Toggle public/private
6. Click create
7. Verify collection appears in grid

### Manage Collections

- [ ] Collections display in grid format
- [ ] Each card shows: icon, name, description, stats
- [ ] Shows post count and public/private status
- [ ] Can click collection to view details in modal
- [ ] Modal shows collection posts
- [ ] Can delete collection with confirmation
- [ ] Deleted collection disappears from grid

**Testing Steps:**
1. Create a collection
2. Click on collection card
3. View details in modal
4. Close modal
5. Click delete button
6. Confirm deletion
7. Verify collection is gone

---

## ⏰ Scheduled Posts Tests

**Location:** New page at `/scheduled-posts` or via navbar

### Schedule a Post

- [ ] ScheduledPosts page loads without errors
- [ ] "+ Schedule Post" button visible
- [ ] Clicking button shows scheduling form
- [ ] Form has fields: Text, Date/Time picker, Optional image
- [ ] Can enter post text
- [ ] Date/time picker shows and works
- [ ] Minimum time validation (5 min in future)
- [ ] Can upload image
- [ ] Image preview displays
- [ ] Can remove image
- [ ] Can submit and schedule post

**Testing Steps:**
1. Navigate to ScheduledPosts page
2. Click "Schedule Post"
3. Enter post text
4. Select date/time (10 minutes from now)
5. Optionally add image
6. Click schedule
7. Verify post appears in scheduled list

### View Scheduled Posts

- [ ] Scheduled posts display in grid
- [ ] Shows: Post content, Image preview, Scheduled time
- [ ] Countdown timer shows time until publish
- [ ] Timer updates in real-time
- [ ] "Publishing soon" appears when < 1 min left
- [ ] Can cancel scheduled post with confirmation
- [ ] Auto-refresh works (every 30 seconds)

**Testing Steps:**
1. Schedule a post
2. Watch countdown timer
3. Wait 60 seconds (or force refresh)
4. Check if post published (moved to feed)
5. Schedule another
6. Cancel it
7. Verify cancellation

### Auto-Publishing

- [ ] Posts auto-publish when scheduled time reaches
- [ ] Published posts appear on user's profile
- [ ] Published posts appear in feed
- [ ] Post uses auto-extracted hashtags
- [ ] Post removes from scheduled list

**Testing Steps:**
1. Schedule post for 2 minutes from now
2. Wait for publish time
3. Refresh page or wait for auto-refresh
4. Verify post appears in feed/profile
5. Check hashtags were extracted

---

## 🔌 API Integration Tests

### API Authentication

- [ ] All API calls include Bearer token
- [ ] Token in localStorage used for auth
- [ ] Logout clears token
- [ ] Cannot access components without token

**Browser Console (F12) Check:**
- [ ] No CORS errors
- [ ] No 401 Unauthorized errors
- [ ] No network failures
- [ ] All responses return 200/201 status

### API Response Validation

- [ ] Trending hashtags return array
- [ ] Polls return options with vote counts
- [ ] Reposts return repost data
- [ ] Collections return with post arrays
- [ ] Scheduled posts return with timestamps

---

## 📱 Mobile Responsiveness Tests

Test on actual mobile device or DevTools device mode

### Layout Responsiveness
- [ ] Navbar is mobile-friendly (hamburger menu)
- [ ] Components stack vertically on mobile
- [ ] Grid layouts adapt to small screens
- [ ] Buttons are touch-friendly (44x44px minimum)
- [ ] Text is readable (14px minimum)
- [ ] No horizontal scrolling

### Mobile Features
- [ ] Collections page works on mobile
- [ ] ScheduledPosts page works on mobile
- [ ] Modals work on mobile screens
- [ ] Forms are usable on mobile
- [ ] Touch interactions work properly

---

## ♿ Accessibility Tests

- [ ] Can navigate with keyboard Tab key
- [ ] Buttons have hover states
- [ ] Form labels are associated with inputs
- [ ] Images have alt text (if applicable)
- [ ] Color contrast is sufficient
- [ ] Focus indicators are visible

---

## ⚠️ Error Handling Tests

### Test Error Scenarios

- [ ] Delete collection shows confirmation dialog
- [ ] Cancel scheduled post shows confirmation
- [ ] Cannot schedule post in past (validation message)
- [ ] Cannot add duplicate vote (error message)
- [ ] Network errors show friendly message
- [ ] Loading states prevent double submission
- [ ] Form validation prevents empty submissions

**Testing Steps:**
1. Try to schedule post in past → should show error
2. Try to vote twice on same poll → should fail
3. Try to delete collection → should confirm
4. Go offline and try API call → should show error
5. Disconnect MongoDB → should show connection error

---

## 🎨 UI/UX Tests

### Visual Design
- [ ] Gradient backgrounds render correctly
- [ ] Colors match design scheme
- [ ] Spacing and padding look good
- [ ] Animations (if any) are smooth
- [ ] Icons render correctly
- [ ] Fonts are readable

### User Feedback
- [ ] Loading spinners show during API calls
- [ ] Success messages appear after actions
- [ ] Error messages are clear and helpful
- [ ] Hover states indicate interactivity
- [ ] Active states show current selection

### Dark Mode (if implemented)
- [ ] Components work in dark mode
- [ ] Contrast is sufficient
- [ ] Colors are readable
- [ ] Theme persists on refresh

---

## 🔒 Security Tests

- [ ] Cannot access pages without authentication
- [ ] Cannot access other user's private data
- [ ] Token is not exposed in code
- [ ] API calls use HTTPS headers properly
- [ ] CSRF tokens not applicable (JWT used)

---

## ⚡ Performance Tests

### Page Load Times
- [ ] Collections page loads within 2 seconds
- [ ] ScheduledPosts page loads within 2 seconds
- [ ] Components render smoothly
- [ ] No lag when scrolling

### API Response Times
- [ ] Hashtags load quickly (< 500ms)
- [ ] Polls render instantly
- [ ] Collections load without delay
- [ ] Scheduled posts load with countdown active

---

## 🌐 Cross-Browser Tests

Test on the following browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (if Mac available)
- [ ] Edge (latest)
- [ ] Mobile Safari (if iOS available)
- [ ] Chrome Mobile (Android)

---

## 📊 Data Persistence Tests

- [ ] Created collections persist after page refresh
- [ ] Scheduled posts persist after refresh
- [ ] Reposts persist after refresh
- [ ] Poll votes persist after refresh
- [ ] Hashtag data updates in real-time

---

## 🐛 Bug Documentation

If you find bugs, document them here:

| Bug # | Description | Severity | Status |
|-------|-------------|----------|--------|
| | | | |
| | | | |
| | | | |

---

## 📝 Additional Notes

### What Worked Well
- 
- 
- 

### Areas for Improvement
- 
- 
- 

### User Feedback
- 
- 
- 

---

## ✅ Final Sign-Off

- [ ] All critical tests passed
- [ ] No blocking bugs found
- [ ] Ready for Phase 2 development
- [ ] Documentation complete
- [ ] Performance acceptable
- [ ] Mobile experience good
- [ ] Users can perform all Phase 1 tasks

---

## 📋 Test Summary

**Total Tests:** 50+
**Passed:** ___/50+
**Failed:** ___/50+
**Warnings:** ___

**Overall Status:** [ ] PASS  [ ] FAIL  [ ] NEEDS FIXES

---

## 🎯 Next Steps (After Testing)

1. [ ] Document any bugs found
2. [ ] Fix critical bugs
3. [ ] Get user feedback
4. [ ] Plan Phase 2 features
5. [ ] Start Phase 2 development

---

**Tester Name:** _______________
**Test Date:** _______________
**Browser/Device:** _______________

