"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LoaderCircle, CircleAlert, Inbox, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/src/doctor/ui/dialog";
import { Input } from "@/src/doctor/ui/input";
import { Button } from "@/src/doctor/ui/button";
import { useLocale } from "@/src/doctor/locale/LocaleProvider";
export function Brand({ doctor = false, href = "/" }) {
  return (
    <Link className="brand" href={href}>
      <Image src="/doctor/logo.svg" alt="" width={36} height={36} style={{ width: 36, height: "auto" }} />
      <span>
        {doctor ? "Saqtau" : "Saqtau"}
        <b>{doctor ? "Dr" : "AI"}</b>
      </span>
    </Link>
  );
}
export function Btn({
  children,
  variant = "default",
  className = "",
  ...props
}) {
  return (
    <Button
      type="button"
      variant={variant}
      className={`sa-btn ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
}
export function Field({ label, error, children, ...props }) {
  return (
    <label className="sa-field">
      <span>{label}</span>
      {children || <Input {...props} aria-invalid={!!error} />}
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
export function Badge({ value, children }) {
  const { t } = useLocale();
  return (
    <span className={`badge badge-${value}`}>
      {children || t(value || "none")}
    </span>
  );
}
export function Empty({ title, description, children }) {
  const { t } = useLocale();
  return (
    <div className="empty">
      <Inbox size={32} />
      <h3>{title || t("noData")}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}
export function Loading() {
  const { t } = useLocale();
  return (
    <div className="empty" role="status">
      <LoaderCircle className="animate-spin" />
      <p>{t("loading")}</p>
    </div>
  );
}
export function ErrorBox({ error, onRetry }) {
  const { t } = useLocale();
  return (
    <div className="notice error" role="alert">
      <CircleAlert size={19} />
      <div>
        {t(error?.code || "error")}
        {onRetry && (
          <button onClick={onRetry} className="text-link">
            {t("retry")}
          </button>
        )}
      </div>
    </div>
  );
}
export function Notice({ children }) {
  return (
    <div className="notice">
      <CircleAlert size={18} />
      <span>{children}</span>
    </div>
  );
}
export function Modal({ title, description, children, onClose }) {
  const { t } = useLocale();
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent showCloseButton={false} className="sa-modal">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={t("close")}
        >
          <X size={20} />
        </button>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description || "SaqtauDr"}</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  );
}
export function ActionForm({
  title,
  description,
  children,
  onSubmit,
  onClose,
  submitLabel,
}) {
  const { t } = useLocale();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await onSubmit(new FormData(e.currentTarget));
      onClose();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal
      title={title}
      description={description}
      onClose={() => !busy && onClose()}
    >
      <form onSubmit={submit} className="form-stack">
        <fieldset disabled={busy}>{children}</fieldset>
        {error && <ErrorBox error={error} />}
        <div className="form-actions">
          <Btn variant="outline" disabled={busy} onClick={onClose}>
            {t("cancel")}
          </Btn>
          <Btn type="submit" disabled={busy}>
            {busy ? t("saving") : submitLabel || t("save")}
          </Btn>
        </div>
      </form>
    </Modal>
  );
}
export function Table({ headers, children }) {
  return (
    <div className="table-scroll">
      <table className="sa-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

