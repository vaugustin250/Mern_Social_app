import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/collections.css";

const CollectionsManager = () => {
  const [collections, setCollections] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isPublic: false,
  });
  const currentUserId = localStorage.getItem("userId");

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const fetchCollections = async () => {
    try {
      setLoading(true);
      const api = getAPI();
      const { data } = await api.get(`/collections/${currentUserId}`);
      setCollections(data);
    } catch (err) {
      console.error("Error fetching collections:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleCreateCollection = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert("Collection name is required");
      return;
    }

    try {
      setLoading(true);
      const api = getAPI();
      const { data } = await api.post("/collections", formData);
      setCollections([...collections, data]);
      setFormData({ name: "", description: "", isPublic: false });
      setShowForm(false);
      alert("Collection created successfully!");
    } catch (err) {
      console.error("Error creating collection:", err);
      alert("Failed to create collection");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCollection = async (collectionId) => {
    if (!window.confirm("Are you sure you want to delete this collection?")) {
      return;
    }

    try {
      setLoading(true);
      const api = getAPI();
      await api.delete(`/collections/${collectionId}`);
      setCollections(collections.filter((c) => c._id !== collectionId));
      setSelectedCollection(null);
      alert("Collection deleted successfully!");
    } catch (err) {
      console.error("Error deleting collection:", err);
      alert("Failed to delete collection");
    } finally {
      setLoading(false);
    }
  };

  const handleViewCollection = (collection) => {
    setSelectedCollection(collection);
  };

  return (
    <div className="collections-container">
      <div className="collections-header">
        <h2>📁 My Collections</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close" : "+ New Collection"}
        </button>
      </div>

      {showForm && (
        <div className="collection-form">
          <form onSubmit={handleCreateCollection}>
            <div className="form-group">
              <label>Collection Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Inspiration, Ideas, Favorites"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="What's this collection about?"
                rows="3"
              />
            </div>

            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="isPublic"
                name="isPublic"
                checked={formData.isPublic}
                onChange={handleInputChange}
              />
              <label htmlFor="isPublic">Make this collection public</label>
            </div>

            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? "Creating..." : "Create Collection"}
            </button>
          </form>
        </div>
      )}

      <div className="collections-grid">
        {loading && collections.length === 0 ? (
          <p className="loading">Loading collections...</p>
        ) : collections.length === 0 ? (
          <p className="empty">No collections yet. Create one to organize your posts!</p>
        ) : (
          collections.map((collection) => (
            <div
              key={collection._id}
              className="collection-card"
              onClick={() => handleViewCollection(collection)}
            >
              <div className="collection-icon">📁</div>
              <h3>{collection.name}</h3>
              <p className="description">{collection.description || "No description"}</p>
              <div className="collection-stats">
                <span>{collection.posts?.length || 0} posts</span>
                <span className={collection.isPublic ? "public" : "private"}>
                  {collection.isPublic ? "🌐 Public" : "🔒 Private"}
                </span>
              </div>
              <button
                className="btn btn-danger btn-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteCollection(collection._id);
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {selectedCollection && (
        <div className="collection-modal">
          <div className="modal-overlay" onClick={() => setSelectedCollection(null)}></div>
          <div className="modal-content">
            <button
              className="close-btn"
              onClick={() => setSelectedCollection(null)}
            >
              ✕
            </button>
            <h2>{selectedCollection.name}</h2>
            <p className="modal-description">{selectedCollection.description}</p>
            <div className="modal-stats">
              <span>Posts: {selectedCollection.posts?.length || 0}</span>
              <span>{selectedCollection.isPublic ? "🌐 Public" : "🔒 Private"}</span>
            </div>
            <div className="modal-posts">
              {selectedCollection.posts && selectedCollection.posts.length > 0 ? (
                selectedCollection.posts.map((post) => (
                  <div key={post._id} className="post-preview">
                    <p>{post.text?.substring(0, 100)}...</p>
                    <small>{new Date(post.createdAt).toLocaleDateString()}</small>
                  </div>
                ))
              ) : (
                <p>No posts in this collection yet</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectionsManager;
