import React from "react";

export default function PhotoPage({ photo, caption, onNext, isLast }) {
  return (
    <div className="photo-page">
      <div className="photo-frame">
        <img src={photo} alt="memory" />
      </div>

      <div className="caption">{caption}</div>

      <button className="next-btn" onClick={onNext}>
        {isLast ? "Replay Album" : "Next ➜"}
      </button>
    </div>
  );
}
