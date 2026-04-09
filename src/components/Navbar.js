import React, { useState, useContext, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../images/techspace-logo.png";
import "./Navbar.css";

import LoginModal from "./LoginModal";
import { AuthContext } from "./AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const profileRef = useRef(null);

  const handleNavigation = () => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  };

  // 🔥 CLOSE DROPDOWN ON OUTSIDE CLICK
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ GET FIRST NAME
  const firstName =
    user?.name?.split(" ")[0]?.charAt(0).toUpperCase() +
      user?.name?.split(" ")[0]?.slice(1) || "User";

  // ✅ GET INITIALS (RS, JD, etc.)
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        <img src={logo} alt="TechSpace Logo" className="logo-img" />
      </div>

      {/* NAV LINKS */}
      <ul className="nav-links">
        <li><Link to="/" onClick={handleNavigation}>Home</Link></li>

        <li>
          <Link
            to="/courses"
            onClick={handleNavigation}
            style={{
              color: location.pathname.startsWith("/courses") ? "#ff9800" : "white",
              fontWeight: location.pathname.startsWith("/courses") ? "600" : "normal",
            }}
          >
            Courses
          </Link>
        </li>

        <li><Link to="/resources" onClick={handleNavigation}>Free Resources</Link></li>
        <li><Link to="/community" onClick={handleNavigation}>Community</Link></li>
        <li><Link to="/about" onClick={handleNavigation}>About</Link></li>
      </ul>

      {/* RIGHT SIDE */}
      <div className="nav-buttons">

        {user ? (
          <div className="profile-wrapper" ref={profileRef}>

            {/* CLICK AREA */}
            <div
              className="profile-click"
              onClick={() => setShowProfile((prev) => !prev)}
            >
              <span className="welcome-text">
                Hi, {firstName}
              </span>

              {/* ✅ IMAGE OR INITIALS */}
              {user?.picture ? (
                <img
                  src={user.picture}
                  alt="profile"
                  className="profile-img"
                />
              ) : (
                <div className="profile-avatar">
                  {initials}
                </div>
              )}

              <span className="dropdown-arrow">⌄</span>
            </div>

            {/* DROPDOWN */}
            {showProfile && (
              <div className="dropdown">

                <p onClick={() => {
                  navigate("/my-learning");
                  setShowProfile(false);
                }}>
                  My Learning
                </p>

                <p onClick={() => {
                  navigate("/my-courses");
                  setShowProfile(false);
                }}>
                  My Courses
                </p>

                <p onClick={() => {
                  navigate("/profile");
                  setShowProfile(false);
                }}>
                  Profile
                </p>

                <p
                  onClick={() => {
                    logout();
                    setShowProfile(false);
                    navigate("/");
                  }}
                >
                  Logout
                </p>

              </div>
            )}
          </div>
        ) : (
          <>
            <button className="login-btn" onClick={() => setShowLogin(true)}>
              Login
            </button>

            <Link to="/signup" className="signup-btn" onClick={handleNavigation}>
              Sign Up
            </Link>
          </>
        )}

      </div>

      {/* MOBILE MENU */}
      <div
        className={`menu-icon ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={handleNavigation}>Home</Link>
        <Link to="/courses" onClick={handleNavigation}>Courses</Link>
        <Link to="/resources" onClick={handleNavigation}>Free Resources</Link>
        <Link to="/community" onClick={handleNavigation}>Community</Link>
        <Link to="/about" onClick={handleNavigation}>About</Link>

        <hr />

        {user ? (
          <>
            <p onClick={() => navigate("/my-learning")}>My Learning</p>
            <p onClick={() => {
              logout();
              navigate("/");
            }}>
              Logout
            </p>
          </>
        ) : (
          <button onClick={() => setShowLogin(true)}>Login</button>
        )}
      </div>

      {/* OVERLAY */}
      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)}></div>
      )}

      {/* LOGIN MODAL */}
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
      />

    </nav>
  );
}

export default Navbar;