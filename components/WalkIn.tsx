"use client";

import { useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";

const FRAME_COUNT = 161;
const CANVAS_W = 1120;
const CANVAS_H = 630;
const BATCH = 6;

type FrameSource = ImageBitmap | HTMLImageElement;

function frameSrc(index: number): string {
  return `/frames/walkin/frame-${String(index + 1).padStart(3, "0")}.webp`;
}

function chapterOf(index: number): "facade" | "colonnade" | "studio" | "open" {
  if (index < 68) return "facade";
  if (index < 132) return "colonnade";
  if (index < 152) return "studio";
  return "open";
}

async function decodeFrame(index: number): Promise<FrameSource> {
  const response = await fetch(frameSrc(index));
  if (!response.ok) throw new Error(`frame ${index + 1}`);
  const blob = await response.blob();
  if (typeof createImageBitmap === "function") return createImageBitmap(blob);
  const url = URL.createObjectURL(blob);
  const image = new Image();
  image.src = url;
  await image.decode();
  URL.revokeObjectURL(url);
  return image;
}

function release(source: FrameSource | undefined) {
  if (source && "close" in source) source.close();
}

export function WalkIn() {
  const { copy } = useI18n();
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const chapterRef = useRef<HTMLParagraphElement>(null);
  const chaptersRef = useRef(copy.chapters);
  chaptersRef.current = copy.chapters;

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const rail = railRef.current;
    const bar = barRef.current;
    const chapter = chapterRef.current;
    if (!root || !canvas || !rail || !bar || !chapter) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let alive = true;
    const frames: (FrameSource | undefined)[] = [];
    const pending = new Set<number>();
    let target = 0;
    let smooth = 0;
    let lastDrawn = -1;
    let lastTime = 0;
    let raf = 0;
    let running = false;

    const nearest = (index: number): FrameSource | undefined => {
      if (frames[index]) return frames[index];
      for (let distance = 1; distance < FRAME_COUNT; distance += 1) {
        const before = index - distance;
        const after = index + distance;
        if (before >= 0 && frames[before]) return frames[before];
        if (after < FRAME_COUNT && frames[after]) return frames[after];
      }
      return undefined;
    };

    const paint = (exact: number): boolean => {
      const idxA = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(exact)));
      const idxB = Math.min(FRAME_COUNT - 1, idxA + 1);
      const frac = exact - idxA;
      const bitmapA = nearest(idxA);
      const bitmapB = nearest(idxB);
      if (!bitmapA) return false;
      context.globalAlpha = 1;
      context.drawImage(bitmapA, 0, 0, CANVAS_W, CANVAS_H);
      if (frac > 0.01 && bitmapB && bitmapB !== bitmapA) {
        context.globalAlpha = frac;
        context.drawImage(bitmapB, 0, 0, CANVAS_W, CANVAS_H);
        context.globalAlpha = 1;
      }
      return true;
    };

    const syncChrome = (progress: number, exact: number) => {
      const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(exact)));
      const frameNo = String(index + 1);
      if (root.dataset.frame !== frameNo) root.dataset.frame = frameNo;
      const stage = chapterOf(index);
      const label = stage === "open" ? "" : chaptersRef.current[stage];
      if (chapter.textContent !== label) chapter.textContent = label;
      rail.style.opacity = stage === "open" ? "0" : String(Math.min(1, progress * 8));
      bar.style.transform = `scaleX(${progress})`;
    };

    const readTarget = () => {
      const rect = root.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      target = scrollable <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const tick = (now: number) => {
      if (!alive) return;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      const follow = 1 - Math.exp(-9 * dt);
      smooth += (target - smooth) * follow;
      if (Math.abs(target - smooth) < 0.00004) smooth = target;
      const exact = smooth * (FRAME_COUNT - 1);
      if (Math.abs(exact - lastDrawn) >= 0.0015 && paint(exact)) lastDrawn = exact;
      syncChrome(smooth, exact);
      const settled = Math.abs(exact - lastDrawn) < 0.0015;
      if (smooth === target && (settled || !nearest(Math.round(exact)))) {
        running = false;
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    const kick = () => {
      if (running) return;
      running = true;
      lastTime = 0;
      raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readTarget();
      kick();
    };

    const loadOne = async (index: number) => {
      if (frames[index] || pending.has(index) || !alive) return;
      pending.add(index);
      try {
        const source = await decodeFrame(index);
        if (!alive) {
          release(source);
          return;
        }
        frames[index] = source;
        lastDrawn = -1;
        if (reducedMotion()) {
          if (paint(0)) {
            lastDrawn = 0;
            syncChrome(0, 0);
          }
        } else {
          kick();
        }
      } catch {
        /* a missing frame stays on the nearest decoded bitmap */
      } finally {
        pending.delete(index);
      }
    };

    const loadBatch = async (indices: number[]) => {
      for (let cursor = 0; cursor < indices.length; cursor += BATCH) {
        if (!alive) return;
        const slice = indices.slice(cursor, cursor + BATCH);
        await Promise.all(slice.map((index) => loadOne(index)));
      }
    };

    const every = (step: number, offset: number) => {
      const indices: number[] = [];
      for (let index = offset; index < FRAME_COUNT; index += step) indices.push(index);
      return indices;
    };

    root.dataset.motion = reducedMotion() ? "reduced" : "full";

    if (reducedMotion()) {
      void loadOne(0).then(() => {
        if (!alive) return;
        paint(0);
        syncChrome(0, 0);
      });
      return () => {
        alive = false;
      };
    }

    void (async () => {
      await loadOne(0);
      await loadBatch(every(8, 8));
      await loadBatch(every(2, 2));
      const rest: number[] = [];
      for (let index = 1; index < FRAME_COUNT; index += 1) {
        if (index % 2 !== 0) rest.push(index);
      }
      await loadBatch(rest);
    })();

    readTarget();
    kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      alive = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      frames.forEach(release);
    };
  }, []);

  function explore() {
    const track = rootRef.current;
    const behavior = reducedMotion() ? "auto" : "smooth";
    if (reducedMotion()) {
      const studio = document.getElementById("studio");
      const top = studio ? studio.getBoundingClientRect().top + window.scrollY - 72 : 0;
      window.scrollTo({ top: Math.max(0, top), behavior });
      return;
    }
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY + track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: Math.max(0, top), behavior });
  }

  return (
    <section className="walkin" id="ingresso" ref={rootRef} data-frame="1" data-motion="full">
      <div className="walk-stage">
        <canvas
          ref={canvasRef}
          className="walk-canvas"
          width={CANVAS_W}
          height={CANVAS_H}
          aria-label={copy.heroAlt}
        />
        <div className="walk-shade" />
        <div className="walk-rail" ref={railRef}>
          <p className="walk-chapter" ref={chapterRef}>{copy.chapters.facade}</p>
          <i className="walk-line" aria-hidden="true">
            <span ref={barRef} />
          </i>
        </div>
        <button type="button" className="hero-cta walk-cta" onClick={explore}>
          {copy.heroCta}
        </button>
      </div>
    </section>
  );
}
