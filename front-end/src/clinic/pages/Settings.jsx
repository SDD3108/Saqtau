"use client";
import { Card } from "@/src/ui/card";
import { useState } from "react";
import { ShieldCheck, Mail, Laptop } from "lucide-react";
import { useLocale } from "@/src/common/locale/LocaleProvider";
import { useResource } from "../state/hooks";
import { call } from "../api/client";
import {
  Btn,
  Loading,
  ErrorBox,
  Table,
  Badge,
  ActionForm,
  Notice,
} from "../components/UI";
export default function Settings() {
  const { t, fmt } = useLocale();
  const r = useResource("settings"),
    sessions = useResource("sessions");
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(null),
    [revoke, setRevoke] = useState(null);
  return (
    <>
      <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_p]:mt-2 [&_p]:text-sm [&_p]:text-muted-foreground">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            SaqtauDr
          </p>
          <h1>{t("settings")}</h1>
        </div>
      </div>
      <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b p-4 sm:p-6 [&_h2]:text-lg [&_h2]:font-semibold [&_p]:mt-1 [&_p]:text-sm [&_p]:text-muted-foreground">
          <h2>
            <Mail size={18} style={{ display: "inline", marginRight: 10 }} />
            {t("notifications")}
          </h2>
        </div>
        <div className="p-4 sm:p-6">
          {r.loading ? (
            <Loading />
          ) : r.error ? (
            <ErrorBox error={r.error} onRetry={r.reload} />
          ) : (
            <>
              <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
                <input
                  type="checkbox"
                  checked={!!r.data?.emailDigest}
                  disabled={busy}
                  onChange={async (e) => {
                    const emailDigest = e.target.checked;
                    setBusy(true);
                    setError(null);
                    try {
                      const data = await call("saveSettings", {
                        data: { emailDigest },
                      });
                      r.setData(data);
                    } catch (e) {
                      setError(e);
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
                <span>{t("emailDigest")}</span>
              </label>
              <p
                className="text-sm leading-relaxed text-muted-foreground"
                style={{ marginTop: 15 }}
              >
                {t("emailHint")}
              </p>
            </>
          )}
          {error && <ErrorBox error={error} />}
        </div>
      </Card>
      <Card className="mb-6 min-w-0 overflow-hidden rounded-2xl border bg-card text-card-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b p-4 sm:p-6 [&_h2]:text-lg [&_h2]:font-semibold [&_p]:mt-1 [&_p]:text-sm [&_p]:text-muted-foreground">
          <h2>
            <ShieldCheck
              size={18}
              style={{ display: "inline", marginRight: 10 }}
            />
            {t("sessions")}
          </h2>
        </div>
        {sessions.loading ? (
          <Loading />
        ) : sessions.error ? (
          <ErrorBox error={sessions.error} onRetry={sessions.reload} />
        ) : (
          <Table headers={[t("device"), t("date"), t("actions")]}>
            {sessions.data?.items.map((s) => (
              <tr key={s.id}>
                <td>
                  {s.device}{" "}
                  {s.current && <Badge value="active">{t("current")}</Badge>}
                </td>
                <td>
                  {fmt(s.lastSeen, { hour: "2-digit", minute: "2-digit" })}
                </td>
                <td>
                  {!s.current && (
                    <button
                      className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      onClick={() => setRevoke(s)}
                    >
                      {t("revoke")}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <Notice>{t("trustHint")}</Notice>
      {revoke && (
        <ActionForm
          title={t("revoke")}
          description={t("confirmHint")}
          onClose={() => setRevoke(null)}
          onSubmit={async () => {
            await call("revokeSession", { params: { id: revoke.id } });
            sessions.reload();
          }}
        >
          <p>{revoke.device}</p>
        </ActionForm>
      )}
    </>
  );
}
