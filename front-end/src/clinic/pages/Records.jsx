"use client";
import { useState } from "react";
import { Plus, Paperclip, X } from "lucide-react";
import { useLocale } from "@/src/common/locale/LocaleProvider";
import { useResource } from "../state/hooks";
import { call, uploadFiles, downloadFile } from "../api/client";
import {
  Btn,
  Field,
  ErrorBox,
  Loading,
  Empty,
  Badge,
  Notice,
  ActionForm,
  Table,
} from "../components/UI";
import { MedicineForm } from "./Treatment";
export function FileLinks({ files = [] }) {
  const [error, setError] = useState(null);
  return (
    <>
      {files.map((f) => (
        <button
          type="button"
          className="text-link"
          key={f.id}
          onClick={async () => {
            try {
              setError(null);
              await downloadFile(f.id);
            } catch (e) {
              setError(e);
            }
          }}
        >
          <Paperclip size={13} style={{ display: "inline", marginRight: 6 }} />
          {f.name}
        </button>
      ))}
      {error && <ErrorBox error={error} />}
    </>
  );
}
function RecordForm({ id, record, onClose, onSaved }) {
  const { t } = useLocale();
  const [type, setType] = useState(record?.type || "visit"),
    [rows, setRows] = useState(
      record?.results || [{ name: "", value: "", unit: "" }],
    );
  async function save(f) {
    const data = {
      type,
      date: f.get("date"),
      notes: f.get("notes") || "",
      fileIds: [
        ...(record?.files || []).map((x) => x.id),
        ...(await uploadFiles(f.getAll("files").filter((x) => x.size))),
      ],
    };
    if (type === "visit") {
      for (const k of [
        "complaints",
        "pressure",
        "pulse",
        "conclusion",
        "prescription",
        "nextVisit",
      ])
        data[k] = f.get(k) || null;
      if (!data.conclusion) throw { code: "invalid" };
    } else {
      data.name = String(f.get("labName") || "").trim();
      if (!data.name) throw { code: "invalid" };
      if (
        !rows.length ||
        rows.some(
          (r) =>
            !r.name.trim() ||
            r.value === "" ||
            !Number.isFinite(Number(r.value)),
        )
      )
        throw { code: "invalid" };
      data.results = rows.map((r) => ({ ...r, value: Number(r.value) }));
    }
    await call(record ? "editRecord" : "addRecord", {
      params: { id, recordId: record?.id },
      data,
    });
    onSaved();
  }
  return (
    <ActionForm
      title={t(record ? "edit" : "newRecord")}
      description={t("recordsPrivate")}
      onSubmit={save}
      onClose={onClose}
    >
      <div className="form-grid">
        <Field label={t("type")}>
          <select
            value={type}
            disabled={!!record}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="visit">{t("visit")}</option>
            <option value="analysis">{t("analysis")}</option>
          </select>
        </Field>
        <Field
          label={t("date")}
          name="date"
          type="date"
          defaultValue={record?.date || new Date().toISOString().slice(0, 10)}
          required
        />
      </div>
      {type === "visit" ? (
        <>
          <Field label={t("complaints")}>
            <textarea
              name="complaints"
              maxLength={8000}
              defaultValue={record?.complaints || ""}
            />
          </Field>
          <div className="form-grid">
            <Field
              label={t("pressure")}
              name="pressure"
              placeholder="120/80"
              maxLength={20}
              defaultValue={record?.pressure || ""}
            />
            <Field
              label={`${t("pulse")} · BPM`}
              name="pulse"
              type="number"
              min={1}
              max={350}
              defaultValue={record?.pulse || ""}
            />
          </div>
          <Field label={t("conclusion")}>
            <textarea
              name="conclusion"
              maxLength={8000}
              required
              defaultValue={record?.conclusion || ""}
            />
          </Field>
          <Field label={t("prescription")}>
            <textarea
              name="prescription"
              maxLength={8000}
              defaultValue={record?.prescription || ""}
            />
          </Field>
          <Field
            label={t("nextVisit")}
            name="nextVisit"
            type="date"
            defaultValue={record?.nextVisit || ""}
          />
        </>
      ) : (
        <>
          <Field
            label={t("labName")}
            name="labName"
            required
            maxLength={200}
            defaultValue={record?.name || ""}
          />
          <div className="form-stack">
            {rows.map((r, i) => (
              <div className="lab-row" key={i}>
                {["name", "value", "unit"].map((k) => (
                  <Field
                    key={k}
                    label={t(k === "name" ? "title" : k)}
                    value={r[k]}
                    type={k === "value" ? "number" : "text"}
                    step="any"
                    maxLength={200}
                    required={k !== "unit"}
                    onChange={(e) =>
                      setRows((v) =>
                        v.map((item, j) =>
                          i === j ? { ...item, [k]: e.target.value } : item,
                        ),
                      )
                    }
                  />
                ))}
                <button
                  type="button"
                  aria-label={t("cancel")}
                  onClick={() => setRows((v) => v.filter((_, j) => i !== j))}
                  disabled={rows.length === 1}
                >
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
          <Btn
            variant="outline"
            onClick={() =>
              setRows((v) => [...v, { name: "", value: "", unit: "" }])
            }
            disabled={rows.length >= 30}
          >
            {t("addRow")}
          </Btn>
        </>
      )}
      <Field label={t("notes")}>
        <textarea
          name="notes"
          defaultValue={record?.notes || ""}
          maxLength={8000}
        />
      </Field>
      <Field
        label={`${t("files")} · JPG, PNG, PDF · 10 MB`}
        type="file"
        name="files"
        accept="image/jpeg,image/png,application/pdf"
        multiple
      />
    </ActionForm>
  );
}
export default function Records({ id, patient, editable }) {
  const { t, fmt } = useLocale();
  const r = useResource("records", { params: { id } });
  const [edit, setEdit] = useState(null),
    [mark, setMark] = useState(null),
    [medicine, setMedicine] = useState(null);
  const records = r.data?.items || [];
  const groups = {};
  records
    .filter((r) => r.type === "analysis" && !r.erroneous)
    .forEach((r) =>
      (r.results || []).forEach((v) => {
        const key = v.name + " " + v.unit;
        (groups[key] ||= []).push({ date: r.date, value: v.value });
      }),
    );
  return (
    <>
      <div className="panel">
        <div className="panel-heading">
          <div>
            <h2>{t("records")}</h2>
            <p>{t("recordsPrivate")}</p>
          </div>
          <Btn disabled={!editable} onClick={() => setEdit({})}>
            <Plus size={17} />
            {t("newRecord")}
          </Btn>
        </div>
        {r.loading ? (
          <Loading />
        ) : r.error ? (
          <ErrorBox error={r.error} onRetry={r.reload} />
        ) : !records.length ? (
          <Empty title={t("noRecords")} />
        ) : (
          records.map((row) => (
            <article className="record-card" key={row.id}>
              <header>
                <h3>
                  {row.type === "analysis" && row.name ? row.name : t(row.type)}{" "}
                  · {fmt(row.date, { year: "numeric" })}
                </h3>
                {row.erroneous && <Badge value="erroneous" />}
              </header>
              {row.type === "analysis" ? (
                <Table headers={[t("title"), t("value"), t("unit")]}>
                  {row.results?.map((v, i) => (
                    <tr key={i}>
                      <td>{v.name}</td>
                      <td>{v.value}</td>
                      <td>{v.unit}</td>
                    </tr>
                  ))}
                </Table>
              ) : (
                <dl>
                  {[
                    "complaints",
                    "pressure",
                    "pulse",
                    "conclusion",
                    "prescription",
                    "nextVisit",
                  ]
                    .filter((k) => row[k])
                    .map((k) => (
                      <div key={k} style={{ display: "contents" }}>
                        <dt>{t(k)}</dt>
                        <dd>{k === "nextVisit" ? fmt(row[k]) : row[k]}</dd>
                      </div>
                    ))}
                </dl>
              )}
              {row.notes && (
                <p
                  style={{
                    marginTop: 12,
                    fontSize: 13,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {row.notes}
                </p>
              )}
              <div className="button-row">
                <FileLinks files={row.files} />
              </div>
              <footer>
                <span>
                  {row.createdBy} ·{" "}
                  {fmt(row.updatedAt, {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: patient.timezone,
                  })}
                </span>
                {editable && !row.erroneous && (
                  <>
                    <button className="text-link" onClick={() => setEdit(row)}>
                      {t("edit")}
                    </button>
                    <button className="text-link" onClick={() => setMark(row)}>
                      {t("markError")}
                    </button>
                    {row.prescription && (
                      <button
                        className="text-link"
                        onClick={() => setMedicine(row)}
                      >
                        {t("addMedicine")}
                      </button>
                    )}
                  </>
                )}
              </footer>
            </article>
          ))
        )}
      </div>
      {Object.entries(groups)
        .filter(([, v]) => v.length >= 2)
        .map(([name, values]) => {
          const sorted = values.sort((a, b) => a.date.localeCompare(b.date)),
            min = Math.min(...sorted.map((v) => v.value)),
            max = Math.max(...sorted.map((v) => v.value));
          return (
            <div className="panel panel-body" key={name}>
              <h3 style={{ fontSize: 17 }}>
                {t("labTrend")} · {name}
              </h3>
              <svg
                viewBox="0 0 600 100"
                className="chart"
                role="img"
                aria-label={name}
              >
                <polyline
                  points={sorted
                    .map(
                      (v, i) =>
                        `${20 + (i * 560) / (sorted.length - 1)},${75 - ((v.value - min) / (max - min || 1)) * 55}`,
                    )
                    .join(" ")}
                  fill="none"
                  stroke="#719553"
                  strokeWidth="2"
                />
                {sorted.map((v, i) => (
                  <g key={i}>
                    <circle
                      cx={20 + (i * 560) / (sorted.length - 1)}
                      cy={75 - ((v.value - min) / (max - min || 1)) * 55}
                      r="3"
                      fill="#719553"
                    >
                      <title>
                        {v.date}: {v.value}
                      </title>
                    </circle>
                    <text
                      x={20 + (i * 560) / (sorted.length - 1)}
                      y="97"
                      textAnchor="middle"
                      className="chart-label"
                    >
                      {fmt(v.date)}: {v.value}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          );
        })}
      {edit && (
        <RecordForm
          id={id}
          record={edit.id ? edit : null}
          onClose={() => setEdit(null)}
          onSaved={r.reload}
        />
      )}{" "}
      {mark && (
        <ActionForm
          title={t("markError")}
          description={t("confirmHint")}
          onClose={() => setMark(null)}
          onSubmit={async (f) => {
            await call("markRecord", {
              params: { id, recordId: mark.id },
              data: { reason: f.get("reason") },
            });
            r.reload();
          }}
        >
          <Field label={t("notes")}>
            <textarea name="reason" required minLength={3} maxLength={1000} />
          </Field>
        </ActionForm>
      )}
      {medicine && (
        <MedicineForm
          id={id}
          patient={patient}
          onClose={() => setMedicine(null)}
          onSaved={() => {}}
          initialInstructions={medicine.prescription}
        />
      )}
    </>
  );
}
