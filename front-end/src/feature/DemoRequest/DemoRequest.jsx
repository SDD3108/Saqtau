"use client";
import { useState, useRef } from "react";
import { Smartphone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/src/ui/dialog";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
const copy = {
  ru: {
    title: "Скачать приложение",
    description: "Выберите платформу",
    ios: "Скачать в App Store",
    android: "Присоединиться к закрытому тестированию",
    titleBeta: "Android · Закрытое тестирование",
    hint: "Укажите почту Google-аккаунта, с которым вы входите в Google Play. В течение часа отправим на неё приглашение на бета-тестирование.",
    consent:
      "Согласен на передачу email команде SaqtauAI через Telegram для приглашения в тестирование.",
    privacy: "Политика конфиденциальности",
    send: "Получить приглашение",
    sending: "Отправляем…",
    success: "Заявка принята",
    done: "Приглашение отправим на указанную почту в течение часа. Проверьте также папку «Спам».",
    error: "Не удалось отправить заявку. Попробуйте ещё раз.",
    limit: "Слишком много запросов. Попробуйте позже.",
    back: "Назад",
    close: "Готово",
  },
  en: {
    title: "Download the app",
    description: "Choose your platform",
    ios: "Download on the App Store",
    android: "Join closed testing",
    titleBeta: "Android · Closed testing",
    hint: "Enter the email of the Google account you use for Google Play. We will email you a beta testing invitation within an hour.",
    consent:
      "I agree to share my email with the SaqtauAI team through Telegram for a testing invitation.",
    privacy: "Privacy policy",
    send: "Request invitation",
    sending: "Sending…",
    success: "Request received",
    done: "We will email your invitation within an hour. Please also check your spam folder.",
    error: "Could not submit your request. Please try again.",
    limit: "Too many requests. Please try again later.",
    back: "Back",
    close: "Done",
  },
  kk: {
    title: "Қолданбаны жүктеу",
    description: "Платформаңызды таңдаңыз",
    ios: "App Store дүкенінен жүктеу",
    android: "Жабық тестілеуге қосылу",
    titleBeta: "Android · Жабық тестілеу",
    hint: "Google Play қызметіне кіретін Google аккаунтыңыздың электрондық поштасын енгізіңіз. Бір сағат ішінде бета-тестілеуге шақыру жібереміз.",
    consent:
      "Тестілеуге шақыру алу үшін email мекенжайымды Telegram арқылы SaqtauAI командасына беруге келісемін.",
    privacy: "Құпиялылық саясаты",
    send: "Шақыру алу",
    sending: "Жіберілуде…",
    success: "Өтінім қабылданды",
    done: "Шақыруды көрсетілген поштаға бір сағат ішінде жібереміз. «Спам» қалтасын да тексеріңіз.",
    error: "Өтінімді жіберу мүмкін болмады. Қайталап көріңіз.",
    limit: "Сұраулар тым көп. Кейінірек қайталап көріңіз.",
    back: "Артқа",
    close: "Дайын",
  },
};
const card =
  "flex w-full items-center gap-4 rounded-2xl border border-[#393342] bg-[#191620] p-5 text-left text-[#f4f0fa] hover:bg-[#292135] focus-visible:outline-2 focus-visible:outline-[#c5a0ff]";
export default function DemoForm({ locale = "ru" }) {
  const open = useSiteStore((s) => s.demoOpen),
    setOpen = useSiteStore((s) => s.setDemoOpen);
  const lang = locale.split("-")[0],
    language = copy[lang] ? lang : "ru",
    t = copy[language];
  const [step, setStep] = useState("platform"),
    [email, setEmail] = useState(""),
    [consent, setConsent] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const lock = useRef(false);
  function close(value) {
    if (lock.current) return;
    setOpen(value);
    if (!value) {
      setStep("platform");
      setEmail("");
      setConsent(false);
      setError("");
    }
  }
  async function submit(e) {
    e.preventDefault();
    if (lock.current || !consent) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      const session = await fetch("/api/android-beta", {
        cache: "no-store",
        signal: AbortSignal.timeout(20000),
      });
      if (!session.ok) throw Error(session.status === 429 ? "limit" : "error");
      const { token } = await session.json();
      if (!token) throw Error("error");
      const res = await fetch("/api/android-beta", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email: email.trim(),
          consent,
          locale: language,
          website: "",
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await res.json();
      if (!res.ok || result.ok !== true)
        throw Error(res.status === 429 ? "limit" : "error");
      setStep("success");
    } catch (err) {
      setError(t[err.message] || t.error);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="demo-dialog">
        <DialogTitle>
          {step === "platform"
            ? t.title
            : step === "success"
              ? t.success
              : t.titleBeta}
        </DialogTitle>
        <DialogDescription>
          {step === "platform"
            ? t.description
            : step === "success"
              ? t.done
              : t.hint}
        </DialogDescription>
        {step === "platform" ? (
          <div className="mt-5 grid gap-3">
            <a
              className={card}
              href="https://apps.apple.com/kz/app/saqtau-ai/id6818860451?l=ru"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Smartphone aria-hidden="true" />
              <span>
                <strong className="block text-xl">iOS</strong>
                {t.ios}
              </span>
            </a>
            <button
              type="button"
              className={card}
              onClick={() => setStep("email")}
            >
              <Smartphone aria-hidden="true" />
              <span>
                <strong className="block text-xl">Android</strong>
                {t.android}
              </span>
            </button>
          </div>
        ) : step === "success" ? (
          <button className={card} onClick={() => close(false)}>
            {t.close}
          </button>
        ) : (
          <form onSubmit={submit} className="mt-4 grid gap-4">
            <label className="grid gap-2">
              Email
              <input
                autoFocus
                type="email"
                autoComplete="email"
                inputMode="email"
                maxLength={254}
                required
                value={email}
                disabled={busy}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#393342] bg-[#191620] p-3 text-white"
                placeholder="name@gmail.com"
              />
            </label>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                required
                checked={consent}
                disabled={busy}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1"
              />
              {t.consent}
            </label>
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline"
            >
              {t.privacy}
            </a>
            {error && (
              <p role="alert" className="text-red-400">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy || !consent}
              className="rounded-xl bg-[#c5a0ff] p-3 font-semibold text-[#17112a] disabled:opacity-50"
            >
              {busy ? t.sending : t.send}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setStep("platform");
                setError("");
              }}
            >
              {t.back}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
