import React, { useState, useEffect } from "react";
import { topics } from "../../utils/topicsData"; // make sure this exists
import { getRandomSubset } from "../../utils/randomizer"; // make sure this exists
import TopicContent from "./TopicContent"; // your component for showing content
import "./TipsHome.css";

const TipsHome = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [randomizedContent, setRandomizedContent] = useState(null);

  // Randomize content when topic changes
  useEffect(() => {
    if (!selectedTopic || !selectedTopic.subtopics) return;

    const randomized = selectedTopic.subtopics.map((sub) => {
      if (sub.content && Array.isArray(sub.content)) {
        return { ...sub, content: getRandomSubset(sub.content, 5) };
      }
      return sub;
    });

    setRandomizedContent(randomized);
  }, [selectedTopic]);

  // Toggle sidebar for mobile
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="tips-container">
      {/* Mobile Header */}
      <div className="mobile-header">
        <h1 className="header-title">Tips & Roadmaps</h1>
        <button onClick={toggleSidebar} className="menu-button">
          <span className={`icon-hamburger ${isSidebarOpen ? "hidden" : ""}`} />
          <span className={`icon-close ${isSidebarOpen ? "" : "hidden"}`} />
        </button>
      </div>

      <div className="main-layout">
        {/* Sidebar */}
        <div className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}>
          <div className="desktop-header">
            <h1 className="header-title">Tips & Roadmaps</h1>
          </div>

          {/* Topics List */}
          <nav className="nav-list">
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => {
                  setSelectedTopic(topic);
                  setIsSidebarOpen(false);
                }}
                className={`nav-item ${selectedTopic?.id === topic.id ? "active" : ""}`}
              >
                <span className="nav-title">{topic.title}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Overlay for mobile */}
        {isSidebarOpen && <div className="overlay" onClick={() => setIsSidebarOpen(false)} />}

        {/* Main Content */}
        <div className="content">
          <main className="content-inner">
            {selectedTopic ? (
              <TopicContent
                selectedTopic={selectedTopic}
                randomizedContent={randomizedContent}
              />
            ) : (
              <p>Please select a topic from the sidebar.</p>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default TipsHome;
