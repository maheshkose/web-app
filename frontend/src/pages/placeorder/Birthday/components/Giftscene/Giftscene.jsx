import { useState } from "react";
import "./GiftScene.css";

export default function GiftScene() {
  const [open, setOpen] = useState(false);

  return (
    <div className="gift-scene">
      <h1 className="gift-title">
        {open ? "This is for You 💖" : "One Last Surprise 🎁"}
      </h1>

      {!open && (
        <p className="gift-subtitle">Tap the gift to open it ✨</p>
      )}

      {/* Gift Box */}
      <div
        className={`gift-box ${open ? "open" : ""}`}
        onClick={() => setOpen(true)}
      >
        <div className="lid"></div>
        <div className="box"></div>
      </div>

      {/* Hearts */}
      {open && (
        <div className="hearts">
          {[...Array(12)].map((_, i) => (
            <span key={i}>💖</span>
          ))}
        </div>
      )}

      {/* Message */}
      {open && (
        <div className="gift-message">
          <h2>Happy Birthday  🎉</h2>
          <p>
              
            I promise to always make you smile ❤️
            And your gift is Surprise i will give it to you in person
          </p>

          <button className="end-btn">
            Forever Yours 💝
          </button>
        </div>
      )}
    </div>
  );
}
