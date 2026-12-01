"use client";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/src/ui/button";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
import { useTranslation } from "react-i18next";

export default function HeroSection({ c }) {
  const { setDemoOpen } = useSiteStore();
  const { i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];

  const imageLang = lang == "kk" || lang == "kz" ? "kz" : lang == "ru" ? "ru" : "en";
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
          <a href="#saqtau-dr" className="text-link">
            {c.forClinics}
            <ArrowRight size={17} />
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
          src={`/screens/dashboard_${imageLang}.svg`}
          alt="Saqtau Dr"
          width={1003}
          height={704}
          sizes="(max-width: 760px) 90vw, 45vw"
          priority
        />
        <Image
          className="hero-iphone-asset"
          src="/showcase/iPhone-main.png"
          alt="SaqtauAI"
          width={1354}
          height={2760}
          sizes="(max-width: 760px) 45vw, 23vw"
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
