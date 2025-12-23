import { useState } from "react";
import "./Doorscene.css";
import FlowerScene from "../flowerscene/flowerscene";

export default function Doorscene({onNext}) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    setTimeout(() => {
      onNext(); // move to next scene after animation
    }, 2500);
  };

  return (
    <div className={`scene }`}>
      <h1 className="welcome-text">Push the door to open</h1>

      <div className="door-scene">
        <div className={`door-frame ${open ? 'change-bg' : ''}`}>
        <div className={`door ${open ? "open" : ""}`} onClick={handleOpen}>
          <span className="door-handle"></span>
        </div>
         <div className={`right-door ${open ? "open" : ""}`} onClick={handleOpen}>
          <span className="right"></span>
        </div>
      </div>
      </div>
     
    </div>
  );
}
