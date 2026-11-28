"use client";
import { Globe2 } from "lucide-react";
import { pilots } from "@/src/utils/content";
export default function ProgressSection({ c }) {
  return (
    <section
      className="py-16 md:py-24 [&_h2]:max-w-3xl [&_h2]:whitespace-pre-line [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 "
      id="progress"
    >
      <div className="mb-9 md:mb-12">
        <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          {c.tractionTag}
        </p>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-12 [&>p]:max-w-md [&>p]:text-base [&>p]:leading-relaxed [&>p]:text-muted-foreground">
          <h2>{c.tractionTitle}</h2>
          <p>{c.tractionIntro}</p>
        </div>
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-3 [&_h3]:text-xl [&_h3]:font-medium [&_span]:ml-auto [&_span]:text-xs [&_span]:text-muted-foreground">
        <Globe2 size={25} />
        <h3>{c.pilots}</h3>
        <span>GLOBAL CLINICAL PILOTS · 2026</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&_article]:rounded-2xl [&_article]:border [&_article]:bg-card [&_article]:p-6 [&_h3]:mb-3 [&_h3]:text-2xl [&_h3]:font-medium [&_p]:text-sm [&_p]:text-muted-foreground">
        {pilots.map(([city, org, coordinates], i) => (
          <article key={city}>
            <div className="mb-6 flex items-center justify-between gap-3 text-xs text-muted-foreground">
              <span>{c.country[i]}</span>
            </div>
            <h3>
              {city}
              <span className="hidden" />
            </h3>
            <p>{org}</p>
            <span className="mt-4 block text-xs text-muted-foreground">
              {coordinates}
            </span>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
        {c.pilotNote}
      </p>
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="">
          <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            BACKED BY BELIEF
          </p>
          <h2>{c.funding}</h2>
        </div>
        <div className="">
          <div className="mb-6 flex flex-wrap justify-between gap-6 border-b pb-6 [&_strong]:text-4xl [&_strong]:font-medium [&_strong]:tracking-tight [&_p]:mb-2 [&_p]:text-sm [&_p]:text-muted-foreground [&_small]:block [&_small]:text-sm [&_small]:text-muted-foreground">
            <div>
              <p>
                <span className="" />
                {c.grants}
              </p>
              <strong>$25,000</strong>
            </div>
            <div className="grid content-center gap-1 text-sm font-medium">
              <span>MEDPRIX</span>
              <span>HealthBay</span>
              <span>+MediSense</span>
            </div>
          </div>
          <div className="mb-6 flex flex-wrap justify-between gap-6 border-b pb-6 [&_strong]:text-4xl [&_strong]:font-medium [&_strong]:tracking-tight [&_p]:mb-2 [&_p]:text-sm [&_p]:text-muted-foreground [&_small]:block [&_small]:text-sm [&_small]:text-muted-foreground ">
            <div>
              <p>
                <span className="" />
                {c.progress}
              </p>
              <strong>$125,000</strong>
              <small>{c.progressNote}</small>
            </div>
            <div className="grid content-center gap-1 text-sm font-medium">
              <span>WOMENA</span>
              <span>
                spade <small>ventures</small>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t pt-8 [&>p]:mb-6 [&>p]:text-sm [&>p]:text-muted-foreground [&>div]:flex [&>div]:flex-wrap [&>div]:justify-between [&>div]:gap-6 [&>div]:text-sm [&>div]:text-primary">
        <p>{c.partners}</p>
        <div>
          <span>
            ASTANA IT
            <br />
            <b>UNIVERSITY</b>
          </span>
          <span>
            SEJONG
            <br />
            <b>HEART HOSPITAL</b>
          </span>
          <span className="font-serif">
            MedHub <small>HAQ</small>
          </span>
          <span>
            HAYAT
            <br />
            <b>MEDICAL</b>
          </span>
          <span className="font-serif">GT-MED</span>
          <span>
            TORONTO
            <br />
            <b>HEART CENTRE</b>
          </span>
        </div>
      </div>
    </section>
  );
}
