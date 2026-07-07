"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

/* ---------- Scroll reveal wrapper ---------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/* ---------- Animated big-number stat ---------- */
export function StatCounter({
  value,
  suffix = "",
  label,
  note,
}: {
  value: number;
  suffix?: string;
  label: string;
  note?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 1200;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(eased * value));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div>
      <span ref={ref} className="display block text-5xl text-pine sm:text-6xl">
        {display}
        {suffix}
      </span>
      <p className="mt-2 font-medium">{label}</p>
      {note && <p className="mt-1 text-sm leading-relaxed text-clay">{note}</p>}
    </div>
  );
}

/* ---------- FAQ accordion ---------- */
export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpenIdx(open ? null : i)}
              aria-expanded={open}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-pine focus-visible:outline-2 focus-visible:outline-pine"
            >
              <span className="font-medium">{item.q}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`shrink-0 transition-transform duration-200 ${open ? "rotate-45" : ""}`}
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-clay">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Compliance stamp (mono seal) ---------- */
export function ComplianceStamp({ tone = "light" }: { tone?: "light" | "dark" }) {
  const border = tone === "light" ? "border-pine/30 text-pine" : "border-bone/40 text-bone";
  return (
    <span
      className={`eyebrow inline-flex items-center gap-2 rounded-md border px-3 py-1.5 ${border}`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4Z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Medical food · Physician supervised
    </span>
  );
}

/* ---------- Star rating ---------- */
export function Stars({ count, className = "" }: { count: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${count} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < count ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          className={i < count ? "text-star" : "text-ink/25"}
        >
          <path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6-5.4-2.9L6.6 19.7l1.1-6L3.2 9.4l6.1-.8L12 3Z" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}

/* ---------- Credentialed quote card ---------- */
export function QuoteCard({
  quote,
  name,
  meta,
  stars,
}: {
  quote: string;
  name: string;
  meta: string;
  stars?: number;
}) {
  return (
    <figure className="flex h-full flex-col rounded-lg border border-ink/10 bg-white p-6">
      {typeof stars === "number" && <Stars count={stars} />}
      <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-5">
        <p className="font-medium">{name}</p>
        <p className="eyebrow mt-1 text-clay">{meta}</p>
      </figcaption>
    </figure>
  );
}

/* ---------- Stock-photo placeholder slot with art direction ---------- */
export function PhotoSlot({
  caption,
  ratio = "aspect-[4/3]",
  tone = "sage",
  className = "",
}: {
  caption: string;
  ratio?: string;
  tone?: "sage" | "pine" | "bone";
  className?: string;
}) {
  const tones = {
    sage: "bg-sage-light text-pine",
    pine: "bg-pine text-bone/80",
    bone: "bg-bone-light text-clay",
  } as const;
  return (
    <div
      role="img"
      aria-label={`Photography placeholder: ${caption}`}
      className={`relative flex ${ratio} w-full items-end overflow-hidden rounded-lg ${tones[tone]} ${className}`}
    >
      <ButterflyMark className="absolute right-4 top-4 h-8 w-8 opacity-25" />
      <svg
        className="absolute left-4 top-4 h-5 w-5 opacity-50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="12" cy="12" r="3.2" />
        <circle cx="17.5" cy="8.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
      <p className="eyebrow relative w-full px-4 pb-4 leading-relaxed opacity-70">
        PHOTO · {caption}
      </p>
    </div>
  );
}

/* ---------- Video / rich-media placeholder ---------- */
export function VideoSlot({
  title,
  hook,
  duration = "0:60",
  vertical = false,
  tone = "pine",
}: {
  title: string;
  hook: string;
  duration?: string;
  vertical?: boolean;
  tone?: "pine" | "sun" | "bone";
}) {
  const tones = {
    pine: "bg-pine-deep text-bone",
    sun: "bg-amber text-ink",
    bone: "bg-bone-light text-ink",
  } as const;
  const playBg = tone === "sun" ? "bg-ink text-amber" : "bg-amber text-ink";
  return (
    <div
      role="img"
      aria-label={`Video placeholder: ${title} — ${hook}`}
      className={`group relative flex ${vertical ? "aspect-[9/16]" : "aspect-video"} w-full flex-col justify-end overflow-hidden rounded-2xl ${tones[tone]}`}
    >
      {/* subtle motion sheen */}
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(600px_240px_at_70%_-10%,rgba(255,210,30,0.35),transparent_60%)]" />
      {/* play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`flex h-16 w-16 items-center justify-center rounded-full ${playBg} shadow-lg transition-transform duration-200 group-hover:scale-110`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7L8 5Z" />
          </svg>
        </span>
      </div>
      {/* duration chip */}
      <span className="eyebrow absolute right-3 top-3 rounded-md bg-ink/70 px-2 py-1 text-bone">
        ▶ {duration}
      </span>
      {/* caption */}
      <div className="relative p-5">
        <p className="eyebrow opacity-70">VIDEO · {title}</p>
        <p className="display mt-1 text-xl leading-tight">{hook}</p>
        <p className="eyebrow mt-2 opacity-50">Captioned · autoplays muted</p>
      </div>
    </div>
  );
}

/* ---------- Animated data block (bars grow on scroll) ---------- */
export function EnergyBars({
  items,
  caption,
}: {
  items: { label: string; value: number; display: string }[];
  caption?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".databar").forEach((b) => b.classList.add("is-visible"));
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
      <div className="space-y-5">
        {items.map((it) => (
          <div key={it.label}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium">{it.label}</span>
              <span className="font-mono text-sm text-pine">{it.display}</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-sage-light">
              <div
                className="databar h-full rounded-full bg-gradient-to-r from-pine to-pine-mid"
                style={{ "--bar-w": `${it.value}%` } as CSSProperties}
              />
            </div>
          </div>
        ))}
      </div>
      {caption && <p className="mt-6 text-xs leading-relaxed text-clay">{caption}</p>}
    </div>
  );
}

/* ---------- Brand butterfly mark (thyroid gland motif) ---------- */
export function ButterflyMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 14c-3-6-10-9-15-6-5 3-4 12 2 16 4 2.7 9 2.4 13-1"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 14c3-6 10-9 15-6 5 3 4 12-2 16-4 2.7-9 2.4-13-1"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M24 10v26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- SVG product render (studio packshot stand-in) ---------- */
export function ProductRender({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 300" className={className} aria-label="Thyra Complete jar" role="img">
      {/* shadow */}
      <ellipse cx="110" cy="282" rx="72" ry="10" fill="#241155" opacity="0.25" />
      {/* jar body */}
      <rect x="38" y="70" width="144" height="210" rx="14" fill="#6a2cf5" />
      <rect x="38" y="70" width="144" height="210" rx="14" fill="url(#jarSheen)" />
      {/* lid */}
      <rect x="46" y="42" width="128" height="34" rx="8" fill="#241155" />
      <rect x="46" y="42" width="128" height="8" rx="4" fill="#8b5cf6" opacity="0.7" />
      {/* label */}
      <rect x="52" y="108" width="116" height="130" rx="6" fill="#fbfaff" />
      <g fill="#241155">
        <text x="110" y="140" textAnchor="middle" fontFamily="var(--font-spacemono), monospace" fontSize="17" fontWeight="700" letterSpacing="4">
          THYRA
        </text>
        <text x="110" y="158" textAnchor="middle" fontFamily="var(--font-spacemono), monospace" fontSize="7" letterSpacing="2" fill="#574b8c">
          COMPLETE
        </text>
      </g>
      {/* butterfly mark on label */}
      <g transform="translate(94 168) scale(0.66)" stroke="#ff5c39" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M24 14c-3-6-10-9-15-6-5 3-4 12 2 16 4 2.7 9 2.4 13-1" />
        <path d="M24 14c3-6 10-9 15-6 5 3 4 12-2 16-4 2.7-9 2.4-13-1" />
        <path d="M24 10v26" />
      </g>
      <g>
        <rect x="66" y="212" width="88" height="0.75" fill="#574b8c" opacity="0.5" />
        <text x="110" y="226" textAnchor="middle" fontFamily="var(--font-spacemono), monospace" fontSize="6" letterSpacing="1.5" fill="#574b8c">
          MEDICAL FOOD · 30-DAY SUPPLY
        </text>
      </g>
      <defs>
        <linearGradient id="jarSheen" x1="38" y1="70" x2="182" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="0.25" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.85" stopColor="#000000" stopOpacity="0.12" />
        </linearGradient>
      </defs>
    </svg>
  );
}
