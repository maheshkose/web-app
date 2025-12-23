import { useEffect, useState } from "react";
import "./FlowerScene.css";
// import flower from "../../../../../assets/public/images/flower.jpg";


export default function FlowerScene({ onNext }) {
    const [accept, setaccept] = useState(false);
  useEffect(() => {
    const acp = setTimeout(() => {
      setaccept(true);
    }, 3000);
   
    
    

    return () => clearTimeout(acp);
  }, []);

  return (
    <div className="flower-scene">
         <div className="wish-box">
        <h1>Happy Birthday 🎉</h1>
        <p>May God bless you abundantly with all the happiness your heart desires, and even more than you can imagine</p>        
      </div>
      {/* Floating petals */}
      <div className="petals">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="petal"></span>
        ))}
      </div>

      {/* Flowers */}
      <div className="flower-bouquet">
        <div className="flower">
            <img src={'/images/rose.webp'} alt="flower" className="rose"/>
        </div>
      
      </div>

      {/* Birthday message */}
     
      {accept && <div className="accept-it">
        <button className="accept-btn" onClick={()=>onNext()}> Accept it</button>
      </div>}
    </div>
  );
}
