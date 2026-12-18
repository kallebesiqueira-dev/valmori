"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { COPY } from "@/lib/copy";
import { LANGS, type Lang } from "@/lib/types";

const STORAGE_KEY = "valmori-lang";

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  copy: (typeof COPY)["it"];
};

const I18nContext = createContext<I18nValue | null>(null);

function parseLang(value: string | null): Lang | null {
  if (!value) return null;
  return LANGS.find((lang) => lang === value) ?? null;
}

function persist(lang: Lang) {
  document.documentElement.lang = lang;
  document.title = COPY[lang].meta.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", COPY[lang].meta.description);
  window.localStorage.setItem(STORAGE_KEY, lang);
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(null, "", next);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("it");

  useEffect(() => {
    const query = parseLang(new URLSearchParams(window.location.search).get("lang"));
    const stored = parseLang(window.localStorage.getItem(STORAGE_KEY));
    const next = query ?? stored ?? "it";
    persist(next);
    setLangState(next);
  }, []);

  const setLang = useCallback((next: Lang) => {
    persist(next);
    setLangState(next);
  }, []);

  const value = useMemo<I18nValue>(() => ({ lang, setLang, copy: COPY[lang] }), [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return value;
}
