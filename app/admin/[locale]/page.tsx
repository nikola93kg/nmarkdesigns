import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, LayoutGrid, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { adminCopy } from "@/content/chatbot/admin-copy";
import { isLocale, locales } from "@/lib/i18n";

export default async function AdminPortal({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = adminCopy[locale];
  const { clientHub, passVault, aiAssistant } = copy.portalServices;

  const externalServices = [
    { key: "client-hub", href: "https://clients.nmarkdesigns.com", icon: Users, ...clientHub },
    { key: "pass-vault", href: "https://vault.nmarkdesigns.com", icon: ShieldCheck, ...passVault },
  ] as const;

  const cardClass =
    "group flex h-full w-full min-w-0 flex-col items-center rounded-card border border-white/55 bg-surface/85 p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_16px_40px_-18px_rgba(8,0,20,0.55)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-white hover:bg-surface/95 hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_20px_44px_-16px_rgba(17,0,36,0.65)]";

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-brand py-12 text-on-brand sm:py-16 [&_a:focus-visible]:outline-accent">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/login-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-left sm:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand/35 via-brand/20 to-brand/65" />
      </div>

      <Container className="relative z-10 w-full">
        <section
          aria-labelledby="admin-portal-title"
          className="mx-auto w-full max-w-4xl overflow-hidden rounded-card border border-white/15 bg-brand/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_28px_72px_-16px_rgba(8,0,20,0.85)] backdrop-blur-2xl backdrop-saturate-150"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/12 bg-white/[0.04] px-6 py-4 sm:px-8">
            <Link
              href={`/${locale}/`}
              className="inline-flex min-h-11 items-center text-on-brand transition-opacity hover:opacity-80"
            >
              <Image
                src="/logo/nmark-wordmark.png"
                alt="NMark Designs"
                width={785}
                height={234}
                sizes="128px"
                className="h-auto w-28 brightness-0 invert sm:w-32"
              />
            </Link>

            <nav aria-label={copy.language} className="inline-flex items-center rounded-control border border-white/15 bg-white/[0.06] p-0.5 text-small">
              {locales.map((targetLocale) => {
                const active = targetLocale === locale;
                return (
                  <Link
                    key={targetLocale}
                    href={`/admin/${targetLocale}/`}
                    lang={targetLocale}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-9 min-w-10 items-center justify-center rounded-[calc(var(--radius-control)-2px)] px-2.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-on-brand text-brand"
                        : "text-on-brand-muted hover:bg-white/10 hover:text-on-brand"
                    }`}
                  >
                    {targetLocale.toUpperCase()}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto inline-flex size-12 items-center justify-center rounded-card border border-white/15 bg-white/10 text-accent">
                <LayoutGrid aria-hidden="true" className="size-6" />
              </div>

              <h1 id="admin-portal-title" className="mt-4 text-2xl font-bold tracking-tight text-on-brand sm:text-3xl">
                {copy.title}
              </h1>
              <p className="mt-1.5 text-small font-medium text-accent" translate="no">
                nmarkdesigns.com/admin
              </p>
              <p className="mt-2 text-small leading-relaxed text-on-brand-muted sm:text-body">
                {copy.portalSubtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
              {externalServices.map(({ key, href, icon: Icon, name, description }) => (
                <article key={key} className="flex min-w-0">
                  <a
                    href={href}
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    <div className="inline-flex size-12 items-center justify-center rounded-control bg-accent-soft text-focus transition-colors group-hover:bg-brand group-hover:text-on-brand">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <h2 className="mt-4 text-body font-semibold text-brand">{name}</h2>
                    <p className="mt-2.5 flex-1 text-small leading-relaxed text-ink">
                      {description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-small font-semibold text-brand transition-colors group-hover:text-focus">
                      <span>{copy.openExternal}</span>
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="sr-only">({copy.externalLinkHint})</span>
                    </span>
                  </a>
                </article>
              ))}

              <article className="flex min-w-0">
                <Link
                  href={`/admin/${locale}/login/`}
                  className={cardClass}
                >
                  <div className="inline-flex size-12 items-center justify-center rounded-control bg-brand text-on-brand transition-colors group-hover:bg-focus">
                    <Bot aria-hidden="true" className="size-5" />
                  </div>
                  <h2 className="mt-4 text-body font-semibold text-brand">{aiAssistant.name}</h2>
                  <p className="mt-2.5 flex-1 text-small leading-relaxed text-ink">
                    {aiAssistant.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-small font-semibold text-brand transition-colors group-hover:text-focus">
                    <span>{copy.openAssistant}</span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </article>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/12 bg-white/[0.04] px-6 py-3.5 text-small sm:px-8">
            <Link
              href={`/${locale}/`}
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-on-brand-muted transition-colors hover:text-on-brand"
            >
              <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
              <span>{copy.backToSite}</span>
            </Link>
            <span className="text-xs font-medium text-on-brand-muted" translate="no">
              nmarkdesigns.com
            </span>
          </div>
        </section>
      </Container>
    </main>
  );
}
