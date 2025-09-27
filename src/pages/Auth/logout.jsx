import React from "react";
import "./Logout.css";

const Logout = ({ onLogout }) => {
  const handleLogout = () => {
    // Call the logout function passed from parent
    if (onLogout) onLogout();
    console.log("User logged out");
  };

  return (
    <div className="logout-container">
      <div className="logout-box">
        <h2>Welcome!</h2>
        <p>You are logged in.</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Logout;
