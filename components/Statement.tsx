"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";

export function Statement({ onOpen }: { onOpen: () => void }) {
  const { copy } = useI18n();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(node.querySelectorAll(".statement-line"), {
        y: 48,
        duration: 1.05,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: node, start: "top 78%", once: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="statement" id="contatto" ref={root}>
        <p className="kicker statement-line">{copy.statement.kicker}</p>
        <h2 className="statement-line">{copy.statement.line1}</h2>
        <p className="line2 statement-line">{copy.statement.line2}</p>
        <button type="button" className="hero-cta statement-line" onClick={onOpen}>
          {copy.statement.cta}
        </button>
      </section>
      <footer className="foot">
        <p>{copy.footer.legalName}</p>
        <p>
          {copy.footer.rights}
          <span className="credit"> · {copy.footer.credit}</span>
        </p>
      </footer>
    </>
  );
}
