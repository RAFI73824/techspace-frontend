import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import logo from "../images/techspace-logo.png";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <img src={logo} alt="TechSpace" />
          <h2>TechSpace Academy</h2>
          <p>Build the future you want.</p>

          <div className="social-icons">
            <span>🌐</span>
            <span>📸</span>
            <span>▶️</span>
          </div>
        </div>

        

        {/* LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
          <Link to="/community">Community</Link>
        </div>

        <div className="footer-links">
          <h3>Useful Links</h3>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Refund Policy</a>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📞 +91 7382463486</p>
          <p>📧 techspaceacademy@gmail.com</p>
          <p>📍 India</p>
        </div>

      </div>
      <div className="footer-bubbles">
  {[...Array(25)].map((_, i) => (
    <span
      key={i}
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 10}s`,
        width: `${8 + Math.random() * 25}px`,
        height: `${8 + Math.random() * 25}px`,
      }}
    ></span>
  ))}
</div>
  


      <div className="footer-bottom">
        © 2026 TechSpace Academy
      </div>

    </footer>
  );
}

export default Footer;