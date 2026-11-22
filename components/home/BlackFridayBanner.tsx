import { ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import background from "@/components/ui/GridBackground.module.css";
import styles from "./BlackFridayBanner.module.css";
import { blackFriday, blackFridayCopy, isBlackFridayActive } from "@/content/black-friday";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/routes";

export async function BlackFridayBanner({ locale }: { locale: Locale }) {
  await connection();
  if (!isBlackFridayActive()) return null;

  const copy = blackFridayCopy[locale];
  const contact = `${localizedPath("contact", locale)}?campaign=${blackFriday.id}#contact-form`;

  return (
    <section aria-labelledby="black-friday-title" className={`${background.grid} ${background.inverseGrid} bg-brand text-on-brand`}>
      <Container className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <p aria-hidden="true" className="border-r border-border-inverse pr-4 text-display leading-none font-bold tracking-tight text-accent sm:pr-6">
            <span className={styles.discount}>{blackFriday.discount}</span>
          </p>
          <div>
            <p className="text-small font-medium text-on-brand-muted">
              {blackFriday.name} <span aria-hidden="true">·</span>{" "}
              <span className="whitespace-nowrap">
                <time dateTime={blackFriday.startsOn}>{copy.start}</time>
                {"–"}
                <time dateTime={blackFriday.endsOn}>{copy.end}</time>
              </span>
            </p>
            <h2 id="black-friday-title" className="text-lg leading-snug font-bold sm:text-subheading">
              <span className="sr-only">{blackFriday.discount} </span>{copy.offer}
            </h2>
          </div>
        </div>
        <Button href={contact} variant="secondary" className="self-start focus-visible:outline-accent sm:shrink-0 sm:self-auto">
          {copy.action}<ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
        </Button>
      </Container>
    </section>
  );
}
