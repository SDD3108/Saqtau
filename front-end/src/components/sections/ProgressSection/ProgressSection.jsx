"use client";
import Image from "next/image";
import { Globe2 } from "lucide-react";
import { pilots } from "@/src/utils/content";
import PartnersMarquee from "@/src/components/PartnersMarquee/PartnersMarquee";

export default function ProgressSection({ c }) {
  const partners = [
    {
      name: "Incheon Medical Center",
      src: "/partners/Incheon_Medical_Center_white.png",
    },
    {
      name: "Inuulitsivik Health Centre",
      src: "/partners/Inuulitsivik_Health_Centre_white.png",
    },
    {
      name: "Jiahui International Hospital",
      src: "/partners/Jiahui_International_Hospital_white.png",
    },
    {
      name: "Kangwon National University Hospital",
      src: "/partners/Kangwon_National_University_Hospital_white.png",
    },
    {
      name: "Qinghai Cardiovascular Hospital",
      src: "/partners/Qinghai_Cardiovascular_Hospital_white.png",
    },
    {
      name: "Seogwipo Medical Center",
      src: "/partners/Seogwipo_Medical_Center_white.png",
    },
    {
      name: "SinoUnited Health",
      src: "/partners/SinoUnited_Health_white.png",
    },
    {
      name: "Sioux Lookout Meno Ya Win Health Centre",
      src: "/partners/Sioux_Lookout_Meno_Ya_Win_Health_Centre_white.png",
    },
    {
      name: "Weeneebayko Area Health Authority",
      src: "/partners/Weeneebayko_Area_Health_Authority_white.png",
    },
  ];
  return (
    <section className="section wrap progress-section" id="progress">
      <div className="section-heading">
        <p className="eyebrow">{c.tractionTag}</p>
        <div className="heading-row">
          <h2>{c.tractionTitle}</h2>
          <p>{c.tractionIntro}</p>
        </div>
      </div>
      <div className="global-heading">
        <Globe2 size={25} />
        <h3>{c.pilots}</h3>
        <span>GLOBAL CLINICAL PILOTS · 2026</span>
      </div>
      <div className="pilots-grid">
        {pilots.map(([city, org, coordinates], i) => (
          <article key={city}>
            <div className="pilot-top">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span>{c.country[i]}</span>
              {/* <Image
                className="clinic-logo"
                src={`/showcase/${
                  [
                    "AMU.webp",
                    "TCC.png",
                    "se.jpg",
                    "hmc.png",
                    "china.png",
                    "sh.png",
                  ][i]
                }`}
                alt={org}
                width={100}
                height={32}
              /> */}
            </div>
            <h3>
              {city}
              <span className="map-dot" />
            </h3>
            <p>{org}</p>
            <span className="coordinates">{coordinates}</span>
          </article>
        ))}
      </div>
      <p className="source-note">{c.pilotNote}</p>
      {/* <div className="award-panel">
        <p className="eyebrow">{c.award}</p>
        <strong>$18,000</strong>
        <p>{c.places}</p>
      </div> */}
      <div className="funding">
        <div className="funding-intro">
          <p className="eyebrow">BACKED BY BELIEF</p>
          <h2>{c.funding}</h2>
        </div>
        <div className="funding-data">
          <div className="funding-row">
            <div>
              <p className="funding-text">
                <span className="status-dot" />
                {c.grants}
              </p>
              <strong>$25,000</strong>
            </div>
            <div className="funding-logos">
              <span>MEDPRIX</span>
              <span>HealthBay</span>
              <span>+MediSense</span>
            </div>
          </div>
          <div className="funding-row pending-funding">
            <div>
              <p>
                <span className="pending-dot" />
                {c.progress}
              </p>
              <strong>$125,000</strong>
              <small>{c.progressNote}</small>
            </div>
            <div className="funding-logos">
              <span>WOMENA</span>
              <span>
                spade <small>ventures</small>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="partners">
        <p>{c.partners}</p>
        <PartnersMarquee>
          {partners.map((partner) => (
            <span className="partner-item" key={partner.src}>
              <Image src={partner.src} alt="" width={40} height={40} />
              <span>{partner.name}</span>
            </span>
          ))}
        </PartnersMarquee>
      </div>
    </section>
  );
}
