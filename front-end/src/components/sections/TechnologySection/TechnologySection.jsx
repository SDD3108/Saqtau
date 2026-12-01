"use client";

import { useEffect, useRef } from "react";
import { Activity, ScanFace, ShieldCheck } from "lucide-react";
import Wave from "@/src/components/Wave/Wave";

export default function TechnologySection({ c }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const updatePlayback = () => {
      if (preference.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    updatePlayback();
    preference.addEventListener("change", updatePlayback);

    return () => {
      preference.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <section className="section wrap technology" id="technology">
      <div className="section-heading">
        <p className="eyebrow">{c.techTag}</p>
        <div className="heading-row">
          <h2>{c.techTitle}</h2>
          <p>{c.techIntro}</p>
        </div>
      </div>

      <div className="technology-grid">
        <div className="signal-panel">
          <div className="panel-top">
            <span>
              <ScanFace size={17} />
              REMOTE PHOTOPLETHYSMOGRAPHY
            </span>
            <span className="status-dot" />
          </div>

          <div className="relative isolate my-5 overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_16px_48px_rgba(0,0,0,0.25)]">
            <video
              ref={videoRef}
              className="relative z-10 block aspect-[4/3] w-full object-contain sm:aspect-video"
              muted
              loop
              playsInline
              // controls
              preload="metadata"
              aria-label="Remote photoplethysmography — SaqtauAI"
            >
              <source src="/video/scan.mp4" type="video/mp4" />
              <a href="/video/scan.mp4">MP4</a>
            </video>
          </div>

          <div className="wave-panel">
            <span>OPTICAL SIGNAL → PULSE WAVE</span>
            <Wave />
          </div>

          <div className="metric-list">
            {["HR", "HRV", "RR"].map((metric, index) => (
              <div key={metric}>
                <span>{metric}</span>
                <p>{c.metrics[index]}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="steps">
          {c.steps.map(([title, body], index) => (
            <div className="step" key={title}>
              <span className="step-no">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}

          <div className="research-note">
            <Activity size={22} />
            <div>
              <h4>{c.research}</h4>
              <p>{c.researchBody}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="wellness-note">
        <ShieldCheck size={17} />
        {c.wellness}
      </p>
    </section>
  );
}