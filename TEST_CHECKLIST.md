# ✅ Full App Test Checklist

## Current Status: ✅ READY TO TEST!

Both servers are running:
- Backend: `http://localhost:5000` ✅
- Frontend: `http://localhost:3000` ✅
- MongoDB: Connected ✅

---

## 🧪 Test Case 1: Registration

**Steps:**
1. Go to http://localhost:3000/register
2. Fill form:
   - Name: `Test User`
   - Username: `testuser123`
   - Email: `test@example.com`
   - Password: `password123`
3. Click "Sign up"

**Expected Result:**
- ✅ See "Account created! Redirecting to login..."
- ✅ Redirected to login page after 2 seconds
- ✅ No error messages

**If Failed:**
- Check browser console (F12 → Console)
- Check server terminal for errors
- Verify MongoDB is still connected

---

## 🧪 Test Case 2: Login

**Steps:**
1. On login page (or go to http://localhost:3000/login)
2. Enter:
   - Email/Username: `test@example.com` or `testuser123`
   - Password: `password123`
3. Click "Login"

**Expected Result:**
- ✅ Logged in successfully
- ✅ Redirected to home feed
- ✅ See "What's on your mind?" post form
- ✅ See navbar with theme toggle and "Logout" button

**If Failed:**
- Double-check credentials
- Check browser console for errors
- Verify server is running

---

## 🧪 Test Case 3: Create Post (Text Only)

**Steps:**
1. On home page
2. In the post form, type: `Hello! This is my first post! 🎉`
3. Click "Post" button

**Expected Result:**
- ✅ Post appears below the form
- ✅ Shows your name and username
- ✅ Shows post text
- ✅ Shows timestamp (e.g., "now")
- ✅ Has like and comment buttons

**If Failed:**
- Check if text is in the textarea
- Check browser console for errors
- Look at server terminal for error messages

---

## 🧪 Test Case 4: Create Post with Image

**Steps:**
1. On home page
2. Type text: `Here's a photo! 📸`
3. Click the image upload button (📸 icon or click the dashed area)
4. Select an image file from your computer
5. Verify image preview shows
6. Click "Post" button

**Expected Result:**
- ✅ Post appears with image
- ✅ Image is properly displayed
- ✅ No errors in console
- ✅ Image is from Cloudinary (check URL)

**If Failed:**
- Check if image file format is correct (PNG, JPG, GIF)
- Check file size (should be < 10MB)
- Check Cloudinary credentials in .env
- Look at browser console (F12) for error
- Look at server terminal for upload errors

---

## 🧪 Test Case 5: Like a Post

**Steps:**
1. Find any post on the feed
2. Click the ❤️ button

**Expected Result:**
- ✅ Button highlights/changes color
- ✅ Like count increases
- ✅ Your profile picture appears in likes
- ✅ No error messages

**If Failed:**
- Check browser console for errors
- Verify you're logged in

---

## 🧪 Test Case 6: Comment on Post

**Steps:**
1. Find any post
2. Click the 💬 button
3. Type a comment: `Great post!`
4. Click "Post" button

**Expected Result:**
- ✅ Comments section opens
- ✅ Your comment appears
- ✅ Shows your name and comment text
- ✅ Comment count increases

**If Failed:**
- Check browser console for errors
- Verify you're logged in

---

## 🧪 Test Case 7: Theme Toggle

**Steps:**
1. Click the theme button (🌙 or ☀️) in navbar
2. Observe the page

**Expected Result:**
- ✅ Page changes to dark mode (dark background, light text)
- ✅ All text remains readable
- ✅ Click again to switch back to light mode
- ✅ Theme persists on page refresh

**If Failed:**
- This shouldn't fail if CSS is loaded correctly
- Press F5 to refresh the page

---

## 🧪 Test Case 8: View Profile

**Steps:**
1. Click on any user's name or avatar on a post
2. You should be redirected to their profile

**Expected Result:**
- ✅ See profile header with avatar
- ✅ See user stats (followers, following, posts)
- ✅ See "Follow" and "Message" buttons

**If Failed:**
- Check URL (should be /profile/[userId])
- Check browser console for errors

---

## 🧪 Test Case 9: Logout

**Steps:**
1. Click "Logout" button in navbar
2. Browser redirects to login page

**Expected Result:**
- ✅ Token is cleared from localStorage
- ✅ Redirected to login page
- ✅ Navbar shows "Login" and "Register" buttons

**If Failed:**
- Check browser console for errors

---

## 📊 Test Summary

| Test | Result | Notes |
|------|--------|-------|
| Registration | ⬜ | Start here |
| Login | ⬜ | After registration |
| Text Post | ⬜ | Simple test |
| Image Post | ⬜ | Important for image upload |
| Like | ⬜ | Test interactions |
| Comment | ⬜ | Test interactions |
| Theme Toggle | ⬜ | Test styling |
| Profile | ⬜ | Test routing |
| Logout | ⬜ | Test cleanup |

---

## 🎯 Mark Your Progress

- ⬜ = Not tested yet
- 🟨 = Testing in progress
- ✅ = Passed
- ❌ = Failed

---

## 🚨 Common Issues & Quick Fixes

| Issue | Fix |
|-------|-----|
| "MongoDB error" | Restart server, check MongoDB whitelist |
| "Cannot register" | Check if password is 6+ characters |
| "Image won't upload" | Check Cloudinary .env vars, check file size |
| "Page not loading" | Verify both servers running (ports 3000, 5000) |
| "Theme not working" | Refresh page (F5), clear cache (Ctrl+Shift+Del) |
| "Comments not showing" | Refresh page (F5) or wait a moment |

---

## 📞 Need Help?

If something fails:
1. **Note the test case number** (1-9)
2. **Screenshot the error** (F12 → Console)
3. **Check server terminal** for error messages
4. **Tell me the exact error message**

Then I can fix it! 🚀

---

**You're all set! Go test your app! 🎉**
