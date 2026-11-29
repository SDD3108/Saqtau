"use client";
import Image from "next/image";
import SignalField from "../../SignalField/SignalField";
import { ArrowUpRight, ArrowRight, Activity, ShieldCheck } from "lucide-react";
import { Button } from "@/src/ui/button";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
export default function HeroSection({ c }) {
  const { setDemoOpen } = useSiteStore();
  return (
    <section className="hero wrap">
      <div className="hero-glow" />
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />
          {c.eyebrow}
        </p>
        <h1>
          {c.hero[0]}
          <br />
          <span>{c.hero[1]}</span>
        </h1>
        <p className="hero-description">{c.intro}</p>
        <div className="hero-buttons">
          <Button className="primary-btn" onClick={() => setDemoOpen(true)}>
            {c.demo}
            <ArrowUpRight />
          </Button>
          <a href="#app" className="text-link">
            {c.explore}
            <ArrowRight size={17} />
          </a>
        </div>
        <div className="audience-links">
          <a href="#app">
            SaqtauAI <small>Check-in · 20 sec</small>
          </a>
          <a href="#saqtau-dr">
            Saqtau Dr. <small>Clinic workspace</small>
          </a>
        </div>
        <p className="hero-micro">
          <ShieldCheck size={16} />
          {c.micro}
        </p>
      </div>
      <div className="new-hero-visual">
        <Image
          className="hero-console-asset rounded-xl"
          src="/showcase/dashboard.svg"
          alt="Saqtau Dr"
          width={519}
          height={346}
          priority
        />
        <Image
          className="hero-iphone-asset"
          src="/showcase/iPhone-main.png"
          alt="SaqtauAI"
          width={1354}
          height={2760}
          priority
        />
      </div>
      <div className="hero-baseline">
        <span>PREVENTIVE CARE, REIMAGINED.</span>
        <a href="#technology" aria-label={c.nav[0]}>
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </div>
    </section>
  );
}
