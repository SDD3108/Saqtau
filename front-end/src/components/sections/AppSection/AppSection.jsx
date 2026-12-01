"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Activity,
  Heart,
  ScanFace,
  Check,
  AudioLines,
} from "lucide-react";
import { Button } from "@/src/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/src/ui/tabs";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
import { useTranslation } from "react-i18next";

const tabIcons = [ScanFace, Activity, AudioLines, Heart];

const screenPairs = [
  ["welcome", "scan"],
  ["home", "history"],
  ["assistant", "chat"],
  ["invite", "family"],
];

function PhonePreview({ index, label }) {
  if (index === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Image
          src="/showcase/iPhone-main.png"
          alt={label}
          width={1354}
          height={2760}
          sizes="(max-width: 640px) 70vw, 280px"
          className="block h-full w-auto max-w-full object-contain"
        />
      </div>
    );
  }

  const pair = screenPairs[index] || screenPairs[0];

  return (
    <div className="grid h-full w-full grid-cols-2 items-center gap-3 sm:gap-5">
      {pair.map((screen, position) => (
        <div
          key={screen}
          className={
            position === 0
              ? "min-w-0 self-start pt-10"
              : "min-w-0 self-end pb-10"
          }
        >
          <div className="overflow-hidden rounded-[26px] border border-white/15 bg-black p-1.5 sm:rounded-[34px]">
            <Image
              src={`/screens/${screen}.webp`}
              alt={`${label} · ${position + 1}`}
              width={620}
              height={1265}
              sizes="(max-width: 640px) 42vw, 230px"
              className="block h-auto w-full rounded-[20px] sm:rounded-[28px]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AppSection({ c }) {
  const setDemoOpen = useSiteStore((state) => state.setDemoOpen);

  const { i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const imageLang = lang == "kk" || lang == "kz" ? "kz" : lang == "ru" ? "ru" : "en";

  return (
    <section
      id="app"
      aria-labelledby="app-section-title"
      className="relative isolate bg-[#090910] text-[#f4f2f7]"
    >
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1200px] py-12 md:w-[calc(100%-80px)] md:py-16">
        <div className="mb-8 md:mb-10">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-[#c5a3ff]">
            {c.productTag}
          </p>

          <div className="grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-12">
            <h2
              id="app-section-title"
              className="m-0 whitespace-pre-line text-[clamp(32px,3.7vw,52px)] leading-[1.12] font-medium tracking-[-0.035em]"
            >
              {c.productTitle}
            </h2>

            <p className="m-0 max-w-[390px] text-base leading-relaxed text-[#ada8ba] md:justify-self-end">
              {c.productIntro}
            </p>
          </div>
        </div>

        <Tabs defaultValue="0" className="min-w-0 gap-0">
          <div className="max-w-full overflow-x-auto pb-3">
            <TabsList
              aria-label={c.productTitle}
              className="h-auto! w-max justify-start gap-1 rounded-xl border border-white/10 bg-[#12111a] p-1"
            >
              {c.tabs.map((tab, index) => {
                const Icon = tabIcons[index] || ScanFace;

                return (
                  <TabsTrigger
                    key={index}
                    value={String(index)}
                    className="h-auto min-h-11 flex-none gap-2 rounded-lg px-4 py-2.5 text-sm text-[#ada8ba] transition-colors hover:text-white data-[state=active]:bg-[#2b233b] data-[state=active]:text-[#f4f2f7] data-[state=active]:shadow-none"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {tab}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {c.features.map(([title, body, bullets], index) => (
            <TabsContent
              key={index}
              value={String(index)}
              className="mt-0 min-w-0 bg-transparent"
            >
              <div className="grid items-center gap-8 py-8 md:min-h-[580px] md:grid-cols-2 md:gap-12">
                <div className="min-w-0 max-w-[500px]">
                  <p className="m-0 font-mono text-xs tracking-[0.12em] text-[#c5a3ff]">
                    {String(index + 1).padStart(2, "0")} / SAQTAU EXPERIENCE
                  </p>

                  <h3 className="mt-5 mb-5 text-[clamp(28px,3vw,38px)] leading-tight font-medium tracking-[-0.025em]">
                    {title}
                  </h3>

                  <p className="m-0 text-base leading-relaxed text-[#ada8ba]">
                    {body}
                  </p>

                  <ul className="my-6 flex list-none flex-col gap-4 p-0">
                    {bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-base leading-relaxed text-[#d1ccdb]"
                      >
                        <Check
                          className="mt-1 size-[18px] shrink-0 text-[#c5a3ff]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant="outline"
                    onClick={() => setDemoOpen(true)}
                    className="min-h-12 rounded-[10px] border-white/20 bg-transparent px-5 py-3 text-sm text-[#f4f2f7] hover:bg-white/5 hover:text-white"
                  >
                    {c.demo}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>

                <div className="relative isolate mx-auto h-[400px] w-full max-w-[430px] min-w-0 min-[400px]:h-[460px] md:h-[500px] md:max-w-[470px]">
                  <PhonePreview index={index} label={c.tabs[index] || title} />
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-8 grid items-center gap-8 rounded-2xl border border-white/10 bg-[#12111a] p-6 md:grid-cols-2 md:gap-10 md:p-8">
          <div className="min-w-0">
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-[#c5a3ff]">
              CLINIC
            </p>

            <h3 className="m-0 text-[clamp(25px,2.5vw,32px)] leading-snug font-medium tracking-[-0.025em]">
              {c.clinicTitle}
            </h3>

            <p className="mt-5 mb-0 text-base leading-relaxed text-[#ada8ba]">
              {c.clinicBody}
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-3 items-end gap-2 sm:gap-3">
            {[1, 2, 3].map((number) => (
              <Image
                key={number}
                src={`/screens/phone${number}_${imageLang}.svg`}
                alt={`${c.clinicTitle} · ${number}`}
                width={184}
                height={382}
                sizes="(max-width: 768px) 27vw, 160px"
                className="block h-auto w-full min-w-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
