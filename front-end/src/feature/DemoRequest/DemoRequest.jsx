"use client";
import { privacyHref } from "@/src/feature/Privacy/links";
import { useState } from "react";
import { Check, CheckCircle2, Mail, LoaderCircle } from "lucide-react";
import { Button } from "@/src/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/src/ui/dialog";
import { Input } from "@/src/ui/input";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
import { demoSchema } from "@/src/feature/DemoRequest/demoSchema";
import { requestDemo } from "@/src/utils/api";
export default function DemoForm({ c, locale }) {
  const { demoOpen, setDemoOpen } = useSiteStore();
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const form = new FormData(e.currentTarget);
    const data = {
      firstName: form.get("firstName"),
      lastName: form.get("lastName"),
      email: form.get("email"),
      consent: form.get("consent") === "on",
      locale,
      website: form.get("website"),
    };
    const valid = demoSchema.safeParse(data);
    if (!valid.success) {
      setError(c.invalid);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      await requestDemo(valid.data);
      setStatus("success");
    } catch {
      setStatus("error");
      setError(c.formError);
    }
  }
  return (
    <Dialog
      open={demoOpen}
      onOpenChange={(open) => {
        setDemoOpen(open);
        if (!open) {
          setStatus("idle");
          setError("");
        }
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl bg-background p-6 sm:p-8">
        <div className="grid size-12 place-items-center rounded-xl bg-secondary text-primary">
          {status === "success" ? <CheckCircle2 /> : <Mail />}
        </div>
        <DialogTitle>
          {status === "success" ? c.success : c.formTitle}
        </DialogTitle>
        <DialogDescription>
          {status === "success" ? c.successText : c.formDesc}
        </DialogDescription>
        {status === "success" ? (
          <Button
            className="min-h-11 px-5 py-2.5 text-sm"
            onClick={() => setDemoOpen(false)}
          >
            {c.done}
            <Check />
          </Button>
        ) : (
          <form
            onSubmit={submit}
            className="grid gap-5 [&_label]:grid [&_label]:gap-2 [&_label]:text-sm"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label htmlFor="firstName">
                {c.firstName}
                <Input
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  maxLength={80}
                  required
                  disabled={status === "sending"}
                />
              </label>
              <label htmlFor="lastName">
                {c.lastName}
                <Input
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  maxLength={80}
                  required
                  disabled={status === "sending"}
                />
              </label>
            </div>
            <label htmlFor="email">
              {c.email}
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                maxLength={254}
                required
                disabled={status === "sending"}
              />
            </label>
            <div
              className="pointer-events-none absolute -left-[10000px] opacity-0"
              aria-hidden="true"
            >
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="!flex items-start gap-3 text-sm leading-relaxed text-muted-foreground [&_input]:mt-1 [&_input]:size-4 [&_input]:shrink-0 [&_input]:accent-primary">
              <input
                type="checkbox"
                name="consent"
                required
                disabled={status === "sending"}
              />
              <span>{c.consent}</span>
            </label>
            <a
              href={privacyHref(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary underline underline-offset-4"
            >
              {c.privacy}
            </a>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button
              type="submit"
              className="min-h-11 px-5 py-2.5 text-sm w-full"
              disabled={status === "sending"}
            >
              {status === "sending" ? c.sending : c.submit}
              {status === "sending" ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <Mail />
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
