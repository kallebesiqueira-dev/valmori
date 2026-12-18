"use client";

import { gsap } from "@/lib/gsap";
import { reducedMotion } from "@/lib/motion";

export function glideTo(y: number) {
  const target = Math.max(0, y);
  if (reducedMotion()) {
    window.scrollTo(0, target);
    return;
  }
  const distance = Math.abs(target - window.scrollY);
  const duration = Math.min(3.2, Math.max(0.7, distance / 1200));
  gsap.to(window, {
    duration,
    ease: "power3.inOut",
    scrollTo: { y: target, autoKill: true },
    overwrite: "auto",
  });
}

export function glideToId(id: string, offset = 84) {
  const el = document.getElementById(id);
  if (!el) {
    glideTo(0);
    return;
  }
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  glideTo(y);
}
