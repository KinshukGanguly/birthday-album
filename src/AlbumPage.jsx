import React from "react";

const AlbumPage = ({ photo, caption, next, isLast }) => {
  return (
    <div className="center">
      <img src={`/photos/${photo}`} className="photo" alt="album" />

      <div className="caption">{caption}</div>

      {!isLast ? (
        <button className="btn" onClick={next}>Next →</button>
      ) : (
        <button className="btn" onClick={next}>Replay Album</button>
      )}
    </div>
  );
};

export default AlbumPage;
