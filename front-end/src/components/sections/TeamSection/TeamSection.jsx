"use client";
import Image from "next/image";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/src/ui/button";
import { advisors } from "@/src/utils/content";
export default function TeamSection({ c }) {
  const [allAdvisors, setAllAdvisors] = useState(false);
  return (
    <section
      className="py-16 md:py-24 [&_h2]:max-w-3xl [&_h2]:whitespace-pre-line [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 "
      id="team"
    >
      <div className="mb-9 md:mb-12">
        <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          {c.teamTag}
        </p>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-12 [&>p]:max-w-md [&>p]:text-base [&>p]:leading-relaxed [&>p]:text-muted-foreground">
          <h2>{c.teamTitle}</h2>
          <p>{c.teamIntro}</p>
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-2 [&_article]:flex [&_article]:items-start [&_article]:gap-5 [&_img]:h-44 [&_img]:w-28 [&_img]:shrink-0 [&_img]:rounded-xl [&_img]:object-cover [&_img]:grayscale sm:[&_img]:h-52 sm:[&_img]:w-36 [&_span]:text-sm [&_span]:text-muted-foreground [&_h3]:my-2 [&_h3]:text-xl [&_h3]:font-medium [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-muted-foreground">
        {[
          ["yerkin", "Yerkin Sayanur", c.founder, c.founderBio],
          ["nikolai", "Tcoi Nikolai", c.cofounder, c.cofounderBio],
        ].map(([photo, name, role, bio]) => (
          <article key={name}>
            <Image
              unoptimized
              src={`/${photo}.png`}
              alt={name}
              width={350}
              height={350}
              loading="lazy"
            />
            <div>
              <span>{role}</span>
              <h3>{name}</h3>
              <p>{bio}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mb-5 mt-12 flex flex-wrap items-center justify-between gap-4 [&_h3]:text-xl [&_h3]:font-medium">
        <h3>{c.advisors}</h3>
        <Button variant="ghost" onClick={() => setAllAdvisors(!allAdvisors)}>
          {allAdvisors ? c.lessAdvisors : c.allAdvisors}
          <Plus className={allAdvisors ? "rotate-45" : ""} />
        </Button>
      </div>
      <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3 [&_article]:border-t [&_article]:py-5 [&_span]:text-sm [&_span]:text-muted-foreground [&_h4]:my-1 [&_h4]:font-medium [&_p]:text-sm [&_p]:text-muted-foreground">
        {advisors.slice(0, allAdvisors ? 12 : 6).map(([name, org, role]) => (
          <article key={name}>
            <span>{role}</span>
            <h4>{name}</h4>
            <p>{org}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
        {c.advisorNote}
      </p>
    </section>
  );
}
