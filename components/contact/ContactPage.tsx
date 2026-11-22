import { Mail, MessageCircle, Phone } from "lucide-react";
import { ContactDirectLink } from "@/components/layout/ContactDirectLink";
import { submitContact } from "@/app/[locale]/[page]/actions";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import background from "@/components/ui/GridBackground.module.css";
import { blackFridayCopy, isBlackFridayActive } from "@/content/black-friday";
import type { Dictionary } from "@/content/i18n/types";
import { site } from "@/content/site";
import { contactDelivery } from "@/lib/contact-delivery";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/routes";

export function ContactPage({ locale, copy }: { locale: Locale; copy: Dictionary["contact"] }) {
  const methods = [
    { label: copy.details.email, value: site.email, href: `mailto:${site.email}`, icon: Mail, method: "email" as const },
    { label: copy.details.phone, value: site.phone.label, href: site.phone.href, icon: Phone, method: "phone" as const },
    { label: copy.details.whatsapp, value: site.phone.label, href: site.whatsappUrl, icon: MessageCircle, method: "whatsapp" as const },
  ];

  return (
    <>
      <section aria-labelledby="contact-title" className={`${background.grid} ${background.inverseGrid} bg-brand py-12 text-on-brand md:py-16 lg:py-20`}>
        <Container className="grid gap-6 text-center lg:grid-cols-2 lg:items-end lg:gap-12 lg:text-left">
          <div>
            <p className="mb-4 text-small font-medium text-on-brand-muted">{copy.intro.eyebrow}</p>
            <h1 id="contact-title" className="text-display font-bold">{copy.intro.title}</h1>
          </div>
          <div>
            <p className="mx-auto max-w-lg text-pretty text-on-brand-muted lg:mx-0">{copy.intro.description}</p>
            <Button href="#contact-form" variant="secondary" className="mt-6">{copy.intro.primaryAction}</Button>
          </div>
        </Container>
      </section>
      <Container className="grid gap-12 py-section text-center lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:text-left">
        <div className="min-w-0 lg:order-2">
          <ContactForm
            key={locale}
            copy={copy.form}
            action={submitContact.bind(null, locale)}
            permalink={localizedPath("contact", locale)}
            deliveryAvailable={contactDelivery.isAvailable()}
            blackFridayMessage={isBlackFridayActive() ? blackFridayCopy[locale].message : undefined}
          />
        </div>
        <section aria-labelledby="contact-details-title" className="lg:order-1">
          <h2 id="contact-details-title" className="text-subheading font-bold">{copy.details.title}</h2>
          <p className="mx-auto mt-4 max-w-sm text-pretty text-muted lg:mx-0">{copy.details.description}</p>
          <address className="mt-8 not-italic">
            <ul className="divide-y divide-border border-y border-border">
              {methods.map(({ label, value, href, icon: Icon, method }) => (
                <li key={href}>
                  <ContactDirectLink
                    href={href}
                    method={method}
                    location="contact_page"
                    locale={locale}
                    className="group flex min-h-12 flex-col items-center gap-2 py-5 text-center text-brand lg:flex-row lg:items-start lg:gap-4 lg:text-left"
                  >
                    <Icon size={20} className="shrink-0 lg:mt-1" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-small text-muted">{label}</span>
                      <span className="mt-1 block break-words font-medium underline-offset-4 group-hover:underline">{value}</span>
                    </span>
                  </ContactDirectLink>
                </li>
              ))}
            </ul>
          </address>
        </section>
      </Container>
    </>
  );
}
