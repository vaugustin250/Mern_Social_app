import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import Friends from "./pages/Friends";
import DirectMessages from "./pages/DirectMessages";
import Explore from "./pages/Explore";
import Stories from "./pages/Stories";
import Collections from "./pages/Collections";
import ScheduledPosts from "./pages/ScheduledPosts";
import Navbar from "./components/Navbar";
import CreatePost from "./CreatePost";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/friends" element={<Friends />} />
        <Route path="/messages" element={<DirectMessages />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/scheduled-posts" element={<ScheduledPosts />} />
      </Routes>
    </>
  );
}

export default App;
