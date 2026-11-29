"use client";
import { Card } from "@/src/ui/card";
import { NativeSelect } from "@/src/ui/native-select";
import { Textarea } from "@/src/ui/textarea";
import { useEffect, useRef, useState } from "react";
import { Send, Paperclip, Pin } from "lucide-react";
import { useLocale } from "@/src/common/locale/LocaleProvider";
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
  const [older, setOlder] = useState([]);
  const [olderPage, setOlderPage] = useState(1);
  const [loadingOlder, setLoadingOlder] = useState(false);
  useEffect(() => { setOlder([]); setOlderPage(1); }, [id]);
  const items = [...new Map([...older, ...(r.data?.items || [])].map(m => [m.id, m])).values()]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
  async function loadOlder() {
    if (loadingOlder) return;
    setLoadingOlder(true);
    try {
      const result = await call("messages", { params: { id }, query: { page: olderPage + 1 } });
      setOlder(current => [...current, ...result.items]);
      setOlderPage(current => current + 1);
    } catch (e) { setError(e); }
    finally { setLoadingOlder(false); }
  }
  const lastId = items.at(-1)?.id;
  useEffect(() => {
    if (!lastId) return;
    thread.current?.scrollTo({ top: thread.current.scrollHeight });
    if (document.visibilityState === "visible")
      call("readMessages", {
        params: { id },
        data: { throughId: lastId },
      }).catch(() => {});
  }, [id, lastId]);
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
    <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b p-4 sm:p-6 [&_h2]:text-lg [&_h2]:font-semibold [&_p]:mt-1 [&_p]:text-sm [&_p]:text-muted-foreground">
        <h2>{t("chat")}</h2>
        <small className="text-sm text-muted-foreground">{patient.name}</small>
      </div>
      {pinned && (
        <div className="border-b bg-secondary p-4 text-sm sm:px-6 [&_strong]:mb-1 [&_strong]:block [&_p]:break-words">
          <strong>
            <Pin size={12} className="inline" /> {t("latestRecommendation")}
          </strong>
          {pinned.text}
        </div>
      )}
      {r.error && <ErrorBox error={r.error} onRetry={r.reload} />}
      <div
        className="flex h-[min(55dvh,480px)] min-h-64 flex-col gap-5 overflow-y-auto bg-muted/50 p-4 sm:p-6"
        ref={thread}
      >
        {items.length < (r.data?.total || 0) && <Btn variant="outline" disabled={loadingOlder} onClick={loadOlder}>{t("loadOlderMessages")}</Btn>}
        {r.loading && !r.data ? (
          <Loading />
        ) : !items.length ? (
          <Empty title={t("noMessages")} />
        ) : (
          items.map((m) => (
            <article
              className={`group max-w-[90%] self-start sm:max-w-[76%] [&>small]:mt-2 [&>small]:block [&>small]:text-sm [&>small]:text-muted-foreground ${m.sender === "doctor" ? "!self-end" : ""}`}
              key={m.id}
              data-mine={m.sender === "doctor"}
            >
              <div className="break-words whitespace-pre-wrap rounded-2xl rounded-bl-none border bg-card px-4 py-3 text-base group-data-[mine=true]:rounded-bl-2xl group-data-[mine=true]:rounded-br-none group-data-[mine=true]:bg-secondary">
                {m.text}
                {m.scan && (
                  <div className="my-4 flex items-start gap-3 rounded-xl border border-primary/15 bg-secondary/60 p-4 text-sm leading-relaxed text-primary [&_svg]:mt-0.5 [&_svg]:shrink-0">
                    {fmt(m.scan.takenAt)} · {m.scan.bpm} BPM
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-3">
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
                    <button
                      className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      onClick={() => setEdit(m)}
                    >
                      {t("edit")}
                    </button>
                  )}
              </small>
            </article>
          ))
        )}
      </div>
      {editable ? (
        <form className="grid gap-3 border-t p-4 sm:p-6" onSubmit={send}>
          <fieldset
            disabled={busy}
            className="grid gap-5 [&>fieldset]:grid [&>fieldset]:min-w-0 [&>fieldset]:gap-5"
          >
            <Textarea
              name="text"
              maxLength={8000}
              placeholder={t("message")}
              aria-label={t("message")}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={`${t("files")} · JPG, PNG, PDF · 10 MB`}
                type="file"
                name="files"
                multiple
                accept="image/jpeg,image/png,application/pdf"
              />
              <Field label={t("attachScan")}>
                <NativeSelect name="scanId">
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
                </NativeSelect>
              </Field>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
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
        <div className="p-4 sm:p-6">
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
            <Textarea
              name="text"
              required
              maxLength={8000}
              defaultValue={edit.text}
            />
          </Field>
        </ActionForm>
      )}
    </Card>
  );
}

