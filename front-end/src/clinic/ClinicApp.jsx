"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Users,
  Settings,
  Building2,
  Stethoscope,
  ScrollText,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import {
  LocaleProvider,
  LanguagePicker,
  useLocale,
} from "@/src/common/locale/LocaleProvider";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarProvider,
} from "@/src/ui/sidebar";
import { Brand, Loading, ErrorBox } from "./components/UI";
import Auth from "./components/Auth";
import { call, isDemo } from "./api/client";
import Patients from "./pages/Patients";
import Patient from "./pages/Patient";
import SettingsPage from "./pages/Settings";
import Admin from "./pages/Admin";
function App({ segments = [], admin = false }) {
  const { t, locale } = useLocale();
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(null),
    [expired, setExpired] = useState(false);
  const activity = useRef(0),
    heartbeat = useRef(0);
  const section = segments[0] || (admin ? "clinics" : "patients");
  useEffect(() => {
    let active = true;
    call("session")
      .then((r) => {
        if (active) setUser(r.user);
      })
      .catch((e) => {
        if (active && e.status !== 401) setError(e);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    const expire = () => {
      setUser(null);
      setExpired(true);
    };
    window.addEventListener("clinic-session-expired", expire);
    return () => window.removeEventListener("clinic-session-expired", expire);
  }, []);
  useEffect(() => {
    if (!user) return;
    activity.current = Date.now();
    let locked = false;
    function touch() {
      const now = Date.now();
      if (now - activity.current > 1800000) {
        expire();
        return;
      }
      activity.current = now;
      if (now - heartbeat.current > 60000) {
        heartbeat.current = now;
        call("heartbeat").catch(() => {});
      }
    }
    function expire() {
      if (locked) return;
      locked = true;
      setUser(null);
      setExpired(true);
      call("logout").catch(() => {});
    }
    const timer = setInterval(() => {
      if (Date.now() - activity.current > 1800000) expire();
    }, 15000);
    ["pointerdown", "keydown", "scroll"].forEach((n) =>
      window.addEventListener(n, touch, { passive: true }),
    );
    return () => {
      clearInterval(timer);
      ["pointerdown", "keydown", "scroll"].forEach((n) =>
        window.removeEventListener(n, touch),
      );
    };
  }, [user]);
  async function logout() {
    try {
      await call("logout");
      setUser(null);
      setError(null);
    } catch (e) {
      setError(e);
    }
  }
  if (loading) return <Loading />;
  if (!user)
    return (
      <Auth
        admin={admin}
        expired={expired}
        onAuthenticated={(u) => {
          setUser(u);
          setExpired(false);
          setError(null);
        }}
      />
    );
  if ((admin && user.role !== "admin") || (!admin && user.role !== "doctor"))
    return (
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-16 md:py-24 [&_h2]:max-w-3xl [&_h2]:whitespace-pre-line [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-tight md:[&_h2]:text-5xl">
        <ErrorBox error={{ code: "forbidden" }} />
        <Link
          href={user.role === "admin" ? "/admin" : "/doctor"}
          className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {t("continue")}
        </Link>
        <button
          className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          onClick={logout}
        >
          {t("logout")}
        </button>
      </div>
    );
  const links = admin
    ? [
        ["clinics", Building2],
        ["doctors", Stethoscope],
        ["audit", ScrollText],
        ["settings", Settings],
      ]
    : [
        ["patients", Users],
        ["settings", Settings],
      ];
  const base = admin ? "/admin" : "/doctor";
  return (
    <SidebarProvider>
      <Sidebar>
        <Brand doctor href={base} />
        <p className="hidden px-3 py-5 text-xs font-semibold tracking-widest text-muted-foreground md:block">
          {admin ? "SAQTAU TEAM" : "CLINIC WORKSPACE"}
        </p>
        <SidebarContent>
          <nav aria-label={t("overview")}>
            {links.map(([id, Icon]) => (
              <Link
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary aria-[current=page]:bg-secondary aria-[current=page]:font-semibold aria-[current=page]:text-primary md:flex-row md:justify-start md:gap-3 md:px-4"
                key={id}
                href={`${base}/${id}`}
                aria-current={section === id ? "page" : undefined}
              >
                <Icon size={19} />
                <span>{t(id)}</span>
              </Link>
            ))}
          </nav>
        </SidebarContent>
        <SidebarFooter>
          <Link href={`/support?lang=${locale}`}>{t("help")}</Link>
          <Link href={`/privacy?lang=${locale}`}>{t("privacy")}</Link>
          <div className="flex items-center gap-3 border-t pt-5 [&>div]:grid [&>div]:min-w-0 [&_strong]:truncate [&_strong]:text-sm [&_small]:text-sm">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-sm font-medium text-primary">
              {user.name?.slice(0, 1)}
            </span>
            <div>
              <strong>{user.name}</strong>
              <small>{t(admin ? "admin" : "doctor")}</small>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex min-h-20 flex-wrap items-center justify-between gap-3 border-b bg-background p-4 sm:px-8 [&>div]:flex [&>div]:items-center [&>div]:gap-3 [&_p]:text-sm [&_p]:text-muted-foreground [&_strong]:text-sm [&_strong]:font-medium">
          <div>
            <ShieldCheck size={18} color="#789166" />
            <div>
              <strong>{user.clinicName || "SaqtauAI"}</strong>
              <p>{user.timezone}</p>
            </div>
          </div>
          <div>
            <LanguagePicker />
            <button
              className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary aria-[current=page]:bg-secondary aria-[current=page]:font-semibold aria-[current=page]:text-primary md:flex-row md:justify-start md:gap-3 md:px-4"
              onClick={logout}
              aria-label={t("logout")}
              title={t("logout")}
            >
              <LogOut size={17} />
            </button>
          </div>
        </header>
        {isDemo() && (
          <div className="border-b border-primary/15 bg-secondary px-5 py-3 text-center text-sm text-primary">
            {t("demoMode")}
          </div>
        )}
        <main className="mx-auto max-w-[1600px] p-4 pb-28 sm:p-8 md:pb-12">
          {error && <ErrorBox error={error} />}{" "}
          {user.readOnly && (
            <div className="my-4 flex items-start gap-3 rounded-xl border border-primary/15 bg-secondary/60 p-4 text-sm leading-relaxed text-primary [&_svg]:mt-0.5 [&_svg]:shrink-0">
              {t("readonly")}
            </div>
          )}
          {section === "settings" ? (
            <SettingsPage />
          ) : admin ? (
            <Admin key={section} section={section} />
          ) : section === "patients" && segments[1] ? (
            <Patient key={segments[1]} id={segments[1]} user={user} />
          ) : (
            <Patients user={user} />
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
export default function ClinicApp(props) {
  return (
    <LocaleProvider>
      <App {...props} />
    </LocaleProvider>
  );
}
