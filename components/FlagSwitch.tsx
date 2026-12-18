"use client";

import { useEffect, useRef, useState } from "react";
import { Flag } from "@/components/flags";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import { LANGS, type Lang } from "@/lib/types";

export function FlagSwitch() {
  const { lang, setLang, copy } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !panel.current) return;
    if (reducedMotion()) {
      gsap.set(panel.current, { autoAlpha: 1, y: 0, scale: 1 });
      return;
    }
    const tween = gsap.fromTo(
      panel.current,
      { autoAlpha: 0, y: -8, scale: 0.96 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  function choose(next: Lang) {
    setLang(next);
    setOpen(false);
  }

  return (
    <div className="flag-switch" ref={root}>
      <button
        type="button"
        className="flag-btn"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`${copy.langLabel}: ${copy.languages[lang]}`}
        onClick={() => setOpen((value) => !value)}
      >
        <Flag lang={lang} className="flag-svg" />
        <span>{lang.toUpperCase()}</span>
      </button>
      {open ? (
        <div className="flag-pop" role="menu" ref={panel}>
          {LANGS.map((id) => (
            <button
              key={id}
              type="button"
              role="menuitem"
              className="flag-opt"
              aria-current={id === lang ? "true" : undefined}
              onClick={() => choose(id)}
            >
              <Flag lang={id} className="flag-svg" />
              <span>{copy.languages[id]}</span>
              <b>{id.toUpperCase()}</b>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
