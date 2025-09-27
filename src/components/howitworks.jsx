import React from "react";
import "./HowItWorks.css";

export default function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2>How It Works</h2>
      <p className="subtitle">
        Your journey to the perfect internship is just three steps away
      </p>

      <div className="steps">
        {/* Step 1 */}
        <div className="step">
          <div className="icon-box blue">
            <span className="step-number">1</span>
            🔍
          </div>
          <h3>Discover Opportunities</h3>
          <p>
            Browse thousands of verified internships from top companies worldwide.
          </p>
        </div>

        {/* Step 2 */}
        <div className="step">
          <div className="icon-box green">
            <span className="step-number">2</span>
            📄
          </div>
          <h3>Apply with Confidence</h3>
          <p>
            Get expert tips on resumes, cover letters, and interview prep from our
            community.
          </p>
        </div>

        {/* Step 3 */}
        <div className="step">
          <div className="icon-box yellow">
            <span className="step-number">3</span>
            📈
          </div>
          <h3>Track & Succeed</h3>
          <p>
            Monitor your applications and celebrate your wins with our built-in tracker.
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-bar">
        <span className="dot blue"></span>
        <span className="line"></span>
        <span className="dot green"></span>
        <span className="line"></span>
        <span className="dot yellow"></span>
      </div>
    </section>
  );
}
