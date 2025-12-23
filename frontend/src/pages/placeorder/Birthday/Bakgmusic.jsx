import { useEffect, useRef } from "react";

export default function BackgroundMusic({ play }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (play && audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.loop = true;
      audioRef.current.play().catch(() => {});
    }
  }, [play]);

  return (
    <audio ref={audioRef} src="/music/bdm.mp3" id="bg-music" />
  );
}
