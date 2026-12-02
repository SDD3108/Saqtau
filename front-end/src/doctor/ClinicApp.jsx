"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Users,
  CircleAlert,
  MessageSquare,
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
} from "@/src/doctor/locale/LocaleProvider";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarProvider,
} from "@/src/doctor/ui/sidebar";
import { Brand, Loading, ErrorBox } from "./components/UI";
import Auth from "./components/Auth";
import { call, isDemo } from "./api/client";
import Patients from "./pages/Patients";
import Patient from "./pages/Patient";
import SettingsPage from "./pages/Settings";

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
      <Auth initialError={error}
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
      <div className="wrap section">
        <ErrorBox error={{ code: "forbidden" }} />
        <Link
          href={user.role === "admin" ? "/admin" : "/doctor"}
          className="text-link"
        >
          {t("continue")}
        </Link>
        <button className="text-link" onClick={logout}>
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
        ["attention", CircleAlert],
        ["unread", MessageSquare],
        ["settings", Settings],
      ];
  const base = admin ? "/admin" : "/doctor";
  return (
    <SidebarProvider>
      <Sidebar>
        <Brand doctor href={base} />
        <p className="sidebar-caption">
          {admin ? "SAQTAU TEAM" : "CLINIC WORKSPACE"}
        </p>
        <SidebarContent>
          <nav aria-label={t("overview")}>
            {links.map(([id, Icon]) => (
              <Link
                className="sidebar-link"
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
          <Link href={`https://saqtauai.com/support?lang=${locale}`}>{t("help")}</Link>
          <Link href={`https://saqtauai.com/privacy?lang=${locale}`}>{t("privacy")}</Link>
          <div className="profile-chip">
            <span className="avatar">{user.name?.slice(0, 1)}</span>
            <div>
              <strong>{user.name}</strong>
              <small>{t(admin ? "admin" : "doctor")}</small>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="workspace-top">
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
              className="sidebar-link"
              onClick={logout}
              aria-label={t("logout")}
              title={t("logout")}
            >
              <LogOut size={17} />
            </button>
          </div>
        </header>
        {isDemo() && <div className="demo-banner">{t("demoMode")}</div>}
        <main className="workspace-body">
          {error && <ErrorBox error={error} />}{" "}
          {user.readOnly && <div className="notice">{t("readonly")}</div>}
          {section === "settings" ? (
            <SettingsPage />
          ) : section === "patients" && segments[1] ? (
            <Patient key={segments[1]} id={segments[1]} user={user} />
          ) : (
            <Patients key={section} user={user} preset={["attention","unread"].includes(section)?section:"all"} />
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
