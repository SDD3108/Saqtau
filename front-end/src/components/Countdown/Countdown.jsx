"use client";
import { Smartphone } from "lucide-react";
import { Button } from "@/src/ui/button";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
import useCountdown, { launchAt } from "@/src/hooks/useCountdown";
export default function Countdown({ c }) {
  const now = useCountdown();
  const diff = now ? Math.max(0, Math.floor(launchAt / 1000) - now) : null;
  const values =
    diff === null
      ? ["—", "—", "—", "—"]
      : [
          Math.floor(diff / 86400),
          Math.floor(diff / 3600) % 24,
          Math.floor(diff / 60) % 60,
          diff % 60,
        ].map((v) => String(v).padStart(2, "0"));
  return (
    <section
      className="mx-auto my-12 max-w-6xl rounded-3xl border bg-card p-6 sm:p-10"
      aria-label={c.launch}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          <span className="hidden" />
          {c.launch}
        </p>
        <p>{c.launchDate}</p>
      </div>
      {diff === 0 ? (
        <div className="py-10 [&_h2]:mb-3 [&_h2]:text-3xl">
          <h2>{c.released}</h2>
          <p>{c.releasedSub}</p>
        </div>
      ) : (
        <div className="my-10 grid grid-cols-4 gap-3">
          {values.map((n, i) => (
            <div className="grid gap-3 text-center" key={i}>
              <span
                className="text-3xl font-medium tracking-tight tabular-nums sm:text-6xl"
                aria-label={n}
              >
                {Array.from(n).map((digit, index) => (
                  <span
                    className="inline-block"
                    aria-hidden="true"
                    key={`${index}-${digit}`}
                  >
                    {digit}
                  </span>
                ))}
              </span>
              <span className="text-sm text-muted-foreground">
                {c.units[i]}
              </span>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 [&>span]:flex [&>span]:items-center [&>span]:gap-2">
        <span>
          <Smartphone size={16} /> iOS & Android
        </span>
        <Button onClick={() => useSiteStore.getState().setDemoOpen(true)}>
          {c.launchCta}
        </Button>
      </div>
    </section>
  );
}
