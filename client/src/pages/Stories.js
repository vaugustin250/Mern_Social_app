import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/stories.css";

const Stories = () => {
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);
  const [storyIndex, setStoryIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploadMode, setUploadMode] = useState(false);
  const [storyImage, setStoryImage] = useState(null);
  const [storyCaption, setStoryCaption] = useState("");
  const [uploading, setUploading] = useState(false);

  const getAPI = () => {
    const token = localStorage.getItem("token");
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      setLoading(true);
      const API = getAPI();
      const { data } = await API.get("/stories/following");
      setStories(data);
    } catch (err) {
      console.error("Error fetching stories:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadStory = async (e) => {
    e.preventDefault();
    if (!storyImage) {
      alert("Please select an image");
      return;
    }

    try {
      setUploading(true);
      const API = getAPI();
      const formData = new FormData();
      formData.append("image", storyImage);
      formData.append("caption", storyCaption);

      await API.post("/stories/create", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Story uploaded successfully!");
      setStoryImage(null);
      setStoryCaption("");
      setUploadMode(false);
      await fetchStories();
    } catch (err) {
      console.error("Error uploading story:", err);
      alert(err.response?.data?.message || "Failed to upload story");
    } finally {
      setUploading(false);
    }
  };

  const viewStory = async (story) => {
    try {
      const API = getAPI();
      await API.post(`/stories/${story._id}/view`);
      setSelectedStory(story);
      setStoryIndex(0);
    } catch (err) {
      console.error("Error viewing story:", err);
    }
  };

  const nextStory = () => {
    if (storyIndex < stories.length - 1) {
      setStoryIndex(storyIndex + 1);
      setSelectedStory(stories[storyIndex + 1]);
    } else {
      setSelectedStory(null);
    }
  };

  const prevStory = () => {
    if (storyIndex > 0) {
      setStoryIndex(storyIndex - 1);
      setSelectedStory(stories[storyIndex - 1]);
    }
  };

  if (uploadMode) {
    return (
      <div className="stories-container">
        <div className="upload-story-card">
          <h2>📸 Create a Story</h2>
          <p>Share what's happening right now!</p>

          {!storyImage ? (
            <div
              className="image-drop-zone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                setStoryImage(e.dataTransfer.files[0]);
              }}
            >
              <input
                type="file"
                id="storyImageInput"
                onChange={(e) => setStoryImage(e.target.files[0])}
                style={{ display: "none" }}
                accept="image/*"
              />
              <label htmlFor="storyImageInput" className="drop-label">
                <span className="upload-icon">📤</span>
                <p>Drag and drop your image here</p>
                <p>or click to select</p>
              </label>
            </div>
          ) : (
            <div className="image-preview-container">
              <img src={URL.createObjectURL(storyImage)} alt="Preview" className="story-preview" />
              <button
                className="btn btn-secondary"
                onClick={() => setStoryImage(null)}
              >
                Change Image
              </button>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Caption (Optional)</label>
            <textarea
              className="form-control"
              value={storyCaption}
              onChange={(e) => setStoryCaption(e.target.value)}
              placeholder="Add a caption to your story..."
              rows="3"
            />
          </div>

          <div className="upload-actions">
            <button className="btn btn-secondary" onClick={() => {
              setUploadMode(false);
              setStoryImage(null);
              setStoryCaption("");
            }}>
              Cancel
            </button>
            <button
              className="btn btn-primary"
              onClick={handleUploadStory}
              disabled={uploading || !storyImage}
            >
              {uploading ? "Uploading..." : "Upload Story"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="stories-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading stories...</p>
        </div>
      </div>
    );
  }

  if (selectedStory) {
    return (
      <div className="story-viewer">
        <div className="story-container">
          <img src={selectedStory.image} alt="story" className="story-image" />
          <div className="story-header">
            <img
              src={selectedStory.author.profilePic || `https://ui-avatars.com/api/?name=${selectedStory.author.name}`}
              alt={selectedStory.author.name}
              className="story-author-pic"
            />
            <div className="story-author-info">
              <h3>{selectedStory.author.name}</h3>
              <p>@{selectedStory.author.username}</p>
            </div>
            <button onClick={() => setSelectedStory(null)} className="close-btn">✕</button>
          </div>
          {selectedStory.caption && <p className="story-caption">{selectedStory.caption}</p>}
          <div className="story-nav">
            <button onClick={prevStory} className="nav-btn prev-btn">❮</button>
            <button onClick={nextStory} className="nav-btn next-btn">❯</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stories-container">
      <div className="stories-header">
        <h2>📖 Stories</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setUploadMode(true)}
          title="Create a new story"
        >
          ➕ New Story
        </button>
      </div>
      {loading ? (
        <div className="loading">Loading stories...</div>
      ) : stories.length > 0 ? (
        <div className="stories-list">
          {stories.map((story) => (
            <div
              key={story._id}
              className="story-item"
              onClick={() => viewStory(story)}
            >
              <img src={story.image} alt="story" className="story-thumbnail" />
              <div className="story-info">
                <img
                  src={story.author.profilePic || `https://ui-avatars.com/api/?name=${story.author.name}`}
                  alt={story.author.name}
                  className="story-author-avatar"
                />
                <p>{story.author.username}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-stories">No stories from your following</p>
      )}
    </div>
  );
};

export default Stories;
