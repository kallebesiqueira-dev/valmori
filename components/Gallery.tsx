"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import { WINDOW_IDS, type WindowId } from "@/lib/types";

const SOURCES: Record<WindowId, string> = {
  consiglio: "/images/boardroom.jpg",
  colonnato: "/images/colonnade.jpg",
  studio: "/images/heritage.jpg",
};

function StrokeArrow({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      className={direction === "prev" ? "stroke-arrow stroke-arrow-prev" : "stroke-arrow"}
      viewBox="0 0 40 16"
      width="40"
      height="16"
      aria-hidden="true"
    >
      <path
        d="M1.5 8H32.5M25.2 2.8 33.2 8l-8 5.2"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StrokeClose() {
  return (
    <svg className="stroke-close" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
      <path
        d="M3.2 3.2 12.8 12.8M12.8 3.2 3.2 12.8"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ApertureProps = {
  index: number;
  origin: DOMRect | null;
  onIndex: (index: number) => void;
  onClose: () => void;
};

function Aperture({ index, origin, onIndex, onClose }: ApertureProps) {
  const { copy } = useI18n();
  const frameRef = useRef<HTMLElement>(null);
  const veilRef = useRef<HTMLButtonElement>(null);
  const leftRef = useRef<HTMLSpanElement>(null);
  const rightRef = useRef<HTMLSpanElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openTimeline = useRef<gsap.core.Timeline | null>(null);
  const onCloseRef = useRef(onClose);
  const onIndexRef = useRef(onIndex);
  const indexRef = useRef(index);
  const closing = useRef(false);
  onCloseRef.current = onClose;
  onIndexRef.current = onIndex;
  indexRef.current = index;

  const id = WINDOW_IDS[index];
  const frame = id ? copy.windows[id] : null;
  const count = WINDOW_IDS.length;
  const label = frame ? `${frame.title}. ${copy.openWindow}` : copy.openWindow;

  function finishClose() {
    if (closing.current) return;
    closing.current = true;
    const shell = frameRef.current;
    const veil = veilRef.current;
    openTimeline.current?.kill();
    if (!shell || !veil || reducedMotion()) {
      onCloseRef.current();
      return;
    }
    gsap
      .timeline({ onComplete: () => onCloseRef.current() })
      .to(shell, { autoAlpha: 0, scale: 0.985, duration: 0.32, ease: "power3.in" })
      .to(veil, { autoAlpha: 0, duration: 0.28 }, "<");
  }

  useLayoutEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const shell = frameRef.current;
    const veil = veilRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const photo = photoRef.current;
    const caption = captionRef.current;

    if (!shell || !veil || !left || !right) {
      return () => {
        document.body.style.overflow = previous;
      };
    }

    let timeline: gsap.core.Timeline | null = null;
    const opened = origin && origin.width > 8 && !reducedMotion();

    if (!opened) {
      gsap.set(veil, { autoAlpha: 1 });
      gsap.set(shell, { autoAlpha: 1, scale: 1 });
      gsap.set(left, { xPercent: -101 });
      gsap.set(right, { xPercent: 101 });
      if (photo) gsap.set(photo, { filter: "blur(0px) brightness(1)", scale: 1 });
      if (caption) gsap.set(caption, { autoAlpha: 1, y: 0 });
    } else {
      const dest = shell.getBoundingClientRect();
      gsap.set(shell, {
        position: "fixed",
        left: origin.left,
        top: origin.top,
        width: origin.width,
        height: origin.height,
        margin: 0,
        autoAlpha: 1,
        zIndex: 2,
      });
      gsap.set(veil, { autoAlpha: 0 });
      gsap.set(left, { xPercent: 0 });
      gsap.set(right, { xPercent: 0 });
      if (photo) gsap.set(photo, { filter: "blur(4px) brightness(0.84)", scale: 1.04 });
      if (caption) gsap.set(caption, { autoAlpha: 0, y: 14 });

      timeline = gsap.timeline();
      timeline.to(veil, { autoAlpha: 1, duration: 0.42, ease: "power2.out" }, 0);
      timeline.to(
        shell,
        {
          left: dest.left,
          top: dest.top,
          width: dest.width,
          height: dest.height,
          duration: 0.92,
          ease: "power4.inOut",
        },
        0,
      );
      timeline.to(left, { xPercent: -101, duration: 0.84, ease: "power3.inOut" }, 0.28);
      timeline.to(right, { xPercent: 101, duration: 0.84, ease: "power3.inOut" }, 0.28);
      if (photo) {
        timeline.to(
          photo,
          { filter: "blur(0px) brightness(1)", scale: 1, duration: 0.86, ease: "power2.out" },
          0.34,
        );
      }
      if (caption) {
        timeline.to(caption, { autoAlpha: 1, y: 0, duration: 0.46, ease: "power3.out" }, 0.62);
      }
      timeline.add(() => {
        gsap.set(shell, { clearProps: "position,left,top,width,height,margin,zIndex" });
      });
      openTimeline.current = timeline;
    }

    return () => {
      timeline?.kill();
      openTimeline.current = null;
      document.body.style.overflow = previous;
    };
  }, [origin]);

  const skipSlide = useRef(true);
  useLayoutEffect(() => {
    if (skipSlide.current) {
      skipSlide.current = false;
      return;
    }
    const left = leftRef.current;
    const right = rightRef.current;
    const photo = photoRef.current;
    if (!left || !right || reducedMotion()) return;
    const timeline = gsap.timeline();
    timeline.set(left, { xPercent: 0 });
    timeline.set(right, { xPercent: 0 });
    if (photo) timeline.set(photo, { filter: "blur(6px) brightness(0.8)", scale: 1.04 });
    timeline.to(left, { xPercent: -101, duration: 0.7, ease: "power3.inOut" }, 0.06);
    timeline.to(right, { xPercent: 101, duration: 0.7, ease: "power3.inOut" }, 0.06);
    if (photo) {
      timeline.to(photo, { filter: "blur(0px) brightness(1)", scale: 1, duration: 0.62, ease: "power2.out" }, 0.14);
    }
    return () => {
      timeline.kill();
    };
  }, [index]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        finishClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexRef.current((indexRef.current + 1) % count);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexRef.current((indexRef.current - 1 + count) % count);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  if (!frame || !id || typeof document === "undefined") return null;

  const step = (dir: number) => onIndex((index + dir + count) % count);

  return createPortal(
    <div className="aperture" role="dialog" aria-modal="true" aria-label={label}>
      <button type="button" className="aperture-veil" ref={veilRef} aria-label={copy.close} onClick={finishClose} />
      <figure className="aperture-frame" ref={frameRef}>
        <div className="aperture-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={photoRef} className="aperture-photo" src={SOURCES[id]} alt={frame.alt} />
          <span className="shutter shutter-left" ref={leftRef} aria-hidden="true" />
          <span className="shutter shutter-right" ref={rightRef} aria-hidden="true" />
        </div>
        <figcaption className="aperture-caption" ref={captionRef}>
          <button type="button" className="aperture-close" ref={closeRef} onClick={finishClose}>
            <StrokeClose />
            <span>{copy.close}</span>
          </button>
          <div className="aperture-copy">
            <p className="kicker">{frame.place}</p>
            <h2>{frame.title}</h2>
            <p>{frame.caption}</p>
          </div>
          <div className="aperture-nav">
            <button type="button" className="aperture-step aperture-step-prev" onClick={() => step(-1)} aria-label={copy.prev}>
              <StrokeArrow direction="prev" />
            </button>
            <span className="aperture-count">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button type="button" className="aperture-step aperture-step-next" onClick={() => step(1)} aria-label={copy.next}>
              <StrokeArrow direction="next" />
            </button>
          </div>
        </figcaption>
      </figure>
    </div>,
    document.body,
  );
}

export function Gallery() {
  const { copy } = useI18n();
  const [active, setActive] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);

  function openAt(index: number, el: HTMLButtonElement) {
    returnFocus.current = el;
    setOrigin(el.getBoundingClientRect());
    setActive(index);
  }

  function close() {
    setActive(null);
    const trigger = returnFocus.current;
    window.requestAnimationFrame(() => trigger?.focus());
  }

  return (
    <>
      <div className="windows">
        {WINDOW_IDS.map((id, index) => {
          const windowCopy = copy.windows[id];
          return (
            <button
              key={id}
              type="button"
              className="window"
              onClick={(event) => openAt(index, event.currentTarget)}
            >
              <span className="window-pane">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="window-photo" src={SOURCES[id]} alt="" />
                <span className="window-frost" aria-hidden="true" />
              </span>
              <span className="window-casing" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="window-label">
                <strong>{windowCopy.title}</strong>
                <em>{copy.openWindow}</em>
              </span>
            </button>
          );
        })}
      </div>
      {active !== null ? (
        <Aperture index={active} origin={origin} onIndex={setActive} onClose={close} />
      ) : null}
    </>
  );
}
