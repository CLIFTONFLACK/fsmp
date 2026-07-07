"use client";

import { useEffect, useState } from "react";

const TABS = [
  { id: "basics", label: "The Basics" },
  { id: "problem", label: "The Problem" },
  { id: "solution", label: "The Solution" },
  { id: "data", label: "Data & Validation" },
  { id: "team", label: "Team" },
];

export default function ScienceTabs() {
  const [active, setActive] = useState("basics");

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="sticky top-[52px] z-30 border-b border-ink/10 bg-bone/95 px-4 backdrop-blur sm:top-[57px]">
      <div className="mx-auto flex max-w-4xl gap-1 overflow-x-auto py-2">
        {TABS.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className={`eyebrow whitespace-nowrap rounded-md px-3 py-2 transition-colors duration-200 ${
              active === t.id ? "bg-pine text-bone" : "text-clay hover:text-pine"
            }`}
          >
            {t.label}
          </a>
        ))}
      </div>
    </div>
  );
}
