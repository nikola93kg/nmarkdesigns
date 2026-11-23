import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SignOut, AdminLanguageSwitch } from "@/components/admin/SessionControls";
import { adminCopy } from "@/content/chatbot/admin-copy";
import { isLocale } from "@/lib/i18n";
import { requireOwner } from "@/lib/chatbot/admin/access";

export default async function PrivateLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  try { await requireOwner(); } catch { redirect(`/admin/${locale}/login/`); }
  const copy = adminCopy[locale];

  return (
    <>
      <a href="#admin-main" className="sr-only focus:not-sr-only focus:p-4">
        {copy.title}
      </a>
      <header className="bg-brand text-on-brand">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <Link
            href={`/admin/${locale}/`}
            className="inline-flex min-h-11 items-center gap-2.5 font-semibold text-on-brand transition-opacity hover:opacity-85"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-control bg-brand-hover text-accent">
              <LayoutGrid aria-hidden="true" className="size-4" />
            </span>
            <span>{copy.title}</span>
          </Link>
          <div className="flex items-center gap-4">
            <AdminLanguageSwitch locale={locale} />
            <SignOut locale={locale} />
          </div>
        </Container>
      </header>
      <Container>
        <main id="admin-main" tabIndex={-1} className="min-w-0 py-8 sm:py-12">
          {children}
        </main>
      </Container>
    </>
  );
}
