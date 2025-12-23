import { useState } from "react";
import "./Cakescene.css";

export default function CakeScene({ onNext }) {
  const [candlesOff, setCandlesOff] = useState(false);
  const [cut, setCut] = useState(false);

  return (
    <div className="cake-scene">
      <h1 className="cake-title">Make a Wish 🎂</h1>

      {!candlesOff && (
        <p className="cake-subtitle">Tap the cake to blow candles 💨</p>
      )}

      {/* Cake */}
      <div
        className={`cake ${cut ? "cut" : ""}`}
        onClick={() => !candlesOff && setCandlesOff(true)}
      >
       
        <div className="candles">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="candle">
              <span className={`flame ${candlesOff ? "off" : ""}`} />
            </div>
          ))}
        </div>

        
        <div className="layer top"></div>
        <div className="layer middle"></div>
        <div className="layer bottom"></div>
      </div>

       
    

      {/* Knife */}
      {candlesOff && !cut && (
        <>
          <p className="cake-subtitle">Tap the knife to cut the cake 🔪</p>
          <div className="knife" onClick={() => setCut(true)}>
            🔪
          </div>
        </>
      )}

      {cut && <p className="wish-text">Cake Cut Successfully 🎉🍰</p>}

      {cut && (
        <button className="next-btn" onClick={onNext}>
          🎁 Continue
        </button>
      )}
    </div>
  );
}
