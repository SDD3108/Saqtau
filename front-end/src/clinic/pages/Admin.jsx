"use client";
import { Card } from "@/src/ui/card";
import { NativeSelect } from "@/src/ui/native-select";
import { Textarea } from "@/src/ui/textarea";
import { useState, useEffect } from "react";
import { Plus, Download, ArrowRightLeft, KeyRound } from "lucide-react";
import { useLocale } from "@/src/common/locale/LocaleProvider";
import { useResource } from "../state/hooks";
import { call, isDemo } from "../api/client";
import {
  Btn,
  Field,
  Table,
  Loading,
  Empty,
  ErrorBox,
  ActionForm,
  Badge,
  Modal,
  Notice,
} from "../components/UI";
function ExportDialog({ clinic, onClose }) {
  const { t } = useLocale();
  const [state, setState] = useState(null),
    [error, setError] = useState(null),
    [busy, setBusy] = useState(false);
  async function start() {
    setBusy(true);
    setError(null);
    try {
      setState(await call("createExport", { params: { id: clinic.id } }));
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
  async function refresh() {
    setBusy(true);
    try {
      setState(await call("exportStatus", { params: { id: state.id } }));
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title={`${t("export")} · ${clinic.name}`} onClose={onClose}>
      {!state ? (
        <>
          <Notice>{t("exportHint")}</Notice>
          <Btn disabled={busy} onClick={start}>
            {t("export")}
          </Btn>
        </>
      ) : state.status === "ready" ? (
        <>
          <p>{t("exportReady")}</p>
          <Btn
            onClick={() => {
              const url = new URL(state.url, location.origin);
              if (url.protocol !== "https:" && url.origin !== location.origin) {
                setError({ code: "error" });
                return;
              }
              window.open(url.href, "_blank", "noopener,noreferrer");
            }}
          >
            {t("download")}
          </Btn>
        </>
      ) : state.status === "demo" ? (
        <Notice>{t("exportDemo")}</Notice>
      ) : (
        <Btn disabled={busy} variant="outline" onClick={refresh}>
          {t("exportPending")}
        </Btn>
      )}
      {error && <ErrorBox error={error} />}
    </Modal>
  );
}
export default function Admin({ section }) {
  const { t, fmt, locale } = useLocale();
  const [q, setQ] = useState(""),
    [search, setSearch] = useState(""),
    [page, setPage] = useState(1);
  useEffect(() => {
    const id = setTimeout(() => {
      setSearch(q);
      setPage(1);
    }, 300);
    return () => clearTimeout(id);
  }, [q]);
  const operation = ["clinics", "doctors", "audit"].includes(section)
    ? section
    : "clinics";
  const r = useResource(operation, {
      query: { q: search, page, pageSize: 30 },
    }),
    clinics = useResource("clinics"),
    doctors = useResource("doctors");
  const [edit, setEdit] = useState(null),
    [action, setAction] = useState(null),
    [from, setFrom] = useState(""),
    [exportClinic, setExportClinic] = useState(null);
  function refresh() {
    r.reload();
    clinics.reload();
    doctors.reload();
  }
  async function save(f) {
    const data = Object.fromEntries(f);
    if (operation === "doctors" && edit.id) data.clinicId = edit.clinicId;
    if (operation === "clinics") {
      if (!data.name.trim() || !data.timezone || !data.contractEnd)
        throw { code: "invalid" };
      try {
        new Intl.DateTimeFormat("en", { timeZone: data.timezone });
      } catch {
        throw { code: "invalid" };
      }
    } else if (!data.name.trim() || !data.email || !data.clinicId)
      throw { code: "invalid" };
    await call(
      operation === "clinics"
        ? edit.id
          ? "editClinic"
          : "addClinic"
        : edit.id
          ? "editDoctor"
          : "addDoctor",
      { params: { id: edit.id }, data },
    );
    refresh();
  }
  return (
    <>
      <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_p]:mt-2 [&_p]:text-sm [&_p]:text-muted-foreground">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            SaqtauDr / {t("admin")}
          </p>
          <h1>{t(operation)}</h1>
        </div>
        {operation !== "audit" && (
          <div className="flex flex-wrap items-center gap-3">
            {operation === "doctors" && (
              <Btn
                variant="outline"
                onClick={() => {
                  setFrom("");
                  setAction({ type: "transfer" });
                }}
              >
                <ArrowRightLeft size={16} />
                {t("transfer")}
              </Btn>
            )}
            <Btn onClick={() => setEdit({})}>
              <Plus size={17} />
              {t(operation === "clinics" ? "newClinic" : "newDoctor")}
            </Btn>
          </div>
        )}
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 [&_input]:sm:max-w-sm">
        <input
          aria-label={t("search")}
          placeholder={t(operation === "audit" ? "auditSearch" : "search")}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
        {r.loading ? (
          <Loading />
        ) : r.error ? (
          <ErrorBox error={r.error} onRetry={r.reload} />
        ) : !r.data?.items.length ? (
          <Empty title={t("noResults")} />
        ) : operation === "clinics" ? (
          <Table
            headers={[
              t("clinic"),
              t("city"),
              t("contract"),
              t("contact"),
              t("status"),
              t("actions"),
            ]}
          >
            {r.data.items.map((c) => (
              <tr key={c.id}>
                <td>
                  <strong>{c.name}</strong>
                  <small>{c.timezone}</small>
                </td>
                <td>
                  {c.city}, {c.country}
                </td>
                <td>{fmt(c.contractEnd, { year: "numeric" })}</td>
                <td>
                  {c.contactName}
                  <small>{c.contactEmail}</small>
                </td>
                <td>
                  <Badge value={c.status} />
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <button
                      className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      onClick={() => setEdit(c)}
                    >
                      {t("edit")}
                    </button>
                    <button
                      className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      onClick={() => setExportClinic(c)}
                    >
                      {t("export")}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        ) : operation === "doctors" ? (
          <Table
            headers={[
              t("doctor"),
              t("clinic"),
              t("specialty"),
              t("status"),
              t("actions"),
            ]}
          >
            {r.data.items.map((d) => (
              <tr key={d.id}>
                <td>
                  {d.name}
                  <small>{d.email}</small>
                </td>
                <td>
                  {clinics.data?.items.find((c) => c.id === d.clinicId)?.name ||
                    d.clinicId}
                </td>
                <td>{d.specialty}</td>
                <td>
                  <Badge value={d.active ? "active" : "inactive"} />
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <button
                      className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      onClick={() => setEdit(d)}
                    >
                      {t("edit")}
                    </button>
                    <button
                      className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      onClick={() =>
                        setAction({ type: "deactivate", doctor: d })
                      }
                    >
                      {t(d.active ? "deactivate" : "activateDoctor")}
                    </button>
                    <button
                      className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      onClick={() => setAction({ type: "reset2fa", doctor: d })}
                    >
                      {t("reset2fa")}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        ) : (
          <Table headers={[t("date"), t("actor"), t("action"), t("target")]}>
            {r.data.items.map((a) => (
              <tr key={a.id}>
                <td>
                  {fmt(a.createdAt, {
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td>{a.actor}</td>
                <td>
                  <code>{a.action}</code>
                </td>
                <td>{a.target}</td>
              </tr>
            ))}
          </Table>
        )}
        {r.data && (
          <div className="flex flex-wrap items-center justify-end gap-4 border-t p-4 text-sm text-muted-foreground">
            <span>
              {t("total")}: {r.data.total}
            </span>
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
              {t("previous")}
            </button>
            <span>{page}</span>
            <button
              disabled={!r.data.next && page * 30 >= r.data.total}
              onClick={() => setPage((p) => p + 1)}
            >
              {t("next")}
            </button>
          </div>
        )}
      </Card>
      {edit && (
        <ActionForm
          title={t(
            edit.id
              ? "edit"
              : operation === "clinics"
                ? "newClinic"
                : "newDoctor",
          )}
          onClose={() => setEdit(null)}
          onSubmit={save}
        >
          <Field
            label={t(operation === "clinics" ? "clinic" : "name")}
            name="name"
            required
            maxLength={200}
            defaultValue={edit.name || ""}
          />
          {operation === "clinics" ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label={t("country")}
                  name="country"
                  required
                  defaultValue={edit.country || "KZ"}
                  maxLength={2}
                />
                <Field
                  label={t("city")}
                  name="city"
                  required
                  defaultValue={edit.city || ""}
                />
                <Field
                  label={t("timezone")}
                  name="timezone"
                  required
                  defaultValue={edit.timezone || "Asia/Almaty"}
                />
                <Field label={t("language")}>
                  <NativeSelect
                    name="language"
                    defaultValue={edit.language || locale}
                  >
                    <option value="ru">Русский</option>
                    <option value="en">English</option>
                    <option value="kk">Қазақша</option>
                  </NativeSelect>
                </Field>
                <Field
                  label={t("contract")}
                  name="contractEnd"
                  type="date"
                  required
                  defaultValue={edit.contractEnd || ""}
                />
                <Field
                  label={t("contact")}
                  name="contactName"
                  required
                  defaultValue={edit.contactName || ""}
                />
              </div>
              <Field
                label={t("contactEmail")}
                type="email"
                name="contactEmail"
                required
                defaultValue={edit.contactEmail || ""}
              />
              <Field label={t("status")}>
                <NativeSelect
                  name="status"
                  defaultValue={edit.status || "active"}
                >
                  <option value="active">{t("active")}</option>
                  <option value="inactive">{t("inactive")}</option>
                </NativeSelect>
              </Field>
            </>
          ) : (
            <>
              <Field
                label={t("email")}
                name="email"
                type="email"
                required
                defaultValue={edit.email || ""}
              />
              <Field
                label={t("specialty")}
                name="specialty"
                required
                defaultValue={edit.specialty || ""}
              />
              <Field label={t("clinic")}>
                <NativeSelect
                  name="clinicId"
                  required
                  disabled={!!edit.id}
                  defaultValue={edit.clinicId || ""}
                >
                  <option value="">—</option>
                  {clinics.data?.items.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </NativeSelect>
              </Field>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t("inviteDoctorHint")}
              </p>
            </>
          )}
        </ActionForm>
      )}
      {action?.type === "deactivate" && (
        <ActionForm
          title={t(action.doctor.active ? "deactivate" : "activateDoctor")}
          description={t("deactivateHint")}
          onClose={() => setAction(null)}
          onSubmit={async () => {
            await call("editDoctor", {
              params: { id: action.doctor.id },
              data: { active: !action.doctor.active },
            });
            refresh();
          }}
        >
          <p>{action.doctor.name}</p>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
            <input type="checkbox" required />
            <span>{t("acknowledge")}</span>
          </label>
        </ActionForm>
      )}
      {action?.type === "reset2fa" && (
        <ActionForm
          title={t("reset2fa")}
          description={t("reset2faHint")}
          onClose={() => setAction(null)}
          onSubmit={async (f) => {
            await call("reset2fa", {
              params: { id: action.doctor.id },
              data: { evidence: f.get("evidence") },
            });
            refresh();
          }}
        >
          <p>{action.doctor.name}</p>
          <Field label={t("evidence")}>
            <Textarea
              name="evidence"
              required
              minLength={10}
              maxLength={2000}
            />
          </Field>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
            <input type="checkbox" required />
            <span>{t("acknowledge")}</span>
          </label>
        </ActionForm>
      )}
      {action?.type === "transfer" && (
        <ActionForm
          title={t("transfer")}
          description={t("transferHint")}
          onClose={() => setAction(null)}
          onSubmit={async (f) => {
            const to = f.get("toDoctorId"),
              source = doctors.data?.items.find((d) => d.id === from),
              target = doctors.data?.items.find((d) => d.id === to);
            if (
              !source ||
              !target ||
              source.id === target.id ||
              source.clinicId !== target.clinicId ||
              !target.active
            )
              throw { code: "invalid" };
            await call("transfer", {
              data: {
                fromDoctorId: from,
                toDoctorId: to,
                patientId: f.get("patientId") || null,
              },
            });
            refresh();
          }}
        >
          <Field label={t("fromDoctor")}>
            <NativeSelect
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              required
            >
              <option value="">—</option>
              {doctors.data?.items.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field label={t("toDoctor")}>
            <NativeSelect name="toDoctorId" key={from} required>
              <option value="">—</option>
              {doctors.data?.items
                .filter(
                  (d) =>
                    d.active &&
                    d.id !== from &&
                    d.clinicId ===
                      doctors.data.items.find((v) => v.id === from)?.clinicId,
                )
                .map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
            </NativeSelect>
          </Field>
          <Field label={t("singlePatient")} name="patientId" maxLength={100} />
          <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
            <input type="checkbox" required />
            <span>{t("acknowledge")}</span>
          </label>
        </ActionForm>
      )}
      {exportClinic && (
        <ExportDialog
          clinic={exportClinic}
          onClose={() => setExportClinic(null)}
        />
      )}
    </>
  );
}
