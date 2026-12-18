"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { FocusStage } from "@/components/FocusStage";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import type { GalleryId } from "@/lib/types";

const TILES: Record<GalleryId, { src: string; className: string }> = {
  structure: { src: "/images/boardroom.jpg", className: "tile tile-structure" },
  tax: { src: "/images/colonnade.jpg", className: "tile tile-tax" },
  family: { src: "/images/heritage.jpg", className: "tile tile-family" },
  offices: { src: "/images/hero.jpg", className: "tile tile-offices" },
};

export function Gallery() {
  const { copy } = useI18n();
  const mosaic = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);

  useEffect(() => {
    const root = mosaic.current;
    if (!root || reducedMotion()) return;
    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>(".tile").forEach((tile) => {
        const shift = tile.querySelector(".tile-shift");
        if (!shift) return;
        gsap.fromTo(
          shift,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: tile,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const node = pill.current;
    if (!node) return;
    gsap.set(node, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    if (reducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(node, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.4, ease: "power3.out" });
    function move(event: PointerEvent) {
      xTo(event.clientX);
      yTo(event.clientY);
    }
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    if (!pill.current) return;
    gsap.to(pill.current, { autoAlpha: cursor && active === null ? 1 : 0, duration: 0.25 });
  }, [cursor, active]);

  function nudge(event: ReactPointerEvent<HTMLButtonElement>, scale: number) {
    if (reducedMotion()) return;
    const photo = event.currentTarget.querySelector(".tile-photo");
    if (!photo) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(photo, { x: px * -16, y: py * -12, scale, duration: 0.7, ease: "power3.out" });
  }

  function rest(event: ReactPointerEvent<HTMLButtonElement>) {
    setCursor(false);
    if (reducedMotion()) return;
    const photo = event.currentTarget.querySelector(".tile-photo");
    if (!photo) return;
    gsap.to(photo, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.out" });
  }

  function openAt(index: number, el: HTMLButtonElement) {
    const shot = el.querySelector(".tile-shift") ?? el;
    setOrigin(shot.getBoundingClientRect());
    setActive(index);
    setCursor(false);
  }

  return (
    <>
      <div className="mosaic rise" ref={mosaic}>
        {copy.items.map((item, index) => {
          const tile = TILES[item.id];
          return (
            <button
              key={item.id}
              type="button"
              className={tile.className}
              onClick={(event) => openAt(index, event.currentTarget)}
              onPointerEnter={(event) => {
                setCursor(true);
                nudge(event, 1.06);
              }}
              onPointerMove={(event) => nudge(event, 1.06)}
              onPointerLeave={rest}
            >
              <span className="tile-shift">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tile.src} alt="" className="tile-photo" />
              </span>
              <span className="tile-meta">
                <b>{item.index}</b>
                <strong>{item.title}</strong>
                <em>{item.place}</em>
              </span>
            </button>
          );
        })}
      </div>
      <div className="cursor-pill" ref={pill} aria-hidden="true">
        {copy.click}
      </div>
      {active !== null ? (
        <FocusStage
          index={active}
          origin={origin}
          onIndex={setActive}
          onClose={() => setActive(null)}
        />
      ) : null}
    </>
  );
}
