"use client";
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
      <div className="page-heading">
        <div>
          <p className="eyebrow">SaqtauDr</p>
          <h1>{t("settings")}</h1>
        </div>
      </div>
      <div className="panel">
        <div className="panel-heading">
          <h2>
            <Mail size={18} style={{ display: "inline", marginRight: 10 }} />
            {t("notifications")}
          </h2>
        </div>
        <div className="panel-body">
          {r.loading ? (
            <Loading />
          ) : r.error ? (
            <ErrorBox error={r.error} onRetry={r.reload} />
          ) : (
            <>
              <label className="check-field">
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
              <p className="help-inline" style={{ marginTop: 15 }}>
                {t("emailHint")}
              </p>
            </>
          )}
          {error && <ErrorBox error={error} />}
        </div>
      </div>
      <div className="panel">
        <div className="panel-heading">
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
                    <button className="text-link" onClick={() => setRevoke(s)}>
                      {t("revoke")}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </div>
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
