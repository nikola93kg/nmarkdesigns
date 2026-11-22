import type { Localized } from "@/lib/i18n";

export const blackFriday = {
  id: "black-friday",
  name: "Black Friday",
  discount: "20%",
  startsOn: "2026-11-23",
  endsOn: "2026-11-30",
  // Midnight boundaries in Europe/Belgrade.
  startsAt: Date.parse("2026-11-23T00:00:00+01:00"),
  endsBefore: Date.parse("2026-12-01T00:00:00+01:00"),
} as const;

export function isBlackFridayActive(now = Date.now()) {
  return now >= blackFriday.startsAt && now < blackFriday.endsBefore;
}

export const blackFridayCopy = {
  sr: {
    offer: "popusta na sve usluge",
    start: "23.",
    end: "30. novembar",
    action: "Zatražite Black Friday ponudu",
    message: "Pozdrav Nikola, zanima me Black Friday ponuda za sledeću uslugu: ",
  },
  en: {
    offer: "off all services",
    start: "Nov 23",
    end: "30",
    action: "Request a Black Friday quote",
    message: "Hi Nikola, I’d like a Black Friday quote for the following service: ",
  },
} satisfies Localized<{ offer: string; start: string; end: string; action: string; message: string }>;
