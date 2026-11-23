"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { adminCopy } from "@/content/chatbot/admin-copy";
import type { Locale } from "@/lib/i18n";

async function action(name: string, values: Record<string, string>) {
  const csrf = await fetch("/api/auth/csrf/", { cache: "no-store" });
  const { csrfToken } = await csrf.json() as { csrfToken: string };
  if (!csrf.ok || !csrfToken) throw new Error("AUTH_FAILED");
  const response = await fetch(`/api/auth/${name}/`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "X-Auth-Return-Redirect": "1" }, body: new URLSearchParams({ ...values, csrfToken }) });
  const data = await response.json() as { url?: string };
  if (!response.ok || !data.url || new URL(data.url, window.location.origin).searchParams.has("error")) throw new Error("AUTH_FAILED");
  return data.url;
}
export function LoginForm({ locale, initialSent, initialError }: { locale: Locale; initialSent: boolean; initialError: boolean }) {
  const copy = adminCopy[locale]; const [state, setState] = useState<"idle" | "busy" | "sent" | "error">(initialSent ? "sent" : initialError ? "error" : "idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (state === "busy") return;
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim(); setState("busy");
    try { await action("signin/nodemailer", { email, callbackUrl: `/admin/${locale}/ai-assistant/` }); setState("sent"); }
    catch { setState("error"); }
  }
  return <form onSubmit={(event) => void submit(event)} className="mt-6 space-y-5">
    <div className="space-y-2">
      <label className="block text-small font-semibold text-brand" htmlFor="admin-email">{copy.email}</label>
      <div className="relative">
        <Mail aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
        <input id="admin-email" name="email" type="email" required autoComplete="email" maxLength={254} placeholder={copy.emailPlaceholder} className="min-h-12 w-full rounded-control border border-border bg-surface-muted py-2.5 pr-3.5 pl-10 text-body text-brand placeholder:text-muted/75 transition-colors focus:border-focus focus:bg-surface" />
      </div>
    </div>
    <Button type="submit" disabled={state === "busy"} className="w-full">
      <span>{state === "busy" ? copy.loading : copy.sendLink}</span>
      <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </Button>
    {state === "sent" && <p role="status" className="rounded-control border border-focus/25 bg-accent-soft px-4 py-3 text-small font-medium text-brand">{copy.sent}</p>}
    {state === "error" && <p role="alert" className="rounded-control border border-brand/25 bg-surface-muted px-4 py-3 text-small font-medium text-brand">{copy.error}</p>}
  </form>;
}
export function SignOut({ locale }: { locale: Locale }) {
  const [busy, setBusy] = useState(false); const [error, setError] = useState(false); const copy = adminCopy[locale];
  return <div className="flex items-center gap-3"><button disabled={busy} className="inline-flex min-h-11 items-center text-small font-medium text-on-brand underline underline-offset-4 transition-colors hover:text-accent disabled:opacity-50" onClick={async () => { setBusy(true); try { await action("signout", { callbackUrl: `/admin/${locale}/login/` }); window.location.replace(`${window.location.origin}/admin/${locale}/login/`); } catch { setError(true); setBusy(false); } }}>{busy ? copy.loading : copy.signOut}</button>{error && <p role="alert" className="text-small text-on-brand">{copy.error}</p>}</div>;
}

export function AdminLanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname(); const target = locale === "sr" ? "en" : "sr";
  return (
    <Link
      href={pathname.replace(/^\/admin\/(sr|en)(\/|$)/, `/admin/${target}$2`)}
      aria-label={adminCopy[locale].language}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control border border-border-inverse px-3 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-hover"
    >
      {target.toUpperCase()}
    </Link>
  );
}

export function AiAssistantNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const copy = adminCopy[locale];
  const base = `/admin/${locale}/ai-assistant/`;
  const items = [
    { href: base, label: copy.overview, active: pathname === base || pathname === base.slice(0, -1) },
    { href: `${base}conversations/`, label: copy.conversations, active: pathname.startsWith(`${base}conversations`) },
    { href: `${base}leads/`, label: copy.leads, active: pathname.startsWith(`${base}leads`) },
  ];

  return (
    <nav aria-label={copy.aiAssistantTitle} className="flex flex-wrap gap-x-6 border-b border-border text-small font-semibold">
      {items.map(({ href, label, active }) => (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          className={`inline-flex min-h-11 items-center border-b-2 py-3 transition-colors ${
            active
              ? "border-brand text-brand"
              : "border-transparent text-muted hover:border-border hover:text-brand"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
