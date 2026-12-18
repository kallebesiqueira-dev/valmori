export const LANGS = ["it", "fr", "de", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const STRUCTURE_IDS = ["sagl", "sa", "holding", "private"] as const;
export type StructureId = (typeof STRUCTURE_IDS)[number];

export const CANTON_IDS = ["ti", "ge", "zh", "vs", "zg"] as const;
export type CantonId = (typeof CANTON_IDS)[number];

export const TIER_IDS = ["compact", "operating", "group"] as const;
export type TierId = (typeof TIER_IDS)[number];

export const MODULE_IDS = ["accounting", "tax", "payroll", "domicile"] as const;
export type ModuleId = (typeof MODULE_IDS)[number];

export const GALLERY_IDS = ["structure", "tax", "family", "offices"] as const;
export type GalleryId = (typeof GALLERY_IDS)[number];

export const WINDOW_IDS = ["consiglio", "colonnato", "studio"] as const;
export type WindowId = (typeof WINDOW_IDS)[number];

export type WindowCopy = {
  title: string;
  place: string;
  caption: string;
  alt: string;
};

export const NAV_IDS = ["ingresso", "studio", "mandati", "risultati", "contatto"] as const;
export type NavId = (typeof NAV_IDS)[number];

export const RESULT_IDS = ["private", "governance", "crossborder"] as const;
export type ResultId = (typeof RESULT_IDS)[number];

export const OFFICE_IDS = ["lugano", "zurich", "geneva"] as const;
export type OfficeId = (typeof OFFICE_IDS)[number];

export const MANDATE_IDS = ["wealth", "company", "tax"] as const;
export type MandateId = (typeof MANDATE_IDS)[number];

export type Fact = { value: string; label: string };

export type Metric = {
  value: string;
  label: string;
  count?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
};

export type ChapterCopy = {
  index: string;
  title: string;
  body: string;
  figure: string;
  figureLabel: string;
  places: string;
};

export type Copy = {
  meta: { title: string; description: string };
  heroAlt: string;
  heroCta: string;
  chapters: { facade: string; colonnade: string; studio: string };
  menu: string;
  nav: Record<NavId, string>;
  back: string;
  click: string;
  close: string;
  next: string;
  prev: string;
  langLabel: string;
  languages: Record<Lang, string>;
  line: string;
  openWindow: string;
  windows: Record<WindowId, WindowCopy>;
  items: {
    id: GalleryId;
    index: string;
    title: string;
    place: string;
    alt: string;
    facts: [Fact, Fact, Fact];
  }[];
  sim: {
    kicker: string;
    title: string;
    structure: string;
    canton: string;
    tier: string;
    modules: string;
    year: string;
    tax: string;
    capital: string;
    time: string;
    retainer: string;
    month: string;
    none: string;
    cta: string;
    lede: string;
    ref: string;
    steps: [string, string, string];
    structures: Record<StructureId, string>;
    cantons: Record<CantonId, string>;
    tiers: Record<TierId, string>;
    moduleLabels: Record<ModuleId, string>;
  };
  results: {
    kicker: string;
    title: string;
    lede: string;
    metrics: [{ value: string; label: string }, { value: string; label: string }, { value: string; label: string }];
    chapters: Record<ResultId, ChapterCopy>;
  };
  statement: { kicker: string; line1: string; line2: string; cta: string };
  consult: {
    title: string;
    name: string;
    email: string;
    submit: string;
    success: string;
    reset: string;
    errName: string;
    errEmail: string;
    brief: string;
    office: string;
    offices: Record<OfficeId, string>;
    mandate: string;
    mandates: Record<MandateId, string>;
  };
  footer: { legalName: string; rights: string; credit: string };
};
