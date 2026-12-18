import type { CantonId, Lang, ModuleId, StructureId, TierId } from "@/lib/types";

export type Selection = {
  structure: StructureId;
  canton: CantonId;
  tier: TierId;
  modules: ModuleId[];
};

export const initialSelection: Selection = {
  structure: "sagl",
  canton: "ti",
  tier: "operating",
  modules: ["accounting"],
};

/**
 * Indicative combined effective corporate income tax, tax year 2026,
 * federal + cantonal + communal, on profit before tax.
 * Low/high spans published capital-city and low-commune figures
 * (FTA calculator as compiled for 2026; Valais also reflects progression
 * between CHF 100k and CHF 1m at Sion). Not a ruling and not an offer.
 */
const TAX: Record<CantonId, { low: number; high: number }> = {
  zg: { low: 11.6, high: 11.8 },
  ge: { low: 14.3, high: 14.7 },
  vs: { low: 11.9, high: 15.7 },
  ti: { low: 14.6, high: 16.1 },
  zh: { low: 17.1, high: 19.5 },
};

const CAPITAL: Record<StructureId, { min: number; paid: number }> = {
  sagl: { min: 20000, paid: 20000 },
  sa: { min: 100000, paid: 50000 },
  holding: { min: 100000, paid: 100000 },
  private: { min: 0, paid: 0 },
};

const WEEKS: Record<StructureId, { min: number; max: number }> = {
  sagl: { min: 3, max: 5 },
  sa: { min: 4, max: 7 },
  holding: { min: 6, max: 10 },
  private: { min: 8, max: 16 },
};

const CANTON_EXTRA_WEEKS: Record<CantonId, number> = {
  ti: 0,
  ge: 1,
  zh: 1,
  vs: 0,
  zg: 0,
};

const BASE_RETAINER: Record<StructureId, Record<TierId, number>> = {
  sagl: { compact: 950, operating: 1850, group: 3600 },
  sa: { compact: 1450, operating: 2700, group: 4900 },
  holding: { compact: 2400, operating: 4500, group: 7800 },
  private: { compact: 1650, operating: 2900, group: 5400 },
};

const MODULE_FEE: Record<ModuleId, Record<TierId, number>> = {
  accounting: { compact: 450, operating: 900, group: 1650 },
  tax: { compact: 380, operating: 750, group: 1450 },
  payroll: { compact: 320, operating: 680, group: 1280 },
  domicile: { compact: 220, operating: 280, group: 420 },
};

const LOCALE: Record<Lang, string> = {
  it: "it-CH",
  fr: "fr-CH",
  de: "de-CH",
  en: "en-CH",
};

export type Quote = {
  taxLow: number;
  taxHigh: number;
  capitalMin: number;
  capitalPaid: number;
  weeksMin: number;
  weeksMax: number;
  retainer: number;
};

export function quote(selection: Selection): Quote {
  const tax = TAX[selection.canton];
  const capital = CAPITAL[selection.structure];
  const weeks = WEEKS[selection.structure];
  const extra = selection.structure === "private" ? 0 : CANTON_EXTRA_WEEKS[selection.canton];
  const modules = selection.modules.reduce((sum, id) => sum + MODULE_FEE[id][selection.tier], 0);
  return {
    taxLow: tax.low,
    taxHigh: tax.high,
    capitalMin: capital.min,
    capitalPaid: capital.paid,
    weeksMin: weeks.min,
    weeksMax: weeks.max + extra,
    retainer: BASE_RETAINER[selection.structure][selection.tier] + modules,
  };
}

export function formatChf(value: number, lang: Lang): string {
  return new Intl.NumberFormat(LOCALE[lang], {
    style: "currency",
    currency: "CHF",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPctRange(low: number, high: number, lang: Lang): string {
  const decimal = lang === "en" ? "." : ",";
  const suffix = lang === "fr" || lang === "de" ? " %" : "%";
  const text = (value: number) => value.toFixed(1).replace(".", decimal);
  return `${text(low)}–${text(high)}${suffix}`;
}

export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}

export function toggleModule(modules: ModuleId[], id: ModuleId): ModuleId[] {
  return modules.includes(id) ? modules.filter((item) => item !== id) : [...modules, id];
}
