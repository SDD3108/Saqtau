"use client";
import { useEffect, useRef, useState } from "react";
export default function VideoIntro() {
  const [visible, setVisible] = useState(true);
  const video = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }
    const timeout = setTimeout(() => setVisible(false), 15000);
    video.current?.play()?.catch(() => setVisible(false));
    return () => clearTimeout(timeout);
  }, []);
  if (!visible) return null;
  return (
    <div className="video-intro">
      <video
        ref={video}
        src="/video/intro.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => setVisible(false)}
        onError={() => setVisible(false)}
        aria-hidden="true"
      />
      {/* <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Skip intro"
      >
        ✕
      </button> */}
    </div>
  );
}
