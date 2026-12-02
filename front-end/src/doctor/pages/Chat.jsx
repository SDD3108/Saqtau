"use client";
import { useEffect, useRef, useState } from "react";
import { Send, Paperclip, Pin } from "lucide-react";
import { useLocale } from "@/src/doctor/locale/LocaleProvider";
import { useResource } from "../state/hooks";
import { call, uploadFiles } from "../api/client";
import {
  Btn,
  Field,
  Loading,
  ErrorBox,
  Empty,
  ActionForm,
  Notice,
} from "../components/UI";
import { FileLinks } from "./Records";
export default function Chat({ id, patient, editable }) {
  const { t, fmt } = useLocale();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);
  const r = useResource("messages", { params: { id } }, 15000),
    scans = useResource("scans", { params: { id } });
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(null),
    [edit, setEdit] = useState(null);
  const thread = useRef(null);
  const items = r.data?.items || [];
  const lastId = items.at(-1)?.id;
  useEffect(() => {
    if (!lastId) return;
    thread.current?.scrollTo({ top: thread.current.scrollHeight });
    if (editable && document.visibilityState === "visible")
      call("readMessages", {
        params: { id },
        data: { throughId: lastId },
      }).catch(() => {});
  }, [id, lastId, editable]);
  const pinned = [...items].reverse().find((m) => m.recommendation);
  async function send(e) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget,
      f = new FormData(form);
    setError(null);
    setBusy(true);
    try {
      const files = f.getAll("files").filter((x) => x.size);
      const text = String(f.get("text") || "").trim(),
        scanId = f.get("scanId") || null;
      if (!text && !files.length && !scanId) throw { code: "invalid" };
      const fileIds = await uploadFiles(files);
      await call("sendMessage", {
        params: { id },
        data: {
          text,
          fileIds,
          scanId,
          recommendation: f.get("recommendation") === "on",
        },
      });
      form.reset();
      r.reload();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="panel">
      <div className="panel-heading">
        <h2>{t("chat")}</h2>
        <small className="muted">{patient.name}</small>
      </div>
      {pinned && (
        <div className="pinned">
          <strong>
            <Pin size={12} style={{ display: "inline" }} />{" "}
            {t("latestRecommendation")}
          </strong>
          {pinned.text}
        </div>
      )}
      {r.error && <ErrorBox error={r.error} onRetry={r.reload} />}
      <div className="chat-thread" ref={thread}>
        {r.loading && !r.data ? (
          <Loading />
        ) : !items.length ? (
          <Empty title={t("noMessages")} />
        ) : (
          items.map((m) => (
            <article
              className={`chat-message ${m.sender === "doctor" ? "mine" : ""}`}
              key={m.id}
            >
              <div className="chat-bubble">
                {m.text}
                {m.scan && (
                  <div className="notice">
                    {fmt(m.scan.takenAt)} · {m.scan.bpm} BPM
                  </div>
                )}
                <div className="button-row">
                  <FileLinks files={m.files} />
                </div>
              </div>
              <small>
                {fmt(m.createdAt, {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: patient.timezone,
                })}{" "}
                ·{" "}
                {m.sender === "doctor"
                  ? t(m.readAt ? "read" : "sent")
                  : patient.name}
                {m.editedAt ? ` · ${t("edited")}` : ""}
                {editable &&
                  m.sender === "doctor" &&
                  now - new Date(m.createdAt) < 300000 && (
                    <button className="text-link" onClick={() => setEdit(m)}>
                      {t("edit")}
                    </button>
                  )}
              </small>
            </article>
          ))
        )}
      </div>
      {editable ? (
        <form className="chat-compose" onSubmit={send}>
          <fieldset disabled={busy} className="form-stack">
            <textarea
              name="text"
              maxLength={8000}
              placeholder={t("message")}
              aria-label={t("message")}
            />
            <div className="form-grid">
              <Field
                label={`${t("files")} · JPG, PNG, PDF · 10 MB`}
                type="file"
                name="files"
                multiple
                accept="image/jpeg,image/png,application/pdf"
              />
              <Field label={t("attachScan")}>
                <select name="scanId">
                  <option value="">{t("none")}</option>
                  {scans.data?.items.map((s) => (
                    <option key={s.id} value={s.id}>
                      {fmt(s.takenAt, {
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: patient.timezone,
                      })}{" "}
                      · {s.bpm} BPM
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <div
              className="button-row"
              style={{ justifyContent: "space-between" }}
            >
              <label className="check-field">
                <input type="checkbox" name="recommendation" />
                <span>{t("recommendation")}</span>
              </label>
              <Btn type="submit" disabled={busy}>
                <Send size={16} />
                {t(busy ? "saving" : "send")}
              </Btn>
            </div>
          </fieldset>
          {error && <ErrorBox error={error} />}
        </form>
      ) : (
        <div className="panel-body">
          <Notice>{t("readonly")}</Notice>
        </div>
      )}
      {edit && (
        <ActionForm
          title={t("edit")}
          onClose={() => setEdit(null)}
          onSubmit={async (f) => {
            await call("editMessage", {
              params: { id, messageId: edit.id },
              data: { text: f.get("text") },
            });
            r.reload();
          }}
        >
          <Field label={t("message")}>
            <textarea
              name="text"
              required
              maxLength={8000}
              defaultValue={edit.text}
            />
          </Field>
        </ActionForm>
      )}
    </div>
  );
}
