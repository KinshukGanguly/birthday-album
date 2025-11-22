import React from "react";

const IntroPage = ({ begin }) => {
  return (
    <div className="center">
      <img src="/filmreel.gif" className="film" alt="Film Reel" />

      <div className="intro-title">Tap to Begin</div>

      <button className="btn" onClick={begin}>
        Start Album
      </button>
    </div>
  );
};

export default IntroPage;
