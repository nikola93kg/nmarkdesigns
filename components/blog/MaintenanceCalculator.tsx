"use client";

import { useId, useState } from "react";
import { getCarePlanMarketPrice, pricingCurrency } from "@/content/pricing";
import { localeSettings, type Locale } from "@/lib/i18n";

const labels = {
  sr: {
    title: "Vaš budžet za 12 meseci",
    hint: "Zamenite iznose iz primera svojim cenama. Prazna polja računaju se kao nula.",
    care: "Održavanje mesečno",
    hosting: "Hosting godišnje",
    domain: "Obnova domena godišnje",
    other: "Licence, mejl i ostalo godišnje",
    reset: "Vrati primer",
    total: "Ukupno za 12 meseci",
    invalid: "Unesite iznos poput 12,50 bez znaka valute i separatora hiljada.",
    check: "Proverite unos",
  },
  en: {
    title: "Your 12-month budget",
    hint: "Replace the example amounts with your own costs. Blank fields count as zero.",
    care: "Monthly maintenance",
    hosting: "Annual hosting",
    domain: "Annual domain renewal",
    other: "Annual licenses, email and extras",
    reset: "Reset example",
    total: "Total for 12 months",
    invalid: "Enter an amount like 12.50 without a currency symbol or thousands separators.",
    check: "Check your entries",
  },
} as const;

const fields = ["care", "hosting", "domain", "other"] as const;

// Accept either decimal mark on mobile keyboards. Add whole cents to keep renewals exact.
function cents(raw: string) {
  const amount = raw.trim();
  if (!amount) return 0;
  if (!/^\d{1,9}([.,]\d{0,2})?$/.test(amount)) return NaN;
  return Math.round(Number(amount.replace(",", ".")) * 100);
}

export function MaintenanceCalculator({ locale }: { locale: Locale }) {
  const id = useId();
  const copy = labels[locale];
  const currency = pricingCurrency(locale);
  const example = {
    care: String(getCarePlanMarketPrice("basic-care", locale)),
    hosting: String(getCarePlanMarketPrice("hosting", locale)),
    domain: "",
    other: "",
  };
  const [values, setValues] = useState(example);
  const total = fields.reduce((sum, key) => sum + cents(values[key]) * (key === "care" ? 12 : 1), 0);
  const formatted = Number.isNaN(total) ? copy.check : new Intl.NumberFormat(localeSettings[locale].dateTime, {
    style: "currency",
    currency,
    minimumFractionDigits: total % 100 ? 2 : 0,
  }).format(total / 100);

  return (
    <fieldset className="mt-8 min-w-0 rounded-card border border-border bg-surface-muted [@media(scripting:none)]:hidden">
      <legend className="sr-only">{copy.title}</legend>
      <div className="px-4 py-5 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <strong className="text-brand">{copy.title}</strong>
          <button
            type="button"
            className="min-h-11 text-small font-semibold text-focus underline underline-offset-4"
            onClick={() => setValues(example)}
          >
            {copy.reset}
          </button>
        </div>
        <div className="mb-3 text-small text-muted" id={`${id}-hint`}>{copy.hint}</div>
        {fields.map((key) => {
          const invalid = Number.isNaN(cents(values[key]));
          const inputId = `${id}-${key}`;
          return (
            <div key={key} className="grid grid-cols-[1fr_minmax(7rem,32%)] items-center gap-x-3 border-t border-border py-3">
              <label htmlFor={inputId} className="text-small font-medium sm:text-body">
                {copy[key]} <span className="sr-only">({currency})</span>
              </label>
              <div className="relative">
                <input
                  id={inputId}
                  inputMode="decimal"
                  autoComplete="off"
                  value={values[key]}
                  placeholder="0"
                  onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? `${inputId}-error` : `${id}-hint`}
                  className="min-h-11 w-full rounded-control border border-muted bg-surface pr-12 pl-2 text-right text-brand tabular-nums aria-invalid:border-focus"
                />
                <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-small text-muted">{currency}</span>
              </div>
              {invalid && <span className="col-span-full mt-2 text-small font-semibold text-focus" id={`${inputId}-error`}>{copy.invalid}</span>}
            </div>
          );
        })}
      </div>
      <output className="flex flex-wrap items-center justify-between gap-x-4 rounded-b-card bg-brand px-4 py-5 text-on-brand sm:px-7" aria-live="polite" aria-atomic="true">
        <span>{copy.total}</span>
        <strong className="text-subheading tabular-nums">{formatted}</strong>
      </output>
    </fieldset>
  );
}
