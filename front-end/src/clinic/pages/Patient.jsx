"use client";
import { Card } from "@/src/ui/card";
import { Textarea } from "@/src/ui/textarea";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, ScanFace, Copy, Printer, ArrowLeft } from "lucide-react";
import { useLocale } from "@/src/common/locale/LocaleProvider";
import { useResource } from "../state/hooks";
import { call } from "../api/client";
import { adultDate, phoneSchema, emailSchema, validate } from "../api/schemas";
import {
  Btn,
  Field,
  Loading,
  ErrorBox,
  Notice,
  Badge,
  Table,
  ActionForm,
  Modal,
} from "../components/UI";
import Chart from "../components/Chart";
import Records from "./Records";
import Treatment from "./Treatment";
import Chat from "./Chat";
const localDay = (zone, offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: zone || "Asia/Almaty",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
};
function Guide({ onClose }) {
  const { t } = useLocale();
  const [codes, setCodes] = useState([]);
  useEffect(() => {
    let active = true;
    import("qrcode").then(async ({ default: QR }) => {
      const rows = await Promise.all(
        [
          ["iOS · TestFlight", "https://testflight.apple.com/join/K8VsqZzU"],
          [
            "Android · Google Play",
            "https://play.google.com/store/apps/details?id=com.sd3108.SaqtauAI",
          ],
        ].map(async ([label, url]) => ({
          label,
          url,
          image: await QR.toDataURL(url, { width: 240, margin: 2 }),
        })),
      );
      if (active) setCodes(rows);
    });
    return () => {
      active = false;
    };
  }, []);
  function print() {
    const popup = window.open("", "_blank", "width=800,height=700");
    if (!popup) return;
    const doc = popup.document;
    doc.title = "SaqtauAI";
    const heading = doc.createElement("h1");
    heading.textContent = "SaqtauAI";
    doc.body.append(heading);
    const p = doc.createElement("p");
    p.textContent = t("installGuide");
    doc.body.append(p);
    for (const code of codes) {
      const h = doc.createElement("h2");
      h.textContent = code.label;
      const img = doc.createElement("img");
      img.src = code.image;
      img.width = 200;
      doc.body.append(h, img);
    }
    Promise.all([...doc.images].map((i) => i.decode().catch(() => {}))).then(
      () => {
        popup.focus();
        popup.print();
      },
    );
  }
  return (
    <Modal
      title={t("printGuide")}
      description={t("installGuide")}
      onClose={onClose}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {codes.map((c) => (
          <div key={c.label}>
            <Image
              unoptimized
              src={c.image}
              alt={c.label}
              width={200}
              height={200}
            />
            <a
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              href={c.url}
            >
              {c.label}
            </a>
          </div>
        ))}
      </div>
      <Btn onClick={print} disabled={!codes.length}>
        <Printer size={16} />
        {t("printGuide")}
      </Btn>
    </Modal>
  );
}
function Summary({ id, zone, onClose }) {
  const { t } = useLocale();
  const [text, setText] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(null),
    [copied, setCopied] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const f = new FormData(e.currentTarget);
    try {
      if (f.get("from") > f.get("to")) throw { code: "invalid" };
      const r = await call("summary", {
        params: { id },
        data: { from: f.get("from"), to: f.get("to") },
      });
      setText(r.text);
      setCopied(false);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal
      title={t("copySummary")}
      description={t("summaryHint")}
      onClose={onClose}
    >
      <form
        onSubmit={submit}
        className="grid gap-5 [&>fieldset]:grid [&>fieldset]:min-w-0 [&>fieldset]:gap-5"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            type="date"
            name="from"
            label={t("startDate")}
            defaultValue={localDay(zone, -13)}
            required
          />
          <Field
            type="date"
            name="to"
            label={t("endDate")}
            defaultValue={localDay(zone)}
            required
          />
        </div>
        <Btn disabled={busy} type="submit">
          {t("generate")}
        </Btn>
      </form>
      {error && <ErrorBox error={error} />}{" "}
      {text && (
        <>
          <Textarea
            className="min-h-64"
            readOnly
            value={text}
            aria-label={t("copySummary")}
          />
          <Btn
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(text);
                setCopied(true);
              } catch {
                setError({ code: "error" });
              }
            }}
          >
            {t(copied ? "copied" : "copySummary")}
          </Btn>
        </>
      )}
    </Modal>
  );
}
function Scans({ id, patient, onNewRecord, editable }) {
  const { t, fmt } = useLocale();
  const [from, setFrom] = useState(localDay(patient.timezone, -13)),
    [to, setTo] = useState(localDay(patient.timezone));
  const r = useResource(
    "scans",
    { params: { id }, query: { from, to } },
    30000,
  );
  return (
    <>
      <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b p-4 sm:p-6 [&_h2]:text-lg [&_h2]:font-semibold [&_p]:mt-1 [&_p]:text-sm [&_p]:text-muted-foreground">
          <div>
            <h2>{t("trend")}</h2>
            <p>
              {patient.baseline
                ? `${t("usual")}: ${patient.baseline.low}–${patient.baseline.high} BPM`
                : `${t("collecting")}${patient.baselineProgress ? ` ${patient.baselineProgress.count}/5 · ${patient.baselineProgress.days}/3 ${t("days")}` : ""}`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input
              aria-label={t("startDate")}
              type="date"
              value={from}
              max={to}
              onChange={(e) => setFrom(e.target.value)}
            />
            <input
              aria-label={t("endDate")}
              type="date"
              value={to}
              min={from}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
        </div>
        <div className="p-4 sm:p-6">
          {r.loading ? (
            <Loading />
          ) : r.error ? (
            <ErrorBox error={r.error} onRetry={r.reload} />
          ) : (
            <Chart
              scans={r.data?.items}
              baseline={patient.baseline}
              events={r.data?.medicationEvents}
              timezone={patient.timezone}
            />
          )}
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {t("chartNote")}
          </p>
        </div>
      </Card>
      <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b p-4 sm:p-6 [&_h2]:text-lg [&_h2]:font-semibold [&_p]:mt-1 [&_p]:text-sm [&_p]:text-muted-foreground">
          <h2>{t("lastScan")}</h2>
          <small className="text-sm text-muted-foreground">
            {t("timezone")}: {patient.timezone}
          </small>
        </div>
        {r.data?.items?.length ? (
          <Table
            headers={[
              t("date"),
              t("pulse"),
              t("signal"),
              t("status"),
              t("source"),
              "HRV · β",
              "RR · β",
            ]}
          >
            {[...r.data.items].reverse().map((s) => (
              <tr key={s.id}>
                <td>
                  {fmt(s.takenAt, {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: patient.timezone,
                  })}
                  <small>{t(s.atRest ? "rest" : "exercise")}</small>
                </td>
                <td>{s.bpm ?? "—"} BPM</td>
                <td>
                  <Badge value={s.signal} />
                  <small>{s.signalPercent ?? "—"}%</small>
                </td>
                <td>
                  <Badge value={s.flag} />
                </td>
                <td>{t(s.source)}</td>
                <td>{s.hrv ?? "—"} ms</td>
                <td>{s.respiration ?? "—"}</td>
              </tr>
            ))}
          </Table>
        ) : (
          <div className="flex min-h-56 flex-col items-center justify-center gap-4 p-6 text-center text-muted-foreground [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-foreground [&_p]:max-w-sm [&_p]:text-sm">
            {t("noData")}
          </div>
        )}
      </Card>
    </>
  );
}
export default function Patient({ id, user }) {
  const { t, fmt } = useLocale();
  const r = useResource("patient", { params: { id } }, 30000);
  const [tab, setTab] = useState("scans"),
    [action, setAction] = useState(null);
  if (r.loading && !r.data) return <Loading />;
  if (r.error) return <ErrorBox error={r.error} onRetry={r.reload} />;
  const p = r.data;
  if (!p) return null;
  const editable = !!p.permissions?.canEdit && !user.readOnly;
  const profileEditable =
    (p.permissions?.canEditProfile ?? p.permissions?.canEdit) && !user.readOnly;
  const openRequest = ["pending", "scheduled", "reminded"].includes(
    p.request?.status,
  );
  async function mutate(name, data = {}) {
    await call(name, { params: { id, requestId: p.request?.id }, data });
    r.reload();
  }
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2 text-sm text-muted-foreground">
        <Link href="/doctor/patients">{t("patients")}</Link>
        <span>/</span>
        <span>{p.number}</span>
      </div>
      <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_p]:mt-2 [&_p]:text-sm [&_p]:text-muted-foreground">
        <div>
          <div className="flex items-center gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-sm font-medium text-primary">
              {p.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </span>
            <div>
              <h1>{p.name}</h1>
              <p>
                {p.number} · {fmt(p.birthDate, { year: "numeric" })} ·{" "}
                {t(p.sex)}
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <Badge value={p.status} />
            <span>
              {t("until")}: {fmt(p.observationEnd, { year: "numeric" })}
            </span>
            <span>
              {t("phone")}: {p.phone}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Btn variant="outline" onClick={() => setAction("summary")}>
            <Copy size={16} />
            {t("copySummary")}
          </Btn>
          {editable && (
            <Btn
              onClick={() => setAction("requestScan")}
              disabled={openRequest || !p.permissions.canRequestScan}
            >
              <ScanFace size={16} />
              {t("requestScan")}
            </Btn>
          )}
        </div>
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 [&_input]:sm:max-w-sm">
        <div className="text-sm leading-relaxed text-muted-foreground">
          {t("timezone")}: {p.timezone} · {t("clinic")}: {user.timezone}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {profileEditable && (
            <button
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              onClick={() => setAction("editPatient")}
            >
              {t("edit")} · {t("profile")}
            </button>
          )}
          {editable && (
            <>
              <button
                className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                onClick={() => setAction("extend")}
              >
                {t("extend")}
              </button>
              <button
                className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                onClick={() => setAction("complete")}
              >
                {t("complete")}
              </button>
            </>
          )}
          {p.permissions?.canResume && !user.readOnly && (
            <button
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              onClick={() => setAction("resume")}
            >
              {t("resume")}
            </button>
          )}
          {p.permissions?.canInvite && !user.readOnly && (
            <button
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              onClick={() => setAction("invite")}
            >
              {t(p.status === "disconnected" ? "reinvite" : "resend")}
            </button>
          )}
          <button
            className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            onClick={() => setAction("guide")}
          >
            {t("printGuide")}
          </button>
        </div>
      </div>
      {p.loginIssue === "birthDateMismatch" && (
        <Notice>{t("birthDateMismatch")}</Notice>
      )}
      {!editable && <Notice>{t("readonly")}</Notice>}
      {!p.notificationsEnabled && p.status === "enrolled" && (
        <Notice>{t("notificationOff")}</Notice>
      )}
      {p.request && (
        <div className="my-4 flex items-start gap-3 rounded-xl border border-primary/15 bg-secondary/60 p-4 text-sm leading-relaxed text-primary [&_svg]:mt-0.5 [&_svg]:shrink-0">
          <span>
            {t("scanRequest")}: <Badge value={p.request.status} />
            {p.request.expiresAt && (
              <span>
                {" "}
                ·{" "}
                {fmt(p.request.expiresAt, {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: p.timezone,
                })}
              </span>
            )}
          </span>
          {openRequest && editable && (
            <button
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              onClick={() => setAction("cancelScan")}
            >
              {t("cancelRequest")}
            </button>
          )}
        </div>
      )}
      <div
        className="my-6 flex max-w-full gap-1 overflow-x-auto border-b pb-2 [&_button]:min-h-11 [&_button]:shrink-0 [&_button]:rounded-lg [&_button]:px-4 [&_button]:text-sm [&_button]:text-muted-foreground [&_button[aria-selected=true]]:bg-secondary [&_button[aria-selected=true]]:text-primary"
        role="tablist"
        aria-label={t("patients")}
      >
        {["scans", "records", "treatment", "chat"].map((x) => (
          <button
            key={x}
            role="tab"
            id={`tab-${x}`}
            aria-controls="patient-panel"
            aria-selected={tab === x}
            onClick={() => setTab(x)}
          >
            {t(x)}
            {x === "chat" && p.unread > 0 ? ` (${p.unread})` : ""}
          </button>
        ))}
      </div>
      <div id="patient-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab === "scans" ? (
          <Scans id={id} patient={p} editable={editable} />
        ) : tab === "records" ? (
          <Records id={id} patient={p} editable={editable} />
        ) : tab === "treatment" ? (
          <Treatment id={id} patient={p} editable={editable} />
        ) : (
          <Chat id={id} patient={p} editable={editable} />
        )}
      </div>
      {action === "summary" && (
        <Summary id={id} zone={p.timezone} onClose={() => setAction(null)} />
      )}
      {action === "guide" && <Guide onClose={() => setAction(null)} />}
      {["extend", "resume"].includes(action) && (
        <ActionForm
          title={t(action)}
          onClose={() => setAction(null)}
          onSubmit={async (f) => {
            const endDate = f.get("endDate");
            if (
              endDate <= localDay(p.timezone) ||
              (action === "extend" && endDate <= p.observationEnd)
            )
              throw { code: "invalid" };
            await mutate(action, {
              endDate,
              extendCourses: f.get("extendCourses") === "on",
            });
          }}
        >
          <Field
            type="date"
            name="endDate"
            label={t("endDate")}
            min={
              p.observationEnd > localDay(p.timezone)
                ? p.observationEnd
                : localDay(p.timezone, 1)
            }
            required
          />
          {action === "extend" && (
            <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
              <input type="checkbox" name="extendCourses" />
              <span>{t("extendCourses")}</span>
            </label>
          )}
        </ActionForm>
      )}
      {action === "editPatient" && (
        <ActionForm
          title={t("edit")}
          onClose={() => setAction(null)}
          onSubmit={async (f) => {
            const phone = f.get("phone");
            validate(phoneSchema, phone);
            const birthDate = validate(adultDate, f.get("birthDate"));
            const email = validate(emailSchema, f.get("email"));
            await mutate("editPatient", { phone, birthDate, email });
          }}
        >
          <Field
            type="tel"
            name="phone"
            label={t("phone")}
            defaultValue={p.phone}
            required
          />
          <Field name="email" type="email" label={t("email")} defaultValue={p.email || ""} maxLength={254} required />
          <Field
            type="date"
            name="birthDate"
            label={t("birthDate")}
            defaultValue={p.birthDate}
            required
          />
        </ActionForm>
      )}
      {["requestScan", "cancelScan", "invite", "complete"].includes(action) && (
        <ActionForm
          title={t(
            {
              requestScan: "requestScan",
              cancelScan: "cancelRequest",
              invite: "reinvite",
              complete: "complete",
            }[action],
          )}
          description={t(
            action === "requestScan"
              ? "requestHint"
              : action === "invite"
                ? "inviteHint"
                : "confirmHint",
          )}
          onClose={() => setAction(null)}
          submitLabel={t("confirm")}
          onSubmit={() => mutate(action)}
        >
          {action === "requestScan" && !p.notificationsEnabled && (
            <Notice>{t("notificationOff")}</Notice>
          )}
          <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
            <input type="checkbox" required />
            <span>{t("acknowledge")}</span>
          </label>
        </ActionForm>
      )}
    </>
  );
}

