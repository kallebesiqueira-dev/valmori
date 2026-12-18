"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import { RESULT_IDS, type ResultId } from "@/lib/types";

const PLATE_IMAGE: Record<ResultId, { src: string; alt: string }> = {
  private: { src: "/images/heritage.jpg", alt: "Dossier in lino, sfera in bronzo, scrivania in rovere." },
  governance: { src: "/images/boardroom.jpg", alt: "Sala del consiglio in travertino, affacciata sul lago." },
  crossborder: { src: "/images/colonnade.jpg", alt: "Colonnato in travertino e luce d'atrio." },
};

export function Results() {
  const { copy } = useI18n();
  const headRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const folioRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const head = headRef.current;
    const rule = ruleRef.current;
    const track = trackRef.current;
    const folio = folioRef.current;
    if (!head || !rule || !track || !folio || reducedMotion()) return;

    const metrics = gsap.utils.toArray<HTMLElement>(".sculpt b", head);
    const plates = gsap.utils.toArray<HTMLElement>(".journal", folio);
    const photos = gsap.utils.toArray<HTMLElement>(".journal-photo", folio);
    const images = gsap.utils.toArray<HTMLElement>(".journal-img", folio);

    const narrow = window.matchMedia("(max-width: 1023px)");
    let ctx: gsap.Context | null = null;

    const build = () => {
      ctx?.revert();
      ctx = null;
      if (reducedMotion() || narrow.matches) {
        gsap.set([...plates, ...photos, ...images], { clearProps: "all" });
        return;
      }
      ctx = gsap.context(() => {
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "center center",
          scrollTrigger: { trigger: head, start: "top 78%", end: "top 42%", scrub: 0.55 },
        },
      );

      metrics.forEach((metric, index) => {
        gsap.fromTo(
          metric,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            ease: "none",
            scrollTrigger: {
              trigger: head,
              start: `top ${72 - index * 5}%`,
              end: `top ${46 - index * 4}%`,
              scrub: 0.5,
            },
          },
        );
      });

      gsap.set(photos, { clipPath: "inset(14% 14% 14% 14%)" });
      gsap.set(photos[0], { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(images, { scale: 1.12 });
      gsap.set(images[0], { scale: 1.04 });
      if (plates[1]) gsap.set(plates[1], { yPercent: 108 });
      if (plates[2]) gsap.set(plates[2], { yPercent: 108 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 72px",
          end: "+=210%",
          pin: folio,
          scrub: 0.65,
          anticipatePin: 0.4,
        },
      });

      timeline.to(images[0], { scale: 1, yPercent: 3, duration: 0.7, ease: "none" }, 0);

      timeline.to(plates[1], { yPercent: 0, duration: 0.72, ease: "none" }, 0.48);
      timeline.to(plates[0], { scale: 0.95, opacity: 0.72, duration: 0.72, ease: "none" }, 0.48);
      timeline.to(photos[1], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "none" }, 0.62);
      timeline.to(images[1], { scale: 1, yPercent: 4, duration: 0.7, ease: "none" }, 0.62);

      timeline.to(plates[2], { yPercent: 0, duration: 0.72, ease: "none" }, 1.22);
      timeline.to(plates[1], { scale: 0.95, opacity: 0.72, duration: 0.72, ease: "none" }, 1.22);
      timeline.to(photos[2], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "none" }, 1.36);
      timeline.to(images[2], { scale: 1, yPercent: 4, duration: 0.7, ease: "none" }, 1.36);
    }, track);
    };

    build();
    narrow.addEventListener("change", build);
    return () => {
      narrow.removeEventListener("change", build);
      ctx?.revert();
    };
  }, [copy.results.title]);

  return (
    <section className="results" id="risultati">
      <header className="mono-head" ref={headRef}>
        <p className="kicker">{copy.results.kicker}</p>
        <h2>{copy.results.title}</h2>
        <span className="mono-rule" ref={ruleRef} aria-hidden="true" />
        <p className="lede">{copy.results.lede}</p>
        <div className="sculpt">
          {copy.results.metrics.map((metric) => (
            <p key={metric.label}>
              <b>{metric.value}</b>
              <span>{metric.label}</span>
            </p>
          ))}
        </div>
      </header>

      <div className="folio-track" ref={trackRef}>
        <div className="folio" ref={folioRef}>
          {RESULT_IDS.map((id) => {
            const chapter = copy.results.chapters[id];
            const image = PLATE_IMAGE[id];
            return (
              <article className="journal" key={id}>
                <div className="journal-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="journal-img" src={image.src} alt={image.alt} />
                </div>
                <div className="journal-copy">
                  <p className="kicker">
                    {chapter.index} · {chapter.title}
                  </p>
                  <p className="journal-body">{chapter.body}</p>
                  <p className="journal-figure">
                    <b>{chapter.figure}</b>
                    <span>{chapter.figureLabel}</span>
                  </p>
                  <p className="journal-places">{chapter.places}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
