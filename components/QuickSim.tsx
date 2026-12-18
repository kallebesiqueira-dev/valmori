"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import { formatChf, formatPctRange, quote, toggleModule, type Selection } from "@/lib/quote";
import {
  CANTON_IDS,
  MODULE_IDS,
  STRUCTURE_IDS,
  TIER_IDS,
  type CantonId,
  type ModuleId,
  type StructureId,
  type TierId,
} from "@/lib/types";

type QuickSimProps = {
  selection: Selection;
  onChange: (selection: Selection) => void;
  onConsult: () => void;
};

type Choice = { id: string; label: string };

function Strip({
  index,
  label,
  value,
  choices,
  onPick,
}: {
  index: string;
  label: string;
  value: string;
  choices: Choice[];
  onPick: (id: string) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = row.current;
    const mark = marker.current;
    const current = root?.querySelector<HTMLElement>("[aria-checked='true']");
    if (!root || !mark || !current) return;
    const x = current.offsetLeft;
    const width = current.offsetWidth;
    if (reducedMotion()) {
      gsap.set(mark, { x, width });
      return;
    }
    gsap.to(mark, { x, width, duration: 0.45, ease: "power3.out", overwrite: "auto" });
  }, [value, label]);

  return (
    <div className="strip">
      <p className="strip-index">
        {index} / {label}
      </p>
      <div className="strip-choices" role="radiogroup" aria-label={label} ref={row}>
        <span className="strip-indicator" ref={marker} aria-hidden="true" />
        {choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            role="radio"
            aria-checked={value === choice.id}
            className="strip-choice"
            onClick={() => onPick(choice.id)}
          >
            {choice.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function QuickSim({ selection, onChange, onConsult }: QuickSimProps) {
  const { copy, lang } = useI18n();
  const root = useRef<HTMLElement>(null);
  const plate = useRef<HTMLElement>(null);
  const line = useRef<HTMLElement>(null);
  const taxRef = useRef<HTMLElement>(null);
  const capitalRef = useRef<HTMLElement>(null);
  const timeRef = useRef<HTMLElement>(null);
  const feeRef = useRef<HTMLElement>(null);
  const result = quote(selection);
  const text = copy.sim;
  const figureKey = `${selection.structure}-${selection.canton}-${selection.tier}-${selection.modules.join(",")}-${lang}`;
  const prior = useRef({
    key: "",
    taxLow: result.taxLow,
    taxHigh: result.taxHigh,
    capital: result.capitalMin,
    weeksMin: result.weeksMin,
    weeksMax: result.weeksMax,
    retainer: result.retainer,
  });

  useEffect(() => {
    const section = root.current;
    const card = plate.current;
    const rule = line.current;
    if (!section || !card || !rule || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { rotateX: 12, y: 36, autoAlpha: 0.82 },
        {
          rotateX: 0,
          y: 0,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "top 78%", scrub: 0.55 },
        },
      );
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: { trigger: card, start: "top 70%", end: "top 42%", scrub: 0.5 },
        },
      );
    }, section);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const tax = taxRef.current;
    const capital = capitalRef.current;
    const time = timeRef.current;
    const fee = feeRef.current;
    if (!tax || !capital || !time || !fee) return;

    const write = (values: {
      taxLow: number;
      taxHigh: number;
      capital: number;
      weeksMin: number;
      weeksMax: number;
      retainer: number;
    }) => {
      tax.textContent = formatPctRange(values.taxLow, values.taxHigh, lang);
      capital.textContent = selection.structure === "private" ? text.none : formatChf(Math.round(values.capital), lang);
      time.textContent = `${Math.round(values.weeksMin)}–${Math.round(values.weeksMax)}`;
      fee.textContent = formatChf(Math.round(values.retainer), lang);
    };

    const next = {
      taxLow: result.taxLow,
      taxHigh: result.taxHigh,
      capital: result.capitalMin,
      weeksMin: result.weeksMin,
      weeksMax: result.weeksMax,
      retainer: result.retainer,
    };
    const from = prior.current;
    const first = from.key === "" || reducedMotion();
    prior.current = { ...next, key: figureKey };
    if (first) {
      write(next);
      return;
    }

    const proxy = { ...from };
    const tween = gsap.to(proxy, {
      taxLow: result.taxLow,
      taxHigh: result.taxHigh,
      capital: result.capitalMin,
      weeksMin: result.weeksMin,
      weeksMax: result.weeksMax,
      retainer: result.retainer,
      duration: 0.85,
      ease: "power3.out",
      onUpdate() {
        write(proxy);
      },
    });
    return () => {
      tween.kill();
    };
  }, [figureKey, lang, result.capitalMin, result.retainer, result.taxHigh, result.taxLow, result.weeksMax, result.weeksMin, selection.structure, text.none]);

  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    section.querySelectorAll<HTMLElement>(".mod-line").forEach((mark) => {
      const active = mark.dataset.on === "true";
      if (reducedMotion()) {
        gsap.set(mark, { scaleX: active ? 1 : 0 });
        return;
      }
      gsap.to(mark, { scaleX: active ? 1 : 0, duration: 0.35, ease: "power3.out", overwrite: "auto" });
    });
  }, [selection.modules]);

  function chooseStructure(id: string) {
    onChange({ ...selection, structure: id as StructureId });
  }

  function chooseCanton(id: string) {
    onChange({ ...selection, canton: id as CantonId });
  }

  function chooseTier(id: string) {
    onChange({ ...selection, tier: id as TierId });
  }

  function chooseModule(id: ModuleId) {
    onChange({ ...selection, modules: toggleModule(selection.modules, id) });
  }

  return (
    <section className="sim" id="mandati" ref={root}>
      <header className="sim-head">
        <p className="kicker">{text.kicker}</p>
        <h2>{text.title}</h2>
        <p className="lede">{text.lede}</p>
      </header>

      <div className="dossier-layout">
        <div className="strips">
          <Strip
            index="01"
            label={text.structure}
            value={selection.structure}
            choices={STRUCTURE_IDS.map((id) => ({ id, label: text.structures[id] }))}
            onPick={chooseStructure}
          />
          <Strip
            index="02"
            label={text.canton}
            value={selection.canton}
            choices={CANTON_IDS.map((id) => ({ id, label: text.cantons[id] }))}
            onPick={chooseCanton}
          />
          <Strip
            index="03"
            label={text.tier}
            value={selection.tier}
            choices={TIER_IDS.map((id) => ({ id, label: text.tiers[id] }))}
            onPick={chooseTier}
          />
          <div className="strip">
            <p className="strip-index">
              04 / {text.modules}
            </p>
            <div className="strip-choices">
              {MODULE_IDS.map((id) => {
                const active = selection.modules.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    className="strip-choice"
                    onClick={() => chooseModule(id)}
                  >
                    {text.moduleLabels[id]}
                    <span className="mod-line" data-on={active ? "true" : "false"} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="dossier-wrap">
          <aside className="dossier" ref={plate}>
            <p className="dossier-ref">{text.ref}</p>
            <dl className="figures" aria-live="polite">
              <div>
                <dt>{text.tax}</dt>
                <dd ref={taxRef}>{formatPctRange(result.taxLow, result.taxHigh, lang)}</dd>
              </div>
              <div>
                <dt>{text.capital}</dt>
                <dd ref={capitalRef}>{selection.structure === "private" ? text.none : formatChf(result.capitalMin, lang)}</dd>
              </div>
              <div>
                <dt>{text.time}</dt>
                <dd ref={timeRef}>
                  {result.weeksMin}–{result.weeksMax}
                </dd>
              </div>
              <div>
                <dt>{text.retainer}</dt>
                <dd>
                  <b ref={feeRef}>{formatChf(result.retainer, lang)}</b>
                  <small>{text.month}</small>
                </dd>
              </div>
            </dl>
            <div className="incorp">
              <i ref={line} />
              <ol>
                {text.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <button type="button" className="hero-cta dossier-cta" onClick={onConsult}>
              {text.cta}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
