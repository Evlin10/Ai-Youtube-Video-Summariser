import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.body.className = savedTheme === "light" ? "light" : "";

    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.body.className = newTheme === "light" ? "light" : "";
    localStorage.setItem("theme", newTheme);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("lastSummary");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <nav style={styles.nav}>
        <div style={styles.left}>
          <button style={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
            ☰
          </button>
          <span style={styles.brand}>🧠 AI YouTube Summariser</span>
        </div>

        <div style={styles.right}>
          <Link to="/">Home</Link>

          {isLoggedIn ? (
            <>
              <Link to="/history">History</Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}

          <button onClick={toggleTheme} style={styles.toggle}>
            {theme === "dark" ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>
    </>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(10px)"
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  brand: {
    fontWeight: 700
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "16px"
  },
  menuBtn: {
    fontSize: "1.4rem",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "white"
  },
  toggle: {
    fontSize: "1.2rem",
    background: "transparent",
    border: "none",
    cursor: "pointer"
  },
  logoutBtn: {
    background: "transparent",
    border: "1px solid #00d9f5",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "#00d9f5"
  }
};

export default Navbar;