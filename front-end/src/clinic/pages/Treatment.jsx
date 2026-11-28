"use client";
import { Card } from "@/src/ui/card";
import { Textarea } from "@/src/ui/textarea";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useLocale } from "@/src/common/locale/LocaleProvider";
import { useResource } from "../state/hooks";
import { call } from "../api/client";
import { medicationSchema, validate, formObject } from "../api/schemas";
import {
  Btn,
  Field,
  ActionForm,
  Notice,
  Loading,
  ErrorBox,
  Empty,
  Badge,
} from "../components/UI";
export function MedicineForm({
  id,
  patient,
  medicine,
  initialInstructions = "",
  onClose,
  onSaved,
}) {
  const { t } = useLocale();
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: patient.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return (
    <ActionForm
      title={t(medicine ? "edit" : "addMedicine")}
      description={t("patientReported")}
      onClose={onClose}
      onSubmit={async (f) => {
        const raw = formObject(f);
        const data = validate(medicationSchema, {
          ...raw,
          times: raw.times.split(",").map((x) => x.trim()),
        });
        if (data.endDate > patient.observationEnd || data.startDate < today)
          throw { code: "invalid" };
        await call(medicine ? "editMedicine" : "addMedicine", {
          params: { id, medicineId: medicine?.id },
          data: { ...data, expectedVersion: medicine?.version },
        });
        onSaved();
      }}
    >
      <p className="text-sm leading-relaxed text-muted-foreground">
        {t("maxCourse")} {t("until")}: {patient.observationEnd}
      </p>
      <Field
        label={t("title")}
        name="name"
        required
        maxLength={200}
        defaultValue={medicine?.name || ""}
      />
      <Field
        label={t("dose")}
        name="dose"
        required
        maxLength={200}
        defaultValue={medicine?.dose || ""}
      />
      <Field label={t("instructions")}>
        <Textarea
          name="instructions"
          maxLength={4000}
          defaultValue={medicine?.instructions || initialInstructions}
        />
      </Field>
      <Field
        label={t("times")}
        name="times"
        placeholder="09:00, 20:00"
        required
        defaultValue={medicine?.times.join(", ") || ""}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={t("startDate")}
          type="date"
          name="startDate"
          min={today}
          max={patient.observationEnd}
          defaultValue={today}
          required
        />
        <Field
          label={t("endDate")}
          type="date"
          name="endDate"
          min={today}
          max={patient.observationEnd}
          defaultValue={medicine?.endDate || patient.observationEnd}
          required
        />
      </div>
    </ActionForm>
  );
}
export default function Treatment({ id, patient, editable }) {
  const { t, fmt } = useLocale();
  const r = useResource("medicines", { params: { id } }, 30000);
  const [edit, setEdit] = useState(null),
    [stop, setStop] = useState(null);
  return (
    <>
      <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_p]:mt-2 [&_p]:text-sm [&_p]:text-muted-foreground">
        <div>
          <h2 style={{ fontSize: 22 }}>{t("treatment")}</h2>
          <p>{t("patientReported")}</p>
        </div>
        <Btn disabled={!editable} onClick={() => setEdit({})}>
          <Plus size={17} />
          {t("addMedicine")}
        </Btn>
      </div>
      {r.loading ? (
        <Loading />
      ) : r.error ? (
        <ErrorBox error={r.error} onRetry={r.reload} />
      ) : !r.data?.items.length ? (
        <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
          <Empty title={t("noTreatment")} />
        </Card>
      ) : (
        r.data.items.map((m) => (
          <article
            className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground p-4 sm:p-6 [&>header]:flex [&>header]:flex-wrap [&>header]:justify-between [&>header]:gap-3 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-medium [&_p]:text-sm [&_p]:text-muted-foreground"
            key={m.id}
          >
            <header>
              <div>
                <h3>{m.name}</h3>
                <p>
                  {m.dose} · {m.times.join(" / ")}
                </p>
                <p>{m.instructions}</p>
              </div>
              <Badge value={m.active ? "active" : "cancelled"} />
            </header>
            <p style={{ marginTop: 15 }}>
              {fmt(m.startDate)} — {fmt(m.endDate)} · {t("version")} {m.version}
            </p>
            <div className="my-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7 [&>div]:grid [&>div]:gap-2 [&>div]:rounded-lg [&>div]:bg-muted [&>div]:p-3 [&>div]:text-center [&>div]:text-sm [&_small]:text-sm">
              {m.intakes?.map((day, i) => (
                <div key={day.id || i}>
                  <strong>{fmt(day.date)}</strong>
                  <span>{day.time}</span>
                  <Badge value={day.status} />
                  {day.reason && <small>{t(day.reason)}</small>}
                  {day.late && (
                    <small>
                      {t("late")} ·{" "}
                      {fmt(day.markedAt, {
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: patient.timezone,
                      })}
                    </small>
                  )}
                </div>
              ))}
            </div>
            {m.history?.length > 0 && (
              <details>
                <summary className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80">
                  {t("versionHistory")}
                </summary>
                {m.history.map((v, i) => (
                  <p key={i}>
                    {t("version")} {v.version} · {v.dose} · {fmt(v.startDate)} —{" "}
                    {fmt(v.endDate)}
                  </p>
                ))}
              </details>
            )}
            {m.active && editable && (
              <div
                className="flex flex-wrap items-center gap-3"
                style={{ marginTop: 20 }}
              >
                <button
                  className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                  onClick={() => setEdit(m)}
                >
                  {t("edit")}
                </button>
                <button
                  className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                  onClick={() => setStop(m)}
                >
                  {t("stopMedicine")}
                </button>
              </div>
            )}
          </article>
        ))
      )}
      {edit && (
        <MedicineForm
          id={id}
          patient={patient}
          medicine={edit.id ? edit : null}
          onClose={() => setEdit(null)}
          onSaved={r.reload}
        />
      )}{" "}
      {stop && (
        <ActionForm
          title={t("stopMedicine")}
          description={t("confirmHint")}
          onClose={() => setStop(null)}
          onSubmit={async (f) => {
            await call("stopMedicine", {
              params: { id, medicineId: stop.id },
              data: { reason: f.get("reason") },
            });
            r.reload();
          }}
        >
          <p>{stop.name}</p>
          <Field label={t("notes")}>
            <Textarea name="reason" required minLength={3} maxLength={1000} />
          </Field>
        </ActionForm>
      )}
    </>
  );
}
