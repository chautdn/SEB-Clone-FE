import React from "react";

export default function QuestionCard({
  question,
  bookmarked,
  onToggleBookmark,
  answer,
  onAnswer,
}) {
  return (
    <div className="question-card">
      <div className="question-header">
        <div className="question-title">
          <span className="question-label">
            CÂU HỎI {question.displayId || question.id} (SINGLECHOICE)
          </span>
          <button
            className={`star ${bookmarked ? "on" : ""}`}
            onClick={onToggleBookmark}
            aria-label="bookmark"
          >
            {bookmarked ? "⭐" : "☆"}
          </button>
        </div>
      </div>

      <hr className="divider" />

      <div className="question-text">{question.text}</div>

      <hr className="divider" />

      <div className="options">
        {question.options.map((opt, i) => (
          <label key={i} className={`option ${answer === i ? "selected" : ""}`}>
            <input
              type="radio"
              name={`q_${question.displayId || question.id}`}
              checked={answer === i}
              onChange={() => onAnswer(i)}
            />
            <span className="option-text">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
