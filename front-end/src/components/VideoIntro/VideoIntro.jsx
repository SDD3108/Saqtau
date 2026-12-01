"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
const key = "saqtau-intro-seen-v2";
export default function VideoIntro() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const { i18n } = useTranslation();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      // if (sessionStorage.getItem(key)) return;
    } catch {}
    const frame = requestAnimationFrame(() => {
      try {
        sessionStorage.setItem(key, "1");
      } catch {}
      setVisible(true);
    });
    const timeout = setTimeout(() => setVisible(false), 5000);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, []);
  useEffect(() => {
    if (visible) ref.current?.play()?.catch(() => setVisible(false));
  }, [visible]);
  if (!visible) return null;
  const label =
    { ru: "Пропустить", en: "Skip", kk: "Өткізу" }[i18n.language] || "Skip";
  return (
    <div className="video-intro">
      <video
        ref={ref}
        src="/video/intro.mp4"
        muted
        playsInline
        autoPlay
        onEnded={() => setVisible(false)}
        onError={() => setVisible(false)}
        aria-hidden="true"
      />
      {/* <button type="button" onClick={() => setVisible(false)}>
        {label} →
      </button> */}
    </div>
  );
}
