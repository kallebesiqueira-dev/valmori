"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import type { GalleryId } from "@/lib/types";

const SOURCES: Record<GalleryId, string> = {
  structure: "/images/boardroom.jpg",
  tax: "/images/colonnade.jpg",
  family: "/images/heritage.jpg",
  offices: "/images/hero.jpg",
};

type FocusStageProps = {
  index: number;
  origin: DOMRect | null;
  onIndex: (index: number) => void;
  onClose: () => void;
};

export function FocusStage({ index, origin, onIndex, onClose }: FocusStageProps) {
  const { copy } = useI18n();
  const item = copy.items[index];
  const scrim = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const facts = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const onIndexRef = useRef(onIndex);
  const indexRef = useRef(index);
  onCloseRef.current = onClose;
  onIndexRef.current = onIndex;
  indexRef.current = index;

  function requestClose() {
    const frame = media.current;
    const veil = scrim.current;
    if (!frame || !veil || reducedMotion()) {
      onCloseRef.current();
      return;
    }
    gsap
      .timeline({ onComplete: () => onCloseRef.current() })
      .to(frame, { autoAlpha: 0, scale: 0.97, duration: 0.38, ease: "power3.in" })
      .to(veil, { autoAlpha: 0, duration: 0.3 }, "<");
  }

  useLayoutEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const frame = media.current;
    const veil = scrim.current;
    const image = photo.current;
    if (!frame || !veil || reducedMotion() || !origin) {
      gsap.set([veil, frame], { autoAlpha: 1 });
      return () => {
        document.body.style.overflow = previous;
      };
    }

    const dest = frame.getBoundingClientRect();
    const placeholder = document.createElement("div");
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.style.width = `${dest.width}px`;
    placeholder.style.height = `${dest.height}px`;
    frame.before(placeholder);
    const ctx = gsap.context(() => {
      gsap.set(frame, {
        position: "fixed",
        left: origin.left,
        top: origin.top,
        width: origin.width,
        height: origin.height,
        margin: 0,
        zIndex: 2,
      });
      gsap.fromTo(veil, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "power2.out" });
      gsap.to(frame, {
        left: dest.left,
        top: dest.top,
        width: dest.width,
        height: dest.height,
        duration: 0.95,
        ease: "power4.inOut",
        onComplete: () => {
          placeholder.remove();
          gsap.set(frame, { clearProps: "position,left,top,width,height,margin,zIndex" });
        },
      });
      if (image) {
        gsap.fromTo(image, { scale: 1.18 }, { scale: 1, duration: 1.2, ease: "power3.out" });
      }
      if (facts.current) {
        gsap.from(facts.current.querySelectorAll(".fact"), {
          autoAlpha: 0,
          y: 16,
          stagger: 0.08,
          duration: 0.5,
          delay: 0.42,
          ease: "power3.out",
        });
      }
    });

    return () => {
      placeholder.remove();
      ctx.revert();
      document.body.style.overflow = previous;
    };
  }, [origin]);

  useEffect(() => {
    const count = copy.items.length;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") requestClose();
      if (event.key === "ArrowRight") onIndexRef.current((indexRef.current + 1) % count);
      if (event.key === "ArrowLeft") onIndexRef.current((indexRef.current - 1 + count) % count);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [copy.items.length]);

  const skipSlide = useRef(true);
  const previousIndex = useRef(index);
  useEffect(() => {
    if (skipSlide.current) {
      skipSlide.current = false;
      previousIndex.current = index;
      return;
    }
    const direction = index >= previousIndex.current ? 1 : -1;
    previousIndex.current = index;
    if (reducedMotion()) return;
    const image = photo.current;
    const factNodes = facts.current?.querySelectorAll(".fact");
    const tween = image
      ? gsap.fromTo(
          image,
          { scale: 1.12, xPercent: direction * 8 },
          { scale: 1, xPercent: 0, duration: 0.75, ease: "power3.out" },
        )
      : null;
    const factsTween = factNodes
      ? gsap.fromTo(factNodes, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.4, ease: "power3.out" })
      : null;
    return () => {
      tween?.kill();
      factsTween?.kill();
    };
  }, [index]);

  if (!item || typeof document === "undefined") return null;

  const count = copy.items.length;
  const step = (dir: number) => onIndex((index + dir + count) % count);

  return createPortal(
    <div className="stage" role="dialog" aria-modal="true" aria-labelledby="stage-title">
      <div className="stage-scrim" ref={scrim} onClick={requestClose} />
      <div className="stage-layout">
        <div className="stage-media" ref={media}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={photo} src={SOURCES[item.id]} alt={item.alt} className="stage-img" />
          <div className="stage-nav">
            <button type="button" className="ghost" onClick={() => step(-1)} aria-label={copy.prev}>
              ←
            </button>
            <span>
              {item.index} / 04
            </span>
            <button type="button" className="ghost" onClick={() => step(1)} aria-label={copy.next}>
              →
            </button>
          </div>
        </div>
        <aside className="stage-facts" ref={facts}>
          <p className="kicker">{item.place}</p>
          <h2 id="stage-title">{item.title}</h2>
          <div className="fact-list">
            {item.facts.map((fact) => (
              <p className="fact" key={`${item.id}-${fact.label}`}>
                <b>{fact.value}</b>
                <span>{fact.label}</span>
              </p>
            ))}
          </div>
        </aside>
        <button type="button" className="ghost stage-close" ref={closeBtn} onClick={requestClose}>
          {copy.close}
        </button>
      </div>
    </div>,
    document.body,
  );
}
