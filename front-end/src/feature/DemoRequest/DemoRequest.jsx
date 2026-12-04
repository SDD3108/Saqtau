"use client";

import { ArrowUpRight, Smartphone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/src/ui/dialog";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";

const translations = {
  ru: {
    title: "Скачать приложение",
    description:
      "iOS — приложение в App Store. Android — участие в тестировании через Google Play.",
    ios: "Скачать в App Store",
    android: "Открыть в Google Play",
  },
  en: {
    title: "Download the app",
    description: "iOS — available on the App Store. Android — join testing through Google Play.",
    ios: "Download on the App Store",
    android: "Open in Google Play",
  },
  kk: {
    title: "Қолданбаны жүктеу",
    description: "iOS — қолданба App Store дүкенінде. Android — Google Play арқылы тестілеуге қосылыңыз.",
    ios: "App Store дүкенінен жүктеу",
    android: "Google Play арқылы ашу",
  },
};

const platforms = [
  {
    id: "ios",
    name: "iOS",
    href: "https://apps.apple.com/kz/app/saqtau-ai/id6818860451?l=ru",
  },
  {
    id: "android",
    name: "Android",
    href: "https://play.google.com/store/apps/details?id=com.sd3108.SaqtauAI",
  },
];

export default function DemoForm({ locale = "ru" }) {
  const demoOpen = useSiteStore((state) => state.demoOpen);
  const setDemoOpen = useSiteStore((state) => state.setDemoOpen);

  const language = locale.split("-")[0];
  const t = translations[language] || translations.ru;

  return (
    <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
      <DialogContent className="demo-dialog">
        <DialogTitle>{t.title}</DialogTitle>

        <DialogDescription>{t.description}</DialogDescription>

        <div className="mt-5 grid gap-3">
          {platforms.map((platform) => (
            <a
              key={platform.id}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-4 rounded-2xl
                border border-[#393342] bg-[#191620] p-5
                text-[#f4f0fa] no-underline
                transition-colors duration-200
                hover:border-[#c5a0ff] hover:bg-[#292135]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#c5a0ff]
                motion-reduce:transition-none
              "
            >
              <Smartphone
                size={28}
                className="shrink-0 text-[#c5a0ff]"
                aria-hidden="true"
              />

              <span className="min-w-0 flex-1">
                <strong className="block text-xl font-semibold">
                  {platform.name}
                </strong>

                <span className="mt-1 block text-sm text-[#beb5cc]">
                  {t[platform.id]}
                </span>
              </span>

              <ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

