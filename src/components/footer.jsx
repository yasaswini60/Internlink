import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Logo + About */}
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">IL</span>
            <span className="logo-text">InternLink</span>
          </div>
          <p>Discover internships. Learn from peers. Build your career.</p>
        </div>

        {/* Platform Links */}
        <div className="footer-section">
          <h4>Platform</h4>
          <ul>
            <li>Find Internships</li>
            <li>Career Tips</li>
            <li>Company Portal</li>
          </ul>
        </div>

        {/* Resources Links */}
        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li>Blog</li>
            <li>Help Center</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Subscribe Section */}
        <div className="footer-section">
          <h4>Stay Updated</h4>
          <p>Get the latest internship opportunities in your inbox.</p>
          <div className="subscribe">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2025 InternLink. All rights reserved.</p>
      </div>
    </footer>
  );
}
