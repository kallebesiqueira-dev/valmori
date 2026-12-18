"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import { formatChf, quote, type Selection } from "@/lib/quote";
import { MANDATE_IDS, OFFICE_IDS, type MandateId, type OfficeId } from "@/lib/types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ConsultDrawer({ selection, onClose }: { selection: Selection; onClose: () => void }) {
  const { copy, lang } = useI18n();
  const panel = useRef<HTMLFormElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const [office, setOffice] = useState<OfficeId>("lugano");
  const [mandate, setMandate] = useState<MandateId>("wealth");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [invalid, setInvalid] = useState({ name: false, email: false });
  const [done, setDone] = useState(false);
  const result = quote(selection);
  const note = `${copy.sim.structures[selection.structure]} · ${copy.sim.cantons[selection.canton]} · ${formatChf(result.retainer, lang)}`;

  useLayoutEffect(() => {
    const node = panel.current;
    if (!node) return;
    node.focus();
    if (reducedMotion()) return;
    const tween = gsap.fromTo(node, { xPercent: 104 }, { xPercent: 0, duration: 0.62, ease: "power3.out" });
    const fade = scrim.current
      ? gsap.fromTo(scrim.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power1.out" })
      : null;
    return () => {
      tween.kill();
      fade?.kill();
    };
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const next = {
      name: name.trim().length < 2,
      email: !EMAIL.test(email.trim()),
    };
    setInvalid(next);
    if (!next.name && !next.email) setDone(true);
  }

  return (
    <div className="drawer-scrim" ref={scrim} onClick={onClose}>
      <form
        className="drawer"
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consult-title"
        onClick={(event) => event.stopPropagation()}
        onSubmit={submit}
        noValidate
      >
        <button type="button" className="ghost drawer-close" onClick={onClose}>
          {copy.close}
        </button>
        {done ? (
          <div className="consult-done">
            <h2 id="consult-title">{copy.consult.success}</h2>
            <p className="drawer-confirm">
              {copy.consult.offices[office]} · {copy.consult.mandates[mandate]}
            </p>
            <button type="button" className="hero-cta" onClick={() => setDone(false)}>
              {copy.consult.reset}
            </button>
          </div>
        ) : (
          <>
            <p className="kicker">{copy.statement.kicker}</p>
            <h2 id="consult-title">{copy.consult.title}</h2>
            <p className="drawer-note">{note}</p>
            <fieldset>
              <legend>{copy.consult.office}</legend>
              <div className="pills" role="radiogroup" aria-label={copy.consult.office}>
                {OFFICE_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={office === id}
                    className={office === id ? "pill on" : "pill"}
                    onClick={() => setOffice(id)}
                  >
                    {copy.consult.offices[id]}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>{copy.consult.mandate}</legend>
              <div className="pills" role="radiogroup" aria-label={copy.consult.mandate}>
                {MANDATE_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={mandate === id}
                    className={mandate === id ? "pill on" : "pill"}
                    onClick={() => setMandate(id)}
                  >
                    {copy.consult.mandates[id]}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              {copy.consult.name}
              <input
                value={name}
                autoComplete="name"
                aria-invalid={invalid.name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            {invalid.name ? <p className="err">{copy.consult.errName}</p> : null}
            <label>
              {copy.consult.email}
              <input
                type="email"
                value={email}
                autoComplete="email"
                aria-invalid={invalid.email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            {invalid.email ? <p className="err">{copy.consult.errEmail}</p> : null}
            <button type="submit" className="hero-cta">
              {copy.consult.submit}
            </button>
          </>
        )}
      </form>
    </div>
  );
}
