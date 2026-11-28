"use client";
import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { Button } from "@/src/ui/button";
import { messages } from "./messages";
const Context = createContext(null),
  listeners = new Set(),
  supported = ["ru", "en", "kk"];
let current = "ru",
  initialized = false;
function notify() {
  listeners.forEach((fn) => fn());
}
function subscribe(fn) {
  listeners.add(fn);
  if (!initialized) {
    initialized = true;
    let value = new URLSearchParams(location.search).get("lang");
    try {
      value = value || localStorage.getItem("saqtau-language");
    } catch {}
    if (supported.includes(value)) current = value;
  }
  function storage(e) {
    if (e.key === "saqtau-language" && supported.includes(e.newValue)) {
      current = e.newValue;
      notify();
    }
  }
  window.addEventListener("storage", storage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", storage);
  };
}
function change(value) {
  if (!supported.includes(value)) return;
  current = value;
  try {
    localStorage.setItem("saqtau-language", value);
  } catch {}
  notify();
}
export function LocaleProvider({ children }) {
  const locale = useSyncExternalStore(
    subscribe,
    () => current,
    () => "ru",
  );
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const index = supported.indexOf(locale);
  const t = (key) => messages[key]?.[index] ?? messages[key]?.[0] ?? key;
  const fmt = (value, options = {}) => {
    if (!value) return "—";
    const date = new Date(
      /^\d{4}-\d{2}-\d{2}$/.test(value) ? value + "T12:00:00Z" : value,
    );
    if (Number.isNaN(date.getTime())) return "—";
    try {
      return new Intl.DateTimeFormat(
        locale === "kk" ? "kk-KZ" : locale === "ru" ? "ru-KZ" : "en-GB",
        { day: "numeric", month: "short", ...options },
      ).format(date);
    } catch {
      return "—";
    }
  };
  return (
    <Context.Provider value={{ locale, setLocale: change, t, fmt }}>
      <div lang={locale}>{children}</div>
    </Context.Provider>
  );
}
export function useLocale() {
  return useContext(Context);
}
export function LanguagePicker() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div
      className="flex shrink-0 items-center gap-0.5 rounded-lg bg-muted p-1"
      role="group"
      aria-label={t("language")}
    >
      {[
        ["ru", "RU"],
        ["en", "EN"],
        ["kk", "ҚАЗ"],
      ].map(([id, label]) => (
        <Button
          variant="ghost"
          className="min-h-9 px-2.5 text-sm aria-pressed:bg-card aria-pressed:text-primary aria-pressed:shadow-sm"
          key={id}
          type="button"
          aria-pressed={locale === id}
          onClick={() => setLocale(id)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
