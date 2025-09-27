
// src/components/Tips/TopicContent.jsx

import React from "react";
import QAAccordion from "./QAAccordion";

import "./TopicContent.css";

const TopicContent = ({ selectedTopic, randomizedContent }) => {
  if (!selectedTopic) {
    return (
      <div className="welcome-container">
        <div className="welcome-icon">
          <span className="icon-book" />
        </div>
        <h3 className="welcome-title">Welcome to Tips & Roadmaps</h3>
        <p className="welcome-text">
          Select a topic from the sidebar to start your learning journey. Each
          section contains curated content, tips, and resources.
        </p>
      </div>
    );
  }

  return (
    <div className="topic-wrapper">
      <div className="topic-header">
        <div className="topic-header-icon">{selectedTopic.icon || <span className="icon-square" />}</div>
        <h2 className="topic-header-title">{selectedTopic.title}</h2>
      </div>

      {/* Main content */}
      {selectedTopic.content && (
        <div className="card">
          <h3 className="card-title">
            <span className="icon-star" /> Key Points
          </h3>
          <ul className="card-list">
            {selectedTopic.content.map((item, index) => (
              <li key={index} className="list-item">
                <span className="dot-purple" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tips section */}
      {selectedTopic.tips && (
        <div className="card card-green">
          <h3 className="card-title">
            <span className="icon-award" /> Pro Tips
          </h3>
          <ul className="card-list">
            {selectedTopic.tips.map((tip, index) => (
              <li key={index} className="list-item">
                <span className="dot-green" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Subtopics */}
      {(randomizedContent || selectedTopic.subtopics) && (
        <div className="subtopics-wrapper">
          {(randomizedContent || selectedTopic.subtopics).map((sub, index) => (
            <div key={index} className="card">
              <div className="subtopic-header">
                {sub.icon && <div className="subtopic-icon">{sub.icon}</div>}
                <div className="subtopic-info">
                  <h3 className="subtopic-title">{sub.title}</h3>
                  {sub.level && (
                    <div className="subtopic-tags">
                      <span className="tag-blue">{sub.level}</span>
                      {sub.duration && (
                        <span className="tag-green">{sub.duration}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {sub.content && (
                <div className="subtopic-content">
                  {sub.content.map((item, idx) => (
                    <div key={idx}>
                      {typeof item === "string" ? (
                        <div className="list-item">
                          <span className="dot-purple" />
                          <span>{item}</span>
                        </div>
                      ) : (
                        <QAAccordion qaPair={item} index={idx} />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {sub.projects && (
                <div className="projects-box">
                  <h4 className="projects-title">Recommended Projects:</h4>
                  <div className="projects-grid">
                    {sub.projects.map((project, idx) => (
                      <span key={idx} className="project-tag">
                        {project}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Additional sections */}
      {selectedTopic.platforms && (
        <div className="card">
          <h3 className="card-title">Practice Platforms</h3>
          <div className="platforms-grid">
            {selectedTopic.platforms.map((platform, index) => (
              <div key={index} className="platform-card">
                <h4 className="platform-name">{platform.name}</h4>
                <p className="platform-difficulty">{platform.difficulty}</p>
                <p className="platform-focus">{platform.focus}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TopicContent;
