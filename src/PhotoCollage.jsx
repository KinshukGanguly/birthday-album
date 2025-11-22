import React, { useState } from "react";
import "./PhotoCollage.css";

const PHOTOS = [
  { src: "/photos/photo1.png", caption: "Bhau ka Baccha" },
  { src: "/photos/photo2.png", caption: "jawline flex karte huye" },
  { src: "/photos/photo3.png", caption: "Honuman tupi promote korte huye" },
  { src: "/photos/photo4.png", caption: "Pahla quiz mein -40 score karne ka ghamand hain" },
  { src: "/photos/photo5.png", caption: "Red Sweater and Black sweater supremacy" },
  { src: "/photos/photo6.png", caption: "Professor Shonu with Bidhushekhor" }
];

export default function PhotoCollage() {
  const friendName = "Bhetku Bhauu";
  const [index, setIndex] = useState(null);

  return (
    <div className="album-container">
      <header className="album-header">
        <h1>Happy 22nd Birthday, {friendName} 🎉</h1>
        <p>Bhaugiri over the years</p>
      </header>

      <div className="grid">
        {PHOTOS.map((p, i) => (
          <div
            key={i}
            className="photo-card fade-in"
            onClick={() => setIndex(i)}
          >
            <img src={p.src} alt={p.caption} />
            <div className="caption">{p.caption}</div>
          </div>
        ))}
      </div>

      {index !== null && (
        <div className="lightbox" onClick={() => setIndex(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={PHOTOS[index].src} alt="" />
            <p>{PHOTOS[index].caption}</p>

            <div className="nav">
              <button
                onClick={() =>
                  setIndex(prev => (prev === 0 ? PHOTOS.length - 1 : prev - 1))
                }
              >
                ◀ Prev
              </button>

              <button
                onClick={() =>
                  setIndex(prev => (prev === PHOTOS.length - 1 ? 0 : prev + 1))
                }
              >
                Next ▶
              </button>
            </div>

            <button className="close" onClick={() => setIndex(null)}>
              ✕
            </button>
          </div>
        </div>
      )}

      <footer className="footer">Long live Bhauness!!.</footer>
    </div>
  );
}
