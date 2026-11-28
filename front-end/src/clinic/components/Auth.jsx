"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { useLocale, LanguagePicker } from "@/src/common/locale/LocaleProvider";
import { Brand, Btn, Field, ErrorBox, Notice } from "./UI";
import { call, DEMO_ENABLED, enableDemo } from "../api/client";
export default function Auth({ admin = false, onAuthenticated, expired }) {
  const { t, locale } = useLocale();
  const [stage, setStage] = useState("login"),
    [challenge, setChallenge] = useState(null),
    [backup, setBackup] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(null),
    [setup, setSetup] = useState(null),
    [codes, setCodes] = useState(null),
    [user, setUser] = useState(null),
    [invitation, setInvitation] = useState(null);
  useEffect(() => {
    const token = new URLSearchParams(location.search).get("token");
    if (!token) return;
    let active = true;
    call("invitation", { query: { token } })
      .then((r) => {
        if (active) {
          setInvitation(r);
          setStage("activate");
        }
      })
      .catch((e) => {
        if (active) setError(e);
      });
    return () => {
      active = false;
    };
  }, []);
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const f = new FormData(e.currentTarget);
    try {
      if (stage === "login") {
        const r = await call("login", {
          data: {
            email: f.get("email"),
            password: f.get("password"),
            role: admin ? "admin" : "doctor",
          },
        });
        if (r.user) onAuthenticated(r.user);
        else {
          setChallenge(r.challengeId);
          setStage("otp");
        }
      } else if (stage === "otp") {
        const r = await call("verify", {
          data: {
            challengeId: challenge,
            ...(backup
              ? { recoveryCode: f.get("code") }
              : { code: f.get("code") }),
            trustDevice: f.get("trust") === "on",
          },
        });
        onAuthenticated(r.user);
      } else if (stage === "activate") {
        const password = f.get("password");
        if (password.length < 12 || password !== f.get("confirm"))
          throw { code: "invalidPassword" };
        const token =
          new URLSearchParams(location.search).get("token") || f.get("token");
        const r = await call("activate", { data: { token, password } });
        setSetup(r);
        setStage("setup");
      } else if (stage === "setup") {
        const r = await call("setupVerify", {
          data: { setupId: setup.setupId, code: f.get("code") },
        });
        setCodes(r.recoveryCodes);
        setUser(r.user);
        setStage("codes");
      } else if (stage === "codes") {
        setCodes(null);
        onAuthenticated(user);
      }
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
  async function preview() {
    setBusy(true);
    try {
      enableDemo();
      const r = await call("verify", {
        data: { role: admin ? "admin" : "doctor" },
      });
      onAuthenticated(r.user);
    } finally {
      setBusy(false);
    }
  }
  function saveCodes() {
    const url = URL.createObjectURL(
      new Blob([codes.join("\n")], { type: "text/plain" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "saqtaudr-recovery-codes.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="relative flex flex-col justify-between gap-12 overflow-hidden bg-secondary p-6 md:p-12 lg:p-16 [&_h1]:mb-6 [&_h1]:max-w-lg [&_h1]:text-4xl [&_h1]:font-medium [&_h1]:leading-tight [&_h1]:tracking-tight lg:[&_h1]:text-6xl [&_p]:max-w-md [&_p]:text-muted-foreground [&_footer]:text-sm [&_footer]:text-muted-foreground">
        <Brand doctor />
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            SaqtauDr · CLINIC WORKSPACE
          </p>
          <h1>{t("workspaceTitle")}</h1>
          <p>{t("workspaceHint")}</p>
          <div
            className="my-8 hidden h-40 items-center lg:flex [&_svg]:w-full [&_svg]:fill-none [&_svg]:stroke-primary/50 [&_svg]:stroke-2"
            aria-hidden="true"
          >
            <svg viewBox="0 0 450 160">
              <path d="M0 90H70L85 72 102 98 125 20 146 138 166 60 188 90H245L267 75 286 98 310 28 330 129 350 63 373 90H450" />
            </svg>
          </div>
        </div>
        <footer>SaqtauAI · Astana, Kazakhstan</footer>
      </aside>
      <main className="relative flex items-center justify-center bg-background px-5 pb-12 pt-24 sm:px-10 [&>[role=group]]:absolute [&>[role=group]]:right-6 [&>[role=group]]:top-6">
        <LanguagePicker />
        <div className="w-full max-w-md [&_h2]:my-4 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:tracking-tight [&>p]:mb-7 [&>p]:text-muted-foreground [&_[data-slot=button]]:w-full">
          <ShieldCheck size={30} color="#678458" />
          <h2>
            {stage === "login"
              ? t(admin ? "adminLogin" : "welcome")
              : t(
                  {
                    otp: "setup2fa",
                    activate: "activate",
                    setup: "setup2fa",
                    codes: "recoveryTitle",
                  }[stage],
                )}
          </h2>
          <p>
            {t(
              stage === "login"
                ? "loginHint"
                : stage === "codes"
                  ? "recoveryHint"
                  : stage === "activate"
                    ? "activateHint"
                    : "setupHint",
            )}
          </p>
          {expired && <Notice>{t("idle")}</Notice>}
          <form
            className="grid gap-5 [&>fieldset]:grid [&>fieldset]:min-w-0 [&>fieldset]:gap-5"
            onSubmit={submit}
          >
            <fieldset
              disabled={busy}
              className="grid gap-5 [&>fieldset]:grid [&>fieldset]:min-w-0 [&>fieldset]:gap-5"
            >
              {stage === "login" && (
                <>
                  <Field
                    label={t("email")}
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                    maxLength={254}
                  />
                  <Field
                    label={t("password")}
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                  />
                </>
              )}
              {stage === "activate" && (
                <>
                  {invitation && (
                    <Notice>
                      {invitation.email} · {invitation.clinicName}
                    </Notice>
                  )}
                  {!invitation && (
                    <Field
                      label={t("invitationToken")}
                      name="token"
                      required
                      maxLength={512}
                    />
                  )}
                  <Field
                    label={t("password")}
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    minLength={12}
                    required
                  />
                  <Field
                    label={t("confirmPassword")}
                    name="confirm"
                    type="password"
                    autoComplete="new-password"
                    minLength={12}
                    required
                  />
                  <small>{t("passwordHint")}</small>
                </>
              )}
              {stage === "setup" && (
                <>
                  <code className="break-all rounded-lg bg-secondary p-4 font-mono text-sm">
                    {setup.secret}
                  </code>
                  {setup.qrDataUrl?.startsWith("data:image/png;base64,") && (
                    <Image
                      unoptimized
                      src={setup.qrDataUrl}
                      alt="TOTP QR"
                      width={180}
                      height={180}
                    />
                  )}
                </>
              )}
              {["otp", "setup"].includes(stage) && (
                <Field
                  label={t(backup ? "backup" : "otp")}
                  key={backup ? "recovery" : "otp"}
                  name="code"
                  autoComplete="one-time-code"
                  inputMode={backup ? "text" : "numeric"}
                  pattern={backup ? undefined : "[0-9]{6}"}
                  minLength={backup ? 8 : 6}
                  maxLength={backup ? 40 : 6}
                  required
                />
              )}
              {stage === "otp" && (
                <>
                  <button
                    type="button"
                    className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                    onClick={() => setBackup((v) => !v)}
                  >
                    {t(backup ? "useOtp" : "useBackup")}
                  </button>
                  <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
                    <input type="checkbox" name="trust" />
                    <span>
                      {t("trust")}
                      <br />
                      <small>{t("trustHint")}</small>
                    </span>
                  </label>
                </>
              )}
              {stage === "codes" && (
                <>
                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-secondary p-4 font-mono text-sm">
                    {codes.map((c) => (
                      <code key={c}>{c}</code>
                    ))}
                  </div>
                  <Btn variant="outline" onClick={saveCodes}>
                    {t("download")}
                  </Btn>
                  <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
                    <input type="checkbox" required />
                    <span>{t("savedCodes")}</span>
                  </label>
                </>
              )}
            </fieldset>
            {error && <ErrorBox error={error} />}
            <Btn type="submit" disabled={busy}>
              {busy ? t("loading") : t("continue")}
            </Btn>
          </form>
          {stage === "login" && (
            <>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {t("clinicAccount")}
              </p>
              <button
                className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                onClick={() => setStage("activate")}
              >
                {t("activate")}
              </button>
            </>
          )}
          {stage !== "login" && stage !== "codes" && (
            <button
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              onClick={() => {
                setStage("login");
                setError(null);
              }}
            >
              {t("previous")}
            </button>
          )}
          {DEMO_ENABLED && stage === "login" && (
            <div className="mt-6 border-t pt-5 [&_p]:mb-3 [&_p]:text-sm [&_p]:text-muted-foreground">
              <p>{t("demoMode")}</p>
              <Btn variant="outline" disabled={busy} onClick={preview}>
                {t(admin ? "adminPreview" : "preview")}
              </Btn>
            </div>
          )}
          <div className="mt-8 flex flex-wrap justify-between gap-4 text-sm text-muted-foreground">
            <Link href={`/support?lang=${locale}`}>{t("help")}</Link>
            <Link href={`/privacy?lang=${locale}`}>{t("privacy")}</Link>
            <Link href="/">SaqtauAI</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
