import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/profile.css";

export default function Profile() {
  const { id } = useParams();
  const currentUserId = localStorage.getItem("userId");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [showFollowers, setShowFollowers] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const navigate = useNavigate();

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const userId = id || currentUserId;
    if (userId) {
      fetchUser(userId);
    } else {
      navigate("/login");
    }
  }, [id]);

  const fetchUser = async (userId = id) => {
    try {
      setLoading(true);
      setError("");
      const api = getAPI();
      const userIdToFetch = userId || currentUserId;
      const res = await api.get(`/users/${userIdToFetch}`);
      setUser(res.data);
      
      // Check if current user is following this user
      if (currentUserId !== userIdToFetch && res.data.followers) {
        const isCurrentUserFollowing = res.data.followers.some(f => 
          typeof f === 'string' ? f === currentUserId : f._id === currentUserId
        );
        setIsFollowing(isCurrentUserFollowing);
      } else {
        setIsFollowing(false);
      }
      
      setEditData({
        name: res.data.name,
        bio: res.data.bio || "",
        website: res.data.website || "",
        location: res.data.location || "",
        phone: res.data.phone || "",
      });
    } catch (err) {
      console.error("Error fetching user:", err);
      setError("Failed to load user profile");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      setLoading(true);
      const api = getAPI();
      const formData = new FormData();
      
      formData.append("name", editData.name);
      formData.append("bio", editData.bio);
      formData.append("website", editData.website);
      formData.append("location", editData.location);
      formData.append("phone", editData.phone);
      
      if (profilePicFile) {
        formData.append("profilePic", profilePicFile);
      }
      
      const updateUrl = id || currentUserId;
      await api.put(`/users/${updateUrl}`, formData);
      
      setEditMode(false);
      setProfilePicFile(null);
      alert("Profile updated successfully!");
      await fetchUser(updateUrl);
    } catch (err) {
      console.error("Error updating profile:", err);
      alert(err.response?.data?.message || "Failed to update profile");
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleFollowToggle = async () => {
    try {
      const api = getAPI();
      const userIdToFollow = id || currentUserId;
      const response = await api.post(`/users/${userIdToFollow}/follow`);
      
      // Update the user data and follow state from response
      if (response.data.user) {
        setUser(response.data.user);
        // Check if current user is in the followers array
        const isNowFollowing = response.data.user.followers.some(f => 
          typeof f === 'string' ? f === currentUserId : f._id === currentUserId
        );
        setIsFollowing(isNowFollowing);
      }
    } catch (err) {
      console.error("Error toggling follow:", err);
      alert(err.response?.data?.message || "Failed to update follow status");
    }
  };

  const handleMessage = () => {
    navigate(`/messages?userId=${user._id}`);
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="alert alert-danger">{error}</div>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-container">
        <div className="alert alert-danger">User not found</div>
      </div>
    );
  }

  const isOwnProfile = currentUserId === id;

  return (
    <div className="profile-container">
      {/* Edit Profile Modal */}
      {editMode && isOwnProfile && (
        <div className="modal-overlay" onClick={() => setEditMode(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Profile</h2>
              <button className="modal-close" onClick={() => setEditMode(false)}>✕</button>
            </div>
            
            <div className="modal-body">
              {/* Profile Picture */}
              <div className="form-group">
                <label className="form-label">Profile Picture</label>
                <div className="profile-pic-upload">
                  <img
                    src={profilePicFile ? URL.createObjectURL(profilePicFile) : (user.profilePic || `https://ui-avatars.com/api/?name=${user.name}`)}
                    alt="Preview"
                    className="pic-preview"
                  />
                  <input
                    type="file"
                    id="profilePicInput"
                    onChange={(e) => setProfilePicFile(e.target.files[0])}
                    style={{ display: "none" }}
                    accept="image/*"
                  />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => document.getElementById("profilePicInput").click()}
                  >
                    Change Photo
                  </button>
                </div>
              </div>

              {/* Name */}
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={editData.name}
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                  placeholder="Your name"
                />
              </div>

              {/* Bio */}
              <div className="form-group">
                <label className="form-label">Bio</label>
                <textarea
                  className="form-control"
                  value={editData.bio}
                  onChange={(e) => setEditData({...editData, bio: e.target.value})}
                  placeholder="Tell us about yourself"
                  rows="3"
                />
              </div>

              {/* Website */}
              <div className="form-group">
                <label className="form-label">Website</label>
                <input
                  type="url"
                  className="form-control"
                  value={editData.website}
                  onChange={(e) => setEditData({...editData, website: e.target.value})}
                  placeholder="https://example.com"
                />
              </div>

              {/* Location */}
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  value={editData.location}
                  onChange={(e) => setEditData({...editData, location: e.target.value})}
                  placeholder="City, Country"
                />
              </div>

              {/* Phone */}
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  value={editData.phone}
                  onChange={(e) => setEditData({...editData, phone: e.target.value})}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setEditMode(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpdateProfile}>Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-cover"></div>
        <div className="profile-info">
          <img
            src={user.profilePic || `https://ui-avatars.com/api/?name=${user.name}`}
            alt={user.name}
            className="profile-pic"
          />
          <div className="profile-details">
            <div className="profile-title">
              <h1>{user.name}</h1>
              {user.isVerified && <span className="verified-badge">✓</span>}
            </div>
            <p className="username">@{user.username}</p>
            {user.bio && <p className="bio">{user.bio}</p>}
            <div className="profile-meta">
              {user.location && <span className="meta-item">📍 {user.location}</span>}
              {user.website && <span className="meta-item">🔗 <a href={user.website} target="_blank" rel="noopener noreferrer">Website</a></span>}
              {user.phone && <span className="meta-item">📱 {user.phone}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Actions */}
      {isOwnProfile && (
        <div className="profile-actions">
          <button 
            className="btn btn-primary"
            onClick={() => setEditMode(true)}
            title="Edit your profile"
          >
            ✏️ Edit Profile
          </button>
        </div>
      )}

      {/* Profile Stats */}
      <div className="profile-stats">
        <div className="stat clickable" onClick={() => setShowFollowers(!showFollowers)}>
          <span className="stat-value">{user.followers?.length || 0}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat clickable" onClick={() => setShowFollowers(!showFollowers)}>
          <span className="stat-value">{user.following?.length || 0}</span>
          <span className="stat-label">Following</span>
        </div>
        <div className="stat">
          <span className="stat-value">{user.posts?.length || 0}</span>
          <span className="stat-label">Posts</span>
        </div>
      </div>

      {/* Followers/Following List */}
      {showFollowers && (
        <div className="followers-section">
          <div className="followers-list">
            <h3>Followers ({user.followers?.length || 0})</h3>
            {user.followers?.length > 0 ? (
              <div className="followers-grid">
                {user.followers.map((follower) => (
                  <div key={follower._id} className="follower-card">
                    <img src={follower.profilePic || `https://ui-avatars.com/api/?name=${follower.name}`} alt={follower.name} />
                    <p>{follower.name}</p>
                    <small>@{follower.username}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-state">No followers yet</p>
            )}
          </div>

          <div className="following-list">
            <h3>Following ({user.following?.length || 0})</h3>
            {user.following?.length > 0 ? (
              <div className="following-grid">
                {user.following.map((follow) => (
                  <div key={follow._id} className="follow-card">
                    <img src={follow.profilePic || `https://ui-avatars.com/api/?name=${follow.name}`} alt={follow.name} />
                    <p>{follow.name}</p>
                    <small>@{follow.username}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-state">Not following anyone yet</p>
            )}
          </div>
        </div>
      )}

      {/* Profile Actions */}
      <div className="profile-actions">
        {isOwnProfile ? (
          <>
            <button className="btn btn-primary" onClick={() => setEditMode(true)}>
              ✏️ Edit Profile
            </button>
          </>
        ) : (
          <>
            <button 
              className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'}`}
              onClick={handleFollowToggle}
            >
              {isFollowing ? '✓ Following' : '👥 Follow'}
            </button>
            <button className="btn btn-secondary" onClick={handleMessage}>
              💬 Message
            </button>
          </>
        )}
      </div>
    </div>
  );
}
