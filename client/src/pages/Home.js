import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";
import "../styles/home.css";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  const loadPosts = async () => {
    try {
      setError("");
      const api = getAPI();
      const res = await api.get("/posts/feed");
      setPosts(res.data);
    } catch (err) {
      console.error("Error loading posts:", err);
      setError("Failed to load posts");
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Post content cannot be empty");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const api = getAPI();
      const fd = new FormData();
      fd.append("text", text);
      if (image) fd.append("image", image);

      await api.post("/posts", fd);
      setText("");
      setImage(null);
      await loadPosts();
    } catch (err) {
      console.error("Error creating post:", err);
      setError(err.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async (postId) => {
    try {
      const api = getAPI();
      await api.post(`/posts/${postId}/like`);
      await loadPosts();
    } catch (err) {
      console.error("Error liking post:", err);
    }
  };

  return (
    <div className="home-container">
      <div className="create-post-section">
        <div className="card">
          <h4 className="mb-3">What's on your mind?</h4>
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <textarea
              className="form-control mb-3"
              placeholder="Share your thoughts..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              disabled={loading}
            />

            <div className="post-input-footer">
              <label className="file-input-label">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files?.[0])}
                  disabled={loading}
                />
                <span className="emoji">🖼️</span>
                <span>Add image</span>
              </label>

              {image && (
                <div className="image-preview">
                  <img src={URL.createObjectURL(image)} alt="preview" />
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => setImage(null)}
                  >
                    ✕
                  </button>
                </div>
              )}

              <button
                className="btn btn-primary"
                type="submit"
                disabled={loading || !text.trim()}
              >
                {loading ? "Posting..." : "Post"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="posts-section">
        {posts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p>No posts yet. Be the first to post!</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              onLike={() => toggleLike(post._id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
