import React, { useState } from "react";
import Doorscene from "./components/Doorscene/Doorscene";
import FlowerScene from "./components/flowerscene/flowerscene";
import BackgroundMusic from "./Bakgmusic";
import CakeScene from "./components/Cakescene/Cakescene";
import GiftScene from "./components/Giftscene/Giftscene";
import "./Birthday.css";

const Birthday = () => {
  const [scene, setScene] = useState("door");
  const [musicStarted, setMusicStarted] = useState(false);
  // door → flowers → cake → gift
  {
    scene === "door" && <Doorscene onNext={() => setScene("flowers")} />;
  }
  {
    scene === "flowers" && <FlowerScene onNext={() => setScene("cake")} />;
  }
  {
    scene === "cake" && <CakeScene onNext={() => setScene("gift")} />;
  }
  {
    scene === "gift" && <GiftScene />;
  }

  return (
  <>
    <BackgroundMusic play={musicStarted} />
  <div
    className="birthday-page"
    onClick={() => {
      const audio = document.getElementById("bg-music");
      if (audio) audio.play();
    }}
  >
    {scene === "door" ?<Doorscene onNext={() => setScene("flowers")}  />: scene === "flowers" ?
      <FlowerScene onNext={() => setScene("cake")} />: scene === "cake" ?
      <CakeScene onNext={() => setScene("gift")} />:
      <GiftScene />
    } 
      {/* <CakeScene onNext={() => setScene("gift")} />
      <GiftScene /> */}
  </div>
  </>
  
  )
};

export default Birthday;
