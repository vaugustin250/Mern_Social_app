import React, { useState, useEffect } from "react";
import axios from "axios";

const RepostButton = ({ postId, authorId, onRepostSuccess }) => {
  const [isReposted, setIsReposted] = useState(false);
  const [repostCount, setRepostCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showCaption, setShowCaption] = useState(false);
  const [caption, setCaption] = useState("");
  const currentUserId = localStorage.getItem("userId");

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  useEffect(() => {
    fetchRepostStatus();
  }, [postId]);

  const fetchRepostStatus = async () => {
    try {
      const api = getAPI();
      
      // Get repost count
      const { data: countData } = await api.get(`/reposts/${postId}/count`);
      setRepostCount(countData.count);

      // Get reposts to check if user already reposted
      const { data: repostsData } = await api.get(`/reposts/${postId}/reposts`);
      const userRepost = repostsData.some(r => r.reposter._id === currentUserId);
      setIsReposted(userRepost);
    } catch (err) {
      console.error("Error fetching repost status:", err);
    }
  };

  const handleRepost = async () => {
    if (currentUserId === authorId) {
      alert("You can't repost your own post");
      return;
    }

    if (isReposted) {
      // Remove repost
      try {
        setLoading(true);
        const api = getAPI();
        await api.delete(`/reposts/${postId}`);
        setIsReposted(false);
        setRepostCount(repostCount - 1);
        setShowCaption(false);
        setCaption("");
        
        if (onRepostSuccess) {
          onRepostSuccess();
        }
      } catch (err) {
        console.error("Error removing repost:", err);
        alert("Failed to remove repost");
      } finally {
        setLoading(false);
      }
    } else {
      // Show caption input
      setShowCaption(true);
    }
  };

  const handleConfirmRepost = async () => {
    try {
      setLoading(true);
      const api = getAPI();
      
      await api.post(`/reposts/${postId}/repost`, {
        caption: caption.trim(),
      });

      setIsReposted(true);
      setRepostCount(repostCount + 1);
      setShowCaption(false);
      setCaption("");
      alert("Post reposted successfully!");
      
      if (onRepostSuccess) {
        onRepostSuccess();
      }
    } catch (err) {
      console.error("Error reposting:", err);
      alert(err.response?.data?.message || "Failed to repost");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="repost-button">
      {showCaption && (
        <div className="repost-caption-modal">
          <div className="modal-overlay" onClick={() => setShowCaption(false)}></div>
          <div className="modal-content">
            <h3>Repost with Caption</h3>
            <textarea
              className="form-control"
              placeholder="Add a caption (optional)..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows="3"
            />
            <div className="modal-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowCaption(false)}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleConfirmRepost}
                disabled={loading}
              >
                {loading ? "Reposting..." : "Repost"}
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        className={`repost-btn ${isReposted ? "active" : ""}`}
        onClick={handleRepost}
        disabled={loading}
        title={isReposted ? "Remove repost" : "Repost"}
      >
        <span className="icon">🔄</span>
        <span className="count">{repostCount}</span>
      </button>
    </div>
  );
};

export default RepostButton;
