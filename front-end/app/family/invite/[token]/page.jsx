import Image from "next/image";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { Button } from "@/src/ui/button";
import { Card } from "@/src/ui/card";

export const metadata = {
  title: "Family · Saqtau AI",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
const words = {
  ru: [
    "Приглашение в семью",
    "Откройте приглашение в Saqtau AI. Войдите в аккаунт и нажмите «Принять». Ваши замеры останутся закрытыми.",
    "Открыть Saqtau AI",
    "Установить через TestFlight",
    "После установки снова нажмите исходную ссылку.",
  ],
  kk: [
    "Отбасына шақыру",
    "Шақыруды Saqtau AI қолданбасында ашыңыз. Аккаунтыңызға кіріп, «Қабылдау» батырмасын басыңыз. Өлшеу нәтижелеріңіз құпия болып қалады.",
    "Saqtau AI қолданбасын ашу",
    "TestFlight арқылы орнату",
    "Орнатқаннан кейін бастапқы сілтемені қайта ашыңыз.",
  ],
  en: [
    "A family invitation",
    "Open this invitation in Saqtau AI, sign in and tap Accept. Your readings stay private.",
    "Open Saqtau AI",
    "Install with TestFlight",
    "After installing, tap the original link again.",
  ],
};
export default async function Invite({ params }) {
  const { token } = await params;
  if (!/^[a-zA-Z0-9_-]{16,160}$/.test(token)) notFound();
  const pref = (await headers()).get("accept-language") || "";
  const lang =
    pref
      .toLowerCase()
      .split(",")
      .map((v) => v.trim().split(/[-;]/)[0])
      .find((v) => Object.hasOwn(words, v)) || "ru";
  const [title, body, open, install, hint] = words[lang];
  return (
    <main
      className="grid min-h-dvh place-items-center bg-muted px-5 py-12"
      lang={lang}
    >
      <Card className="grid w-full max-w-lg gap-5 p-6 sm:p-10 [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_p]:leading-relaxed [&_p]:text-muted-foreground">
        <div className="mb-4 flex items-center gap-3 text-2xl font-semibold">
          <Image alt="" src="/logo.svg" width={45} height={45} /> Saqtau AI
        </div>
        <h1>{title}</h1>
        <p>{body}</p>
        <Button asChild>
          <a href={`saqtau://family/invite/${encodeURIComponent(token)}`}>
            {open}
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href="https://testflight.apple.com/join/K8VsqZzU" rel="noreferrer">
            {install}
          </a>
        </Button>
        <Button asChild variant="outline">
          <a
            href="https://play.google.com/store/apps/details?id=com.sd3108.SaqtauAI"
            rel="noreferrer"
          >
            Google Play · Android
          </a>
        </Button>
        <p className="text-sm">{hint}</p>
      </Card>
    </main>
  );
}
