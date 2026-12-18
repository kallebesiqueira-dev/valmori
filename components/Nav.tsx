"use client";

import { useEffect, useRef, useState } from "react";
import { FlagSwitch } from "@/components/FlagSwitch";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import { glideToId } from "@/lib/scroll";
import { NAV_IDS, type NavId } from "@/lib/types";

const CLOSE_MS = 180;

function hoverNav() {
  return window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
}

function go(id: NavId) {
  switch (id) {
    case "ingresso":
      window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
      return;
    case "studio":
    case "mandati":
    case "risultati":
    case "contatto":
      glideToId(id);
      return;
    default: {
      const neverId: never = id;
      return neverId;
    }
  }
}

export function Nav() {
  const { copy } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavId>("ingresso");
  const rootRef = useRef<HTMLElement>(null);
  const timer = useRef<number | null>(null);

  function clearTimer() {
    if (timer.current != null) window.clearTimeout(timer.current);
    timer.current = null;
  }

  function show() {
    clearTimer();
    setOpen(true);
  }

  function hideSoon() {
    if (!hoverNav()) return;
    clearTimer();
    timer.current = window.setTimeout(() => setOpen(false), CLOSE_MS);
  }

  function enter() {
    if (!hoverNav()) return;
    show();
  }

  function onCue() {
    if (!hoverNav()) {
      clearTimer();
      setOpen((value) => !value);
      return;
    }
    show();
  }

  useEffect(() => () => clearTimer(), []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.scrollY + 110;
      let next: NavId = "ingresso";
      for (const id of NAV_IDS) {
        if (id === "ingresso") continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) next = id;
      }
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      className="nav"
      data-open={open ? "true" : "false"}
      ref={rootRef}
      onMouseEnter={enter}
      onMouseLeave={hideSoon}
    >
      <button type="button" className="mark nav-mark" onClick={() => go("ingresso")}>
        VALMORI®
      </button>
      <button
        type="button"
        className="nav-cue"
        aria-expanded={open}
        aria-label={copy.menu}
        onClick={onCue}
      >
        {copy.nav[active]}
      </button>
      <div className="nav-slot" inert={open ? undefined : true}>
        <nav className="nav-links" aria-label={copy.menu}>
          {NAV_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className="nav-link"
              aria-current={id === active ? "true" : undefined}
              onClick={() => {
                setOpen(false);
                go(id);
              }}
            >
              {copy.nav[id]}
            </button>
          ))}
        </nav>
      </div>
      <FlagSwitch />
    </header>
  );
}
