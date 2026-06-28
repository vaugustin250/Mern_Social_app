import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/admin.css";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/admin/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>👥 Admin Dashboard</h1>
        <p>Manage all users in the system</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👤</div>
          <p>No users found</p>
        </div>
      ) : (
        <div className="users-grid">
          <div className="users-table">
            <div className="table-header">
              <div className="col-name">Name</div>
              <div className="col-username">Username</div>
              <div className="col-email">Email</div>
              <div className="col-actions">Actions</div>
            </div>

            {users.map((user) => (
              <div key={user._id} className="table-row">
                <div className="col-name">
                  <div className="user-cell">
                    <img
                      src={user.profilePic || `https://ui-avatars.com/api/?name=${user.name}`}
                      alt={user.name}
                      className="user-avatar"
                    />
                    <span>{user.name}</span>
                  </div>
                </div>
                <div className="col-username">@{user.username}</div>
                <div className="col-email">{user.email}</div>
                <div className="col-actions">
                  <button className="btn btn-sm btn-primary">View</button>
                  <button className="btn btn-sm btn-danger">Ban</button>
                </div>
              </div>
            ))}
          </div>

          <div className="stats-sidebar">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <div className="stat-value">{users.length}</div>
                <div className="stat-label">Total Users</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <div className="stat-value">
                  {users.filter((u) => !u.isAdmin).length}
                </div>
                <div className="stat-label">Regular Users</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">👨‍💼</div>
              <div className="stat-info">
                <div className="stat-value">
                  {users.filter((u) => u.isAdmin).length}
                </div>
                <div className="stat-label">Admins</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
