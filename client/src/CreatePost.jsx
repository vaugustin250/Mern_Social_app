import React, { useState } from "react";
import axios from "axios";
import "./styles/create-post.css";

function CreatePost() {
  const [postText, setPostText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!postText.trim()) {
      setError("Post content cannot be empty");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();
      formData.append("text", postText);
      if (imageFile) formData.append("image", imageFile);

      const res = await axios.post(
        `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/posts`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("✅ Post created successfully!");
      setPostText("");
      setImageFile(null);

      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to create post. Try again.";
      setError(message);
      console.error("Post creation error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-page">
      <div className="create-post-card">
        <h2>Create a New Post</h2>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="create-post-form">
          <div className="form-group">
            <textarea
              placeholder="What's on your mind?"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              rows={5}
              disabled={loading}
              className="form-control"
            />
            <p className="char-count">
              {postText.length}/280 characters
            </p>
          </div>

          <div className="file-upload-section">
            <label htmlFor="image-input" className="file-upload-label">
              <span className="upload-icon">📸</span>
              <span>Click to upload image or drag and drop</span>
              <span className="file-info">(PNG, JPG, GIF up to 10MB)</span>
            </label>
            <input
              id="image-input"
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0])}
              disabled={loading}
              className="file-input"
            />
          </div>

          {imageFile && (
            <div className="image-preview-section">
              <div className="preview-header">
                <h4>Preview</h4>
                <button
                  type="button"
                  className="btn-clear"
                  onClick={() => setImageFile(null)}
                >
                  Remove
                </button>
              </div>
              <img
                src={URL.createObjectURL(imageFile)}
                alt="preview"
                className="preview-image"
              />
            </div>
          )}

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !postText.trim()}
            >
              {loading ? "📤 Posting..." : "📤 Post"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setPostText("");
                setImageFile(null);
                setError("");
                setSuccess("");
              }}
              disabled={loading}
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
