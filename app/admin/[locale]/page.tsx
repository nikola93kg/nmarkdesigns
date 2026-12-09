import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { adminCopy } from "@/content/chatbot/admin-copy";
import { isLocale, locales } from "@/lib/i18n";

export default async function AdminPortal({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = adminCopy[locale];
  const { clientHub, passVault, aiAssistant } = copy.portalServices;

  const services = [
    {
      key: "client-hub",
      href: "https://clients.nmarkdesigns.com",
      host: "clients.nmarkdesigns.com",
      iconSrc: "/admin-portal/client-hub.webp",
      external: true,
      actionLabel: copy.openExternal,
      ...clientHub,
    },
    {
      key: "pass-vault",
      href: "https://vault.nmarkdesigns.com",
      host: "vault.nmarkdesigns.com",
      iconSrc: "/admin-portal/pass-vault.webp",
      external: true,
      actionLabel: copy.openExternal,
      ...passVault,
    },
    {
      key: "ai-assistant",
      href: `/admin/${locale}/login/`,
      host: "nmarkdesigns.com/admin",
      iconSrc: "/admin-portal/ai-assistant-admin.webp",
      external: false,
      actionLabel: copy.openAssistant,
      ...aiAssistant,
    },
  ] as const;

  const panelClass =
    "group relative flex min-h-[8.5rem] w-full items-center gap-5 overflow-hidden rounded-2xl border border-white/[0.11] bg-[#11101d]/82 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_18px_44px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#ab7eff]/55 hover:bg-[#19152b]/90 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_54px_-14px_rgba(124,58,237,0.45)] active:translate-y-0 sm:min-h-[10.5rem] sm:gap-7 sm:rounded-[1.25rem] sm:px-8 sm:py-7 xl:px-9 xl:py-8";

  return (
    <main className="relative grid min-h-dvh grid-rows-[auto_1fr_auto] overflow-hidden bg-[#07070c] text-white selection:bg-[#ab7eff]/30 selection:text-white [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#c4a3ff]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/admin-portal/portal-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07060d]/45 via-transparent to-[#06050b]/60" />

        <div className="relative grid h-full w-full lg:grid-cols-[40%_60%]">
          <div className="relative overflow-hidden bg-[#07060d]/30 lg:border-r lg:border-white/[0.10]">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_78%_70%_at_38%_46%,black_15%,transparent_80%)]" />
            <div className="absolute inset-y-0 right-0 hidden w-px bg-gradient-to-b from-transparent via-[#ab7eff]/45 to-transparent lg:block" />
          </div>

          <div className="relative hidden overflow-hidden bg-[#0a0913]/58 backdrop-blur-[2px] lg:block" />
        </div>
      </div>

      <header className="relative z-10 flex items-center justify-between gap-4 px-6 pt-6 sm:px-10 sm:pt-8 lg:px-12 lg:pt-9">
        <Link
          href={`/${locale}/`}
          className="inline-flex min-h-11 items-center text-white transition-opacity hover:opacity-80"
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

        <nav
          aria-label={copy.language}
          className="inline-flex items-center rounded-lg border border-white/[0.10] bg-[#13131d]/90 p-1 text-small backdrop-blur-md"
        >
          {locales.map((targetLocale) => {
            const active = targetLocale === locale;
            return (
              <Link
                key={targetLocale}
                href={`/admin/${targetLocale}/`}
                lang={targetLocale}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-9 min-w-10 items-center justify-center rounded-md px-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-white text-[#0b0a12] shadow-sm"
                    : "text-[#b4aec4] hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {targetLocale.toUpperCase()}
              </Link>
            );
          })}
        </nav>
      </header>

      <div className="relative z-10 grid w-full items-center lg:grid-cols-[40%_60%]">
        <div className="px-6 pt-8 pb-8 sm:px-10 lg:px-10 lg:py-12 xl:px-14">
          <div className="mx-auto flex w-full max-w-[28rem] flex-col items-center text-center">
            <div className="relative inline-flex">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#7c3aed]/28 blur-3xl"
              />
              <Image
                src="/admin-portal/admin-portal.webp"
                alt=""
                width={1254}
                height={1254}
                priority
                sizes="(min-width: 1280px) 288px, (min-width: 640px) 240px, 192px"
                className="relative size-48 object-contain drop-shadow-[0_20px_48px_rgba(139,92,246,0.52)] sm:size-60 xl:size-72"
              />
            </div>

            <h1
              id="admin-portal-title"
              className="mt-2 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:mt-3 sm:text-4xl lg:text-[2.75rem] xl:text-[3.125rem]"
            >
              {copy.title}
            </h1>

            <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-[#c4bed6]">
              {copy.portalSubtitle}
            </p>
          </div>
        </div>

        <div className="px-6 pt-2 pb-10 sm:px-10 lg:px-10 lg:py-12 xl:px-14">
          <section
            aria-labelledby="admin-portal-title"
            className="mx-auto w-full max-w-[46rem] space-y-4 sm:space-y-5 lg:mr-auto lg:ml-6 xl:ml-10"
          >
            {services.map(({ key, href, host, iconSrc, external, actionLabel, name, description }) => {
              const ArrowIcon = external ? ArrowUpRight : ArrowRight;
              const content = (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(320px_circle_at_12%_50%,rgba(139,92,246,0.18),transparent_70%)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  <Image
                    src={iconSrc}
                    alt=""
                    width={1254}
                    height={1254}
                    sizes="(min-width: 1280px) 112px, (min-width: 640px) 96px, 80px"
                    className="relative z-10 size-20 shrink-0 object-contain drop-shadow-[0_10px_24px_rgba(124,58,237,0.38)] transition-transform duration-200 group-hover:scale-105 sm:size-24 xl:size-28"
                  />

                  <div className="relative z-10 min-w-0 flex-1">
                    <h2 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-[1.4rem]">
                      {name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#c4bed6] sm:text-base">
                      {description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#c4a3ff] sm:hidden">
                      <span>{actionLabel}</span>
                      <ArrowIcon aria-hidden="true" className="size-4 shrink-0" />
                    </span>
                    <p className="mt-3 hidden text-xs font-medium text-[#a8a0be] sm:block sm:text-[0.8125rem]" translate="no">
                      {host}
                    </p>
                  </div>

                  <span className="relative z-10 hidden shrink-0 items-center gap-2 rounded-xl border border-white/[0.11] bg-white/[0.05] px-4.5 py-2.5 text-sm font-semibold text-[#e6e1f2] transition-all duration-200 group-hover:border-[#ab7eff]/55 group-hover:bg-[#ab7eff]/20 group-hover:text-white sm:inline-flex">
                    <span>{actionLabel}</span>
                    <ArrowIcon
                      aria-hidden="true"
                      className={`size-4 shrink-0 transition-transform duration-200 ${
                        external
                          ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          : "group-hover:translate-x-0.5"
                      }`}
                    />
                  </span>

                  {external && <span className="sr-only">({copy.externalLinkHint})</span>}
                </>
              );

              return (
                <article key={key}>
                  {external ? (
                    <a href={href} rel="noopener noreferrer" className={panelClass}>
                      {content}
                    </a>
                  ) : (
                    <Link href={href} className={panelClass}>
                      {content}
                    </Link>
                  )}
                </article>
              );
            })}
          </section>
        </div>
      </div>

      <footer className="relative z-10 flex items-center justify-between gap-4 border-t border-white/[0.07] px-6 py-5 sm:px-10 lg:border-t-0 lg:px-12 lg:pb-8">
        <Link
          href={`/${locale}/`}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#c4bed6] transition-colors hover:text-white"
        >
          <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
          <span>{copy.backToSite}</span>
        </Link>
        <span className="text-xs font-medium text-[#c4bed6]" translate="no">
          nmarkdesigns.com
        </span>
      </footer>
    </main>
  );
}
