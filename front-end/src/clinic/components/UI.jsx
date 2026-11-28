"use client";
import { useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LoaderCircle, CircleAlert, Inbox, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/src/ui/dialog";
import { Input } from "@/src/ui/input";
import { Badge as StatusBadge } from "@/src/ui/badge";
import {
  Table as DataTable,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
} from "@/src/ui/table";
import { Button } from "@/src/ui/button";
import { useLocale } from "@/src/common/locale/LocaleProvider";
export function Brand({ doctor = false, href = "/" }) {
  return (
    <Link
      data-brand
      className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-2xl font-semibold tracking-tight [&_b]:font-normal [&_b]:text-primary [&_img]:size-9"
      href={href}
    >
      <Image src="/logo.svg" alt="" width={36} height={36} />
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
      className={`min-h-11 whitespace-normal px-5 py-2.5 text-sm ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
}
export function Field({ label, error, children, id: providedId, ...props }) {
  const generatedId = useId();
  const id = providedId || generatedId;
  return (
    <label
      htmlFor={children ? undefined : id}
      className="grid content-start gap-2 text-sm"
    >
      <span className="font-medium">{label}</span>
      {children || (
        <Input
          id={id}
          {...props}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      )}
      {error && (
        <small id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </small>
      )}
    </label>
  );
}
export function Badge({ value, children }) {
  const { t } = useLocale();
  const variant = [
    "enrolled",
    "normal",
    "taken",
    "received",
    "active",
    "good",
  ].includes(value)
    ? "success"
    : ["critical", "intolerance", "skipped", "missed", "poor"].includes(value)
      ? "destructive"
      : [
            "high",
            "low",
            "repeat",
            "pending",
            "scheduled",
            "waiting",
            "consent_pending",
          ].includes(value)
        ? "warning"
        : "default";
  return (
    <StatusBadge variant={variant}>
      {children || t(value || "none")}
    </StatusBadge>
  );
}
export function Empty({ title, description, children }) {
  const { t } = useLocale();
  return (
    <div className="flex min-h-56 flex-col items-center justify-center gap-4 p-6 text-center text-muted-foreground [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-foreground [&_p]:max-w-sm [&_p]:text-sm">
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
    <div
      className="flex min-h-56 flex-col items-center justify-center gap-4 p-6 text-center text-muted-foreground [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-foreground [&_p]:max-w-sm [&_p]:text-sm"
      role="status"
    >
      <LoaderCircle className="animate-spin" />
      <p>{t("loading")}</p>
    </div>
  );
}
export function ErrorBox({ error, onRetry }) {
  const { t } = useLocale();
  return (
    <div
      className="my-4 flex items-start gap-3 rounded-xl border border-primary/15 bg-secondary/60 p-4 text-sm leading-relaxed text-primary [&_svg]:mt-0.5 [&_svg]:shrink-0 border-destructive/20 bg-destructive/5 text-destructive"
      role="alert"
    >
      <CircleAlert size={19} />
      <div>
        {t(error?.code || "error")}
        {onRetry && (
          <button
            onClick={onRetry}
            className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            {t("retry")}
          </button>
        )}
      </div>
    </div>
  );
}
export function Notice({ children }) {
  return (
    <div className="my-4 flex items-start gap-3 rounded-xl border border-primary/15 bg-secondary/60 p-4 text-sm leading-relaxed text-primary [&_svg]:mt-0.5 [&_svg]:shrink-0">
      <CircleAlert size={18} />
      <span>{children}</span>
    </div>
  );
}
export function Modal({ title, description, children, onClose }) {
  const { t } = useLocale();
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[90dvh] overflow-y-auto rounded-2xl bg-background p-6 sm:max-w-2xl sm:p-8 [&_[data-slot=dialog-title]]:pr-9 [&_[data-slot=dialog-title]]:text-2xl [&_[data-slot=dialog-title]]:leading-snug"
      >
        <button
          type="button"
          className="absolute right-4 top-4 grid size-10 place-items-center rounded-lg text-muted-foreground hover:bg-secondary"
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
      <form
        onSubmit={submit}
        className="grid gap-5 [&>fieldset]:grid [&>fieldset]:min-w-0 [&>fieldset]:gap-5"
      >
        <fieldset disabled={busy}>{children}</fieldset>
        {error && <ErrorBox error={error} />}
        <div className="mt-3 flex flex-wrap justify-end gap-3 border-t pt-5">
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
    <DataTable>
      <TableHeader>
        <TableRow>
          {headers.map((h, i) => (
            <TableHead key={i}>{h}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </DataTable>
  );
}
