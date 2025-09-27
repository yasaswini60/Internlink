// src/components/Tips/QAAccordion.jsx
import React, { useState } from "react";
import "./QAAccordion.css";

const QAAccordion = ({ qaPair, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { q, a } = qaPair;

  return (
    <div className="qa-accordion">
      <div
        className="qa-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <p className="qa-question">
          <span className="qa-number">{index + 1}.</span> {q}
        </p>
        <span className={`qa-arrow ${isOpen ? "open" : ""}`}>
          ▼
        </span>
      </div>

      {isOpen && (
        <div className="qa-body">
          <div className="qa-answer">{a}</div>
        </div>
      )}
    </div>
  );
};

export default QAAccordion;
