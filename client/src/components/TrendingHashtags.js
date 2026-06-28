import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TrendingHashtags = () => {
  const [hashtags, setHashtags] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  useEffect(() => {
    fetchTrendingHashtags();
  }, []);

  const fetchTrendingHashtags = async () => {
    try {
      setLoading(true);
      const api = getAPI();
      const { data } = await api.get("/hashtags/trending");
      setHashtags(data);
    } catch (err) {
      console.error("Error fetching trending hashtags:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleHashtagClick = (tag) => {
    navigate(`/explore?hashtag=${tag}`);
  };

  return (
    <div className="trending-hashtags">
      <div className="hashtags-header">
        <h3>🔥 Trending Hashtags</h3>
        <button className="refresh-btn" onClick={fetchTrendingHashtags} title="Refresh">
          🔄
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading trending hashtags...</div>
      ) : hashtags.length === 0 ? (
        <div className="empty-state">No trending hashtags yet</div>
      ) : (
        <div className="hashtags-list">
          {hashtags.map((hashtag, index) => (
            <div
              key={hashtag._id}
              className="hashtag-item"
              onClick={() => handleHashtagClick(hashtag.tag)}
            >
              <div className="hashtag-rank">#{index + 1}</div>
              <div className="hashtag-info">
                <h4>#{hashtag.tag}</h4>
                <p className="hashtag-count">{hashtag.count} posts</p>
              </div>
              <div className="hashtag-arrow">→</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrendingHashtags;
