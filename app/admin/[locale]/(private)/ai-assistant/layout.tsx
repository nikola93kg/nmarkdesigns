import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bot } from "lucide-react";
import { AiAssistantNav } from "@/components/admin/SessionControls";
import { adminCopy } from "@/content/chatbot/admin-copy";
import { isLocale } from "@/lib/i18n";

export default async function AiAssistantLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = adminCopy[locale];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/admin/${locale}/`}
            className="inline-flex min-h-11 items-center gap-1.5 text-small font-medium text-muted transition-colors hover:text-brand"
          >
            <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
            <span>{copy.backToPortal}</span>
          </Link>
          <span aria-hidden="true" className="text-border">/</span>
          <span className="inline-flex items-center gap-2 rounded-control bg-accent-soft px-3 py-1 text-small font-semibold text-brand">
            <Bot aria-hidden="true" className="size-4 text-focus" />
            <span>{copy.aiAssistantTitle}</span>
          </span>
        </div>
      </div>
      <AiAssistantNav locale={locale} />
      <div className="pt-8">{children}</div>
    </div>
  );
}
