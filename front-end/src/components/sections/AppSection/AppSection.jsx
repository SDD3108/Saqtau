"use client";
import Image from "next/image";
import {
  ArrowUpRight,
  Activity,
  Heart,
  ScanFace,
  Check,
  Plus,
  AudioLines,
} from "lucide-react";
import { Button } from "@/src/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/ui/tabs";
import { screens } from "@/src/utils/content";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
export default function AppSection({ c, setLightbox }) {
  const { setDemoOpen } = useSiteStore();
  return (
    <section className="product-section" id="app">
      <div className="wrap section">
        <div className="section-heading">
          <p className="eyebrow">{c.productTag}</p>
          <div className="heading-row">
            <h2>{c.productTitle}</h2>
            <p>{c.productIntro}</p>
          </div>
        </div>
        <Tabs defaultValue="0" className="product-tabs">
          <TabsList>
            {c.tabs.map((tab, i) => (
              <TabsTrigger value={String(i)} key={i}>
                {
                  [
                    <ScanFace key="s" />,
                    <Activity key="a" />,
                    <AudioLines key="w" />,
                    <Heart key="h" />,
                  ][i]
                }
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
          {c.features.map(([title, body, bullets], i) => (
            <TabsContent value={String(i)} key={i}>
              <div className="feature-content">
                <div className="feature-copy">
                  <span className="feature-number">
                    0{i + 1} / SAQTAU EXPERIENCE
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <ul>
                    {bullets.map((b) => (
                      <li key={b}>
                        <Check size={17} />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="outline-btn"
                    onClick={() => setDemoOpen(true)}
                  >
                    {c.demo}
                    <ArrowUpRight />
                  </Button>
                </div>
                <div className="feature-phones">
                  {i === 0 ? (
                    <Image
                      className="real-checkin-phone"
                      src="/showcase/iPhone-main.png"
                      alt={c.tabs[i]}
                      width={1354}
                      height={2760}
                    />
                  ) : (
                    <>
                      <div className="feature-aura" />
                      <Image
                        unoptimized
                        src={`/screens/${
                          ["welcome", "home", "assistant", "invite"][i]
                        }.webp`}
                        alt={c.tabs[i]}
                        width={620}
                        height={1265}
                        loading="lazy"
                        className="secondary-phone"
                      />
                      <Image
                        unoptimized
                        src={`/screens/${
                          ["scan", "history", "chat", "family"][i]
                        }.webp`}
                        alt={c.tabs[i]}
                        width={620}
                        height={1265}
                        loading="lazy"
                        className="primary-phone"
                      />
                    </>
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
        <div className="clinic-promo">
          <div>
            <p className="eyebrow">CLINIC</p>
            <h3>{c.clinicTitle}</h3>
            <p>{c.clinicBody}</p>
          </div>
          <div className="clinic-phone-trio">
            {[1, 2, 3].map((n) => (
              <Image
                key={n}
                src={`/showcase/phone${n}.svg`}
                alt={`${c.clinicTitle} · ${n}`}
                width={184}
                height={382}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
