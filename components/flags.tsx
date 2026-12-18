"use client";

import { useId } from "react";
import type { Lang } from "@/lib/types";

type FlagProps = {
  lang: Lang;
  className?: string;
};

export function Flag({ lang, className }: FlagProps) {
  const clipId = `flag-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  switch (lang) {
    case "it":
      return (
        <svg className={className} viewBox="0 0 3 2" aria-hidden="true">
          <rect width="1" height="2" fill="#009246" />
          <rect x="1" width="1" height="2" fill="#ffffff" />
          <rect x="2" width="1" height="2" fill="#ce2b37" />
        </svg>
      );
    case "fr":
      return (
        <svg className={className} viewBox="0 0 3 2" aria-hidden="true">
          <rect width="1" height="2" fill="#002395" />
          <rect x="1" width="1" height="2" fill="#ffffff" />
          <rect x="2" width="1" height="2" fill="#ed2939" />
        </svg>
      );
    case "de":
      return (
        <svg className={className} viewBox="0 0 5 3" aria-hidden="true">
          <rect width="5" height="1" fill="#000000" />
          <rect y="1" width="5" height="1" fill="#dd0000" />
          <rect y="2" width="5" height="1" fill="#ffce00" />
        </svg>
      );
    case "en":
      return (
        <svg className={className} viewBox="0 0 60 30" aria-hidden="true">
          <clipPath id={clipId}>
            <path d="M0 0h60v30H0z" />
          </clipPath>
          <g clipPath={`url(#${clipId})`}>
            <path d="M0 0h60v30H0z" fill="#012169" />
            <path d="M0 0l60 30m0-30L0 30" stroke="#ffffff" strokeWidth="6" />
            <path d="M0 0l60 30m0-30L0 30" stroke="#C8102E" strokeWidth="4" />
            <path d="M30 0v30M0 15h60" stroke="#ffffff" strokeWidth="10" />
            <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
          </g>
        </svg>
      );
    default: {
      const exhaustive: never = lang;
      return exhaustive;
    }
  }
}
