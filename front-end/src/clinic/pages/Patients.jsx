"use client";
import { Card } from "@/src/ui/card";
import { NativeSelect } from "@/src/ui/native-select";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, Activity, Plus, Clock, Search } from "lucide-react";
import { useLocale } from "@/src/common/locale/LocaleProvider";
import { useResource } from "../state/hooks";
import { call } from "../api/client";
import { patientSchema, validate, formObject, ageOn } from "../api/schemas";
import {
  Btn,
  Field,
  Modal,
  Loading,
  ErrorBox,
  Empty,
  Badge,
  Table,
  Notice,
} from "../components/UI";
export function PatientForm({ onClose, onCreated }) {
  const { t } = useLocale();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(null);
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const data = validate(
        patientSchema,
        formObject(new FormData(e.currentTarget)),
      );
      const r = await call("addPatient", { data });
      onCreated(r);
      onClose();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal
      title={t("addPatient")}
      description={t("adultOnly")}
      onClose={() => !busy && onClose()}
    >
      <form
        onSubmit={submit}
        className="grid gap-5 [&>fieldset]:grid [&>fieldset]:min-w-0 [&>fieldset]:gap-5"
      >
        <fieldset disabled={busy}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("name")} name="name" maxLength={200} required />
            <Field
              label={t("patientNumber")}
              name="number"
              maxLength={100}
              required
            />
            <Field
              label={t("birthDate")}
              name="birthDate"
              type="date"
              required
            />
            <Field label={t("sex")}>
              <NativeSelect name="sex">
                <option value="female">{t("female")}</option>
                <option value="male">{t("male")}</option>
                <option value="unspecified">{t("unspecified")}</option>
              </NativeSelect>
            </Field>
            <Field
              label={t("phone")}
              name="phone"
              type="tel"
              placeholder="+77010000000"
              pattern="\+[1-9][0-9]{7,14}"
              required
            />
            <Field label={t("email")} name="email" type="email" maxLength={254} required />
            <Field label={t("months")}>
              <NativeSelect name="months">
                {[1, 3, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </NativeSelect>
            </Field>
          </div>
        </fieldset>
        {error && <ErrorBox error={error} />}{" "}
        {error?.existingPatientId && (
          <Link
            className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            href={`/doctor/patients/${encodeURIComponent(error.existingPatientId)}`}
          >
            {t("openPatient")}
          </Link>
        )}
        <div className="mt-3 flex flex-wrap justify-end gap-3 border-t pt-5">
          <Btn variant="outline" disabled={busy} onClick={onClose}>
            {t("cancel")}
          </Btn>
          <Btn type="submit" disabled={busy}>
            {t(busy ? "saving" : "addPatient")}
          </Btn>
        </div>
      </form>
    </Modal>
  );
}
export default function Patients({ user }) {
  const { t, fmt } = useLocale();
  const [today] = useState(() => new Date());
  const [q, setQ] = useState(""),
    [search, setSearch] = useState(""),
    [filter, setFilter] = useState("all"),
    [page, setPage] = useState(1),
    [add, setAdd] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(q);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [q]);
  const r = useResource(
    "patients",
    { query: { q: search, filter, page, pageSize: 20 } },
    30000,
  );
  const counts = r.data?.counts;
  return (
    <>
      <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_p]:mt-2 [&_p]:text-sm [&_p]:text-muted-foreground">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            SaqtauDr / {t("overview")}
          </p>
          <h1>{t("patients")}</h1>
          <p>{t("patientIntro")}</p>
        </div>
        <Btn onClick={() => setAdd(true)} disabled={user.readOnly}>
          <Plus size={17} />
          {t("addPatient")}
        </Btn>
      </div>
      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        {[
          ["all", Users],
          ["active", Activity],
          ["attention", Clock],
        ].map(([id, Icon]) => (
          <Card
            className={`rounded-2xl border bg-card p-5 sm:p-6 [&>div]:flex [&>div]:justify-between [&>div]:text-muted-foreground [&_p]:text-sm [&_strong]:mt-3 [&_strong]:block [&_strong]:text-4xl [&_strong]:font-medium [&_strong]:tracking-tight ${id === "attention" ? "border-primary/20 bg-secondary" : ""}`}
            key={id}
          >
            <div>
              <p>{t(id)}</p>
              <Icon size={18} />
            </div>
            <strong>{counts?.[id] ?? "—"}</strong>
          </Card>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 [&_input]:sm:max-w-sm">
        <div className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-secondary/60 p-1 [&_button]:min-h-11 [&_button]:shrink-0 [&_button]:rounded-lg [&_button]:px-4 [&_button]:text-sm [&_button]:text-muted-foreground [&_button[aria-pressed=true]]:bg-card [&_button[aria-pressed=true]]:text-primary [&_button[aria-pressed=true]]:shadow-sm">
          {["all", "attention", "active", "archive"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setPage(1);
              }}
            >
              {t(f)}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("search")}
          aria-label={t("search")}
        />
      </div>
      <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
        {r.loading ? (
          <Loading />
        ) : r.error ? (
          <ErrorBox error={r.error} onRetry={r.reload} />
        ) : !r.data?.items.length ? (
          <Empty title={t("noResults")} description={t("noResultsHint")}>
            <Btn
              variant="outline"
              onClick={() => {
                setQ("");
                setFilter("all");
                setPage(1);
              }}
            >
              {t("reset")}
            </Btn>
          </Empty>
        ) : (
          <>
            <Table
              headers={[
                t("patients"),
                t("lastScan"),
                t("status"),
                t("adherence"),
                t("scanRequest"),
                t("unread"),
              ]}
            >
              {r.data.items.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="flex items-center gap-3 [&>div]:grid [&>div]:gap-1 [&_strong]:font-medium [&_small]:text-sm [&_small]:text-muted-foreground [&_a:hover]:underline">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-sm font-medium text-primary">
                        {p.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div>
                        <Link
                          href={`/doctor/patients/${encodeURIComponent(p.id)}`}
                        >
                          <strong>{p.name}</strong>
                        </Link>
                        <small>
                          {p.number} ·{" "}
                          {p.birthDate ? ageOn(p.birthDate, today) : "—"}
                        </small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <strong>
                      {p.bpm ?? "—"} {p.bpm ? "BPM" : ""}
                    </strong>
                    <small>
                      {fmt(p.lastScanAt, {
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: p.timezone || user.timezone,
                      })}
                    </small>
                  </td>
                  <td>
                    <Badge value={p.status} />
                    {p.flag && p.status === "enrolled" && (
                      <div style={{ marginTop: 5 }}>
                        <Badge value={p.flag} />
                      </div>
                    )}
                    {p.intolerance && (
                      <div>
                        <Badge value="intolerance" />
                      </div>
                    )}
                  </td>
                  <td>
                    {p.adherence === null || p.adherence === undefined ? (
                      "—"
                    ) : (
                      <div className="flex items-center gap-2 [&_i]:block [&_i]:h-1.5 [&_i]:w-12 [&_i]:overflow-hidden [&_i]:rounded-full [&_i]:bg-secondary [&_b]:block [&_b]:h-full [&_b]:bg-primary/70">
                        <span>{p.adherence}%</span>
                        <i>
                          <b
                            style={{
                              width: `${Math.min(100, Math.max(0, p.adherence))}%`,
                            }}
                          />
                        </i>
                      </div>
                    )}
                  </td>
                  <td>
                    <Badge value={p.request?.status || "none"} />
                  </td>
                  <td>
                    {p.unread ? <Badge value="pending">{p.unread}</Badge> : "—"}
                  </td>
                </tr>
              ))}
            </Table>
            <div className="flex flex-wrap items-center justify-end gap-4 border-t p-4 text-sm text-muted-foreground">
              <span>
                {t("total")}: {r.data.total}
              </span>
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                {t("previous")}
              </button>
              <span>{page}</span>
              <button
                disabled={!r.data.next && page * 20 >= r.data.total}
                onClick={() => setPage((p) => p + 1)}
              >
                {t("next")}
              </button>
            </div>
          </>
        )}
      </Card>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {t("clinicalNote")}
      </p>
      {add && (
        <PatientForm onClose={() => setAdd(false)} onCreated={r.reload} />
      )}
    </>
  );
}

