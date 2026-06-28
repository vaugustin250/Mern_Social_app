import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar({ theme, setTheme }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (userId && token) {
      setUser({ id: userId });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setUser(null);
    navigate("/login");
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  if (!user) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">�</span>
          SocialHub
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation Menu */}
        <div className={`navbar-menu ${mobileMenuOpen ? "active" : ""}`}>
          <ul className="navbar-list">
            <li className="navbar-item">
              <Link to="/" className="navbar-link" title="Home">
                <span className="nav-icon">🏠</span>
                <span className="nav-text">Feed</span>
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/explore" className="navbar-link" title="Explore">
                <span className="nav-icon">🔍</span>
                <span className="nav-text">Explore</span>
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/stories" className="navbar-link" title="Stories">
                <span className="nav-icon">📖</span>
                <span className="nav-text">Stories</span>
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/friends" className="navbar-link" title="Friends">
                <span className="nav-icon">👥</span>
                <span className="nav-text">Friends</span>
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/messages" className="navbar-link" title="Messages">
                <span className="nav-icon">💬</span>
                <span className="nav-text">Messages</span>
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/collections" className="navbar-link" title="Collections">
                <span className="nav-icon">📁</span>
                <span className="nav-text">Collections</span>
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/scheduled-posts" className="navbar-link" title="Scheduled Posts">
                <span className="nav-icon">⏰</span>
                <span className="nav-text">Scheduled</span>
              </Link>
            </li>
          </ul>

          {/* Right Section */}
          <div className="navbar-right">
            {/* Theme Toggle */}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            {/* Profile */}
            <Link to={`/profile/${user.id}`} className="navbar-profile">
              <span className="profile-icon">👤</span>
            </Link>

            {/* Logout */}
            <button className="navbar-logout" onClick={handleLogout} title="Logout">
              <span>🚪</span>
              <span className="logout-text">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

