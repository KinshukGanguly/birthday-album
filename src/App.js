import React, { useState, useRef } from "react";
import IntroPage from "./IntroPage";
import AlbumPage from "./AlbumPage";
import "./style.css";

function App() {
  const [page, setPage] = useState(0);
  const audioRef = useRef(null);

  const photos = [
    { file: "photo1.png", caption: "Happy 22nd Birthday Bhau Ka Baccha 🎉" },
    { file: "photo2.png", caption: "Aise hi jawline flex karte rahiye" },
    { file: "photo3.png", caption: "Aur honuman tupi se aurafarm karte rahiye" },
    { file: "photo4.png", caption: "Pahla quiz mein -40 laane ka ghamand hain" },
    { file: "photo5.png", caption: "Red and Black sweater supremacy" },
    { file: "photo6.png", caption: "From Bidhushekhor " }
  ];

  const beginAlbum = () => {
    setPage(1);
    audioRef.current.play();
  };

  const goNext = () => {
    if (page === photos.length) {
      // Replay
      setPage(0);
      return;
    }
    setPage(page + 1);
  };

  return (
    <>
      <audio ref={audioRef} src="/bg-music.mp3" loop />

      {page === 0 ? (
        <IntroPage begin={beginAlbum} />
      ) : (
        <AlbumPage
          photo={photos[page - 1].file}
          caption={photos[page - 1].caption}
          next={goNext}
          isLast={page === photos.length}
        />
      )}
    </>
  );
}

export default App;
