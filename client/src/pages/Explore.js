import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/explore.css";

const Explore = () => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("feed");

  const getAPI = () => {
    const token = localStorage.getItem("token");
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  useEffect(() => {
    fetchExploreFeed();
  }, []);

  const fetchExploreFeed = async () => {
    try {
      setLoading(true);
      const API = getAPI();
      const { data } = await API.get("/posts");
      setPosts(data.slice(0, 20));
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length < 2) {
      setUsers([]);
      return;
    }

    try {
      const API = getAPI();
      const { data } = await API.get(`/users/search?query=${query}`);
      setUsers(data);
    } catch (err) {
      console.error("Error searching users:", err);
    }
  };

  return (
    <div className="explore-container">
      <div className="explore-header">
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search users, hashtags..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </div>

      {searchQuery && searchQuery.length > 1 ? (
        <div className="search-results">
          <div className="users-grid">
            {users.length > 0 ? (
              users.map((user) => (
                <Link to={`/profile/${user._id}`} key={user._id} className="user-card">
                  <img
                    src={user.profilePic || `https://ui-avatars.com/api/?name=${user.name}`}
                    alt={user.name}
                    className="user-avatar"
                  />
                  <div className="user-info">
                    <h4>{user.name}</h4>
                    <p>@{user.username}</p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="no-results">No users found</p>
            )}
          </div>
        </div>
      ) : (
        <div className="explore-feed">
          <div className="feed-tabs">
            <button
              className={`tab-btn ${tab === "feed" ? "active" : ""}`}
              onClick={() => setTab("feed")}
            >
              📸 Feed
            </button>
            <button
              className={`tab-btn ${tab === "trending" ? "active" : ""}`}
              onClick={() => setTab("trending")}
            >
              🔥 Trending
            </button>
          </div>

          {loading ? (
            <div className="loading">Loading posts...</div>
          ) : (
            <div className="posts-grid">
              {posts.length > 0 ? (
                posts.map((post) => (
                  <div key={post._id} className="post-grid-item">
                    {post.image && (
                      <img src={post.image} alt="post" className="post-image" />
                    )}
                    <div className="post-overlay">
                      <div className="post-stats">
                        <span>❤️ {post.likes.length}</span>
                        <span>💬 {post.comments.length}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-posts">No posts available</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Explore;
