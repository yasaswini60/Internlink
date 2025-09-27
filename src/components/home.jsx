import React from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import "./home.css";

export default function LandingPage() {
  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo"> 
          <span className="logo-icon">IL</span>
          <span className="logo-text">InternLink</span>
        </div>

        <div className="search-bar">
          <input type="text" placeholder="Search role, company, or skill..." />
        </div>
        

        <ul className="nav-links">
            
             <li>Home</li>
          <li>Explore</li>
          
          <li>Tips</li>
          
          <li>Dashboard</li>    
         
        </ul>
        

        <div className="nav-icons">
          <span className="bell">🔔</span>
          <span className="user">👤</span>
          <button className="sign-in">Sign in</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <p className="students-join">🚀 Join 50,000+ students finding their dream internships</p>
        <h1>
          Find internships. <br />
          <span className="highlight">Learn how to land them.</span>
        </h1>
        <p className="sub-text">
          Discover verified opportunities from top companies. Get real application
          tips from peers and recruiters who've been there.
        </p>

        <div className="search-section">
          <button className="search-btn">🔍 Search Internships</button>
          <input type="text" placeholder="" />
        </div>

        <div className="stats">
          <div>
            <h3>500+</h3>
            <p>Verified Companies</p>
          </div>
          <div>
            <h3>10K+</h3>
            <p>Active Internships</p>
          </div>
          <div>
            <h3>85%</h3>
            <p>Success Rate</p>
          </div>
        </div>
      </section>
    </div>
  );
}
