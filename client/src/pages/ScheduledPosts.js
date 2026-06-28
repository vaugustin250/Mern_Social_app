import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/scheduled-posts.css";

const ScheduledPostsManager = () => {
  const [scheduledPosts, setScheduledPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    text: "",
    scheduledAt: "",
    image: null,
    previewUrl: null,
  });
  const currentUserId = localStorage.getItem("userId");

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  useEffect(() => {
    fetchScheduledPosts();
    // Refresh scheduled posts every 30 seconds
    const interval = setInterval(fetchScheduledPosts, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchScheduledPosts = async () => {
    try {
      const api = getAPI();
      const { data } = await api.get("/scheduledPosts/my-scheduled");
      setScheduledPosts(data);
    } catch (err) {
      console.error("Error fetching scheduled posts:", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: file,
          previewUrl: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSchedulePost = async (e) => {
    e.preventDefault();

    if (!formData.text.trim()) {
      alert("Post content is required");
      return;
    }

    if (!formData.scheduledAt) {
      alert("Please select a date and time");
      return;
    }

    const scheduledDate = new Date(formData.scheduledAt);
    if (scheduledDate <= new Date()) {
      alert("Scheduled time must be in the future");
      return;
    }

    try {
      setLoading(true);
      const api = getAPI();
      
      let imageUrl = null;
      if (formData.image) {
        // Upload to Cloudinary
        const uploadFormData = new FormData();
        uploadFormData.append("file", formData.image);
        uploadFormData.append("upload_preset", process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET || "default");

        const cloudinaryResponse = await axios.post(
          `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || "default"}/image/upload`,
          uploadFormData
        );
        imageUrl = cloudinaryResponse.data.secure_url;
      }

      const { data } = await api.post("/scheduledPosts/schedule", {
        text: formData.text,
        image: imageUrl,
        scheduledAt: formData.scheduledAt,
      });

      setScheduledPosts([...scheduledPosts, data]);
      setFormData({
        text: "",
        scheduledAt: "",
        image: null,
        previewUrl: null,
      });
      setShowForm(false);
      alert("Post scheduled successfully!");
    } catch (err) {
      console.error("Error scheduling post:", err);
      alert(err.response?.data?.message || "Failed to schedule post");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSchedule = async (postId) => {
    if (!window.confirm("Cancel this scheduled post?")) {
      return;
    }

    try {
      setLoading(true);
      const api = getAPI();
      await api.delete(`/scheduledPosts/${postId}`);
      setScheduledPosts(scheduledPosts.filter((p) => p._id !== postId));
      alert("Scheduled post cancelled");
    } catch (err) {
      console.error("Error cancelling post:", err);
      alert("Failed to cancel scheduled post");
    } finally {
      setLoading(false);
    }
  };

  const getTimeStatus = (scheduledAt) => {
    const now = new Date();
    const scheduled = new Date(scheduledAt);
    const diff = scheduled - now;

    if (diff <= 0) return "Publishing soon...";
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m left`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h left`;
    return `${Math.floor(diff / 86400000)}d left`;
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 5); // Minimum 5 minutes in future
    return now.toISOString().slice(0, 16);
  };

  return (
    <div className="scheduled-posts-container">
      <div className="scheduled-header">
        <h2>⏰ Scheduled Posts</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close" : "+ Schedule Post"}
        </button>
      </div>

      {showForm && (
        <div className="schedule-form-section">
          <form onSubmit={handleSchedulePost}>
            <div className="form-group">
              <label>Post Content *</label>
              <textarea
                name="text"
                value={formData.text}
                onChange={handleInputChange}
                placeholder="What do you want to post?"
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label>Schedule Date & Time *</label>
              <input
                type="datetime-local"
                name="scheduledAt"
                value={formData.scheduledAt}
                onChange={handleInputChange}
                min={getMinDateTime()}
                required
              />
              <small>Must be at least 5 minutes in the future</small>
            </div>

            <div className="form-group">
              <label>Add Image (optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {formData.previewUrl && (
                <div className="image-preview">
                  <img src={formData.previewUrl} alt="Preview" />
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, image: null, previewUrl: null })
                    }
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? "Scheduling..." : "Schedule Post"}
            </button>
          </form>
        </div>
      )}

      <div className="scheduled-posts-list">
        {loading && scheduledPosts.length === 0 ? (
          <p className="loading">Loading scheduled posts...</p>
        ) : scheduledPosts.length === 0 ? (
          <p className="empty">No scheduled posts. Schedule one to post later!</p>
        ) : (
          <div className="posts-grid">
            {scheduledPosts.map((post) => (
              <div key={post._id} className="scheduled-post-card">
                {post.image && (
                  <div className="post-image">
                    <img src={post.image} alt="Post" />
                  </div>
                )}
                <div className="post-content">
                  <p className="post-text">{post.text.substring(0, 150)}...</p>
                  <div className="post-meta">
                    <span className="scheduled-time">
                      📅 {new Date(post.scheduledAt).toLocaleString()}
                    </span>
                    <span className={`time-status ${getTimeStatus(post.scheduledAt) === 'Publishing soon...' ? 'urgent' : ''}`}>
                      {getTimeStatus(post.scheduledAt)}
                    </span>
                  </div>
                  {post.hashtags && post.hashtags.length > 0 && (
                    <div className="post-tags">
                      {post.hashtags.map((tag, idx) => (
                        <span key={idx} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleCancelSchedule(post._id)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="info-box">
        <h4>💡 How Scheduling Works</h4>
        <ul>
          <li>Posts must be scheduled at least 5 minutes in the future</li>
          <li>System checks and publishes posts every 60 seconds</li>
          <li>Published posts appear on your profile and feed</li>
          <li>You can cancel scheduled posts anytime before they publish</li>
          <li>Hashtags are automatically extracted and tracked</li>
        </ul>
      </div>
    </div>
  );
};

export default ScheduledPostsManager;
