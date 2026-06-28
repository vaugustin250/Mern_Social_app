import React, { useState } from "react";
import axios from "axios";
import "../styles/post-card.css";

export default function PostCard({ post, onLike, onDelete }) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");
  const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    headers: { Authorization: `Bearer ${token}` },
  });

  const submitComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      setLoading(true);
      await api.post(`/posts/${post._id}/comment`, { text: comment });
      setComment("");
      window.location.reload();
    } catch (err) {
      console.error("Error posting comment:", err);
      alert("Failed to post comment");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    const now = new Date();
    const postDate = new Date(date);
    const diffMs = now - postDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "now";
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;
    return postDate.toLocaleDateString();
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-author">
          <img
            src={post.author.profilePic || `https://ui-avatars.com/api/?name=${post.author.name}`}
            alt={post.author.name}
            className="avatar avatar-md"
          />
          <div className="author-info">
            <strong className="author-name">{post.author.name}</strong>
            <span className="author-meta">@{post.author.username}</span>
            <span className="post-time">{formatDate(post.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="post-content">
        <p>{post.text}</p>
        {post.image && (
          <img src={post.image} alt="post" className="post-image" />
        )}
      </div>

      <div className="post-actions">
        <button
          className="action-btn like-btn"
          onClick={onLike}
          title="Like"
        >
          <span className="emoji">❤️</span>
          <span className="count">{post.likes?.length || 0}</span>
        </button>
        <button
          className="action-btn comment-btn"
          onClick={() => setShowComments(!showComments)}
          title="Comment"
        >
          <span className="emoji">💬</span>
          <span className="count">{post.comments?.length || 0}</span>
        </button>
        <button className="action-btn share-btn" title="Share">
          <span className="emoji">↗️</span>
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
            {post.comments?.map((c, i) => (
              <div key={i} className="comment-item">
                <img
                  src={c.author?.profilePic || `https://ui-avatars.com/api/?name=${c.author?.name}`}
                  alt="avatar"
                  className="avatar avatar-sm"
                />
                <div className="comment-content">
                  <strong>{c.author?.name}</strong>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={submitComment} className="comment-form">
            <img
              src={`https://ui-avatars.com/api/?name=You`}
              alt="your avatar"
              className="avatar avatar-sm"
            />
            <input
              className="form-control"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              disabled={loading}
            />
            <button
              className="btn btn-primary btn-sm"
              type="submit"
              disabled={loading || !comment.trim()}
            >
              {loading ? "..." : "Post"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
