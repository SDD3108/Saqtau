"use client";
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
      <form onSubmit={submit} className="form-stack">
        <fieldset disabled={busy}>
          <div className="form-grid">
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
              <select name="sex">
                <option value="female">{t("female")}</option>
                <option value="male">{t("male")}</option>
                <option value="unspecified">{t("unspecified")}</option>
              </select>
            </Field>
            <Field
              label={t("phone")}
              name="phone"
              type="tel"
              placeholder="+77010000000"
              pattern="\+[1-9][0-9]{7,14}"
              required
            />
            <Field label={t("months")}>
              <select name="months">
                {[1, 3, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </fieldset>
        {error && <ErrorBox error={error} />}{" "}
        {error?.existingPatientId && (
          <Link
            className="text-link"
            href={`/doctor/patients/${encodeURIComponent(error.existingPatientId)}`}
          >
            {t("openPatient")}
          </Link>
        )}
        <div className="form-actions">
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
      <div className="page-heading">
        <div>
          <p className="eyebrow">SaqtauDr / {t("overview")}</p>
          <h1>{t("patients")}</h1>
          <p>{t("patientIntro")}</p>
        </div>
        <Btn onClick={() => setAdd(true)} disabled={user.readOnly}>
          <Plus size={17} />
          {t("addPatient")}
        </Btn>
      </div>
      <div className="metrics-grid">
        {[
          ["all", Users],
          ["active", Activity],
          ["attention", Clock],
        ].map(([id, Icon]) => (
          <div
            className={`metric-card ${id === "attention" ? "highlight" : ""}`}
            key={id}
          >
            <div>
              <p>{t(id)}</p>
              <Icon size={18} />
            </div>
            <strong>{counts?.[id] ?? "—"}</strong>
          </div>
        ))}
      </div>
      <div className="toolbar">
        <div className="filter-tabs">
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
      <div className="panel">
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
                    <div className="patient-cell">
                      <span className="avatar">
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
                      <div className="adherence">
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
            <div className="pagination">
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
      </div>
      <p className="help-inline">{t("clinicalNote")}</p>
      {add && (
        <PatientForm onClose={() => setAdd(false)} onCreated={r.reload} />
      )}
    </>
  );
}
