import React from "react";

export default function NavigationBar({ onSettingsClick }) {
  return (
    <div className="navigation-bar">
      <div className="nav-left">
        <button className="nav-icon-btn" aria-label="back">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="11 17 6 12 11 7"></polyline>
            <polyline points="18 17 13 12 18 7"></polyline>
          </svg>
        </button>
        <button className="nav-icon-btn" aria-label="back single">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button className="nav-icon-btn" aria-label="forward">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
        <button className="nav-icon-btn" aria-label="refresh">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
          </svg>
        </button>
      </div>
      {onSettingsClick && (
        <div className="nav-right">
          <button
            className="nav-icon-btn settings-btn"
            onClick={onSettingsClick}
            aria-label="settings"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 1v6m0 6v6m9.66-9.66l-5.2 3M7.54 13.66l-5.2 3m16.32 0l-5.2-3M7.54 10.34l-5.2-3"></path>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
