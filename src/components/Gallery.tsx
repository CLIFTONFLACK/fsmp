"use client";

import { useState } from "react";
import { PhotoSlot, ProductRender } from "@/components/ui";

const SLIDES = [
  { key: "packshot", label: "Packshot" },
  { key: "macro", label: "Macro" },
  { key: "ritual", label: "Ritual" },
  { key: "facts", label: "Label" },
] as const;

export default function Gallery() {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="overflow-hidden rounded-lg">
        {active === 0 && (
          <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-pine">
            <ProductRender className="h-4/5" />
          </div>
        )}
        {active === 1 && (
          <PhotoSlot
            ratio="aspect-square"
            tone="sage"
            caption="Macro of selenium-rich Brazil-nut cross-section and inositol crystal texture, warm studio light"
          />
        )}
        {active === 2 && (
          <PhotoSlot
            ratio="aspect-square"
            tone="bone"
            caption="Morning-ritual lifestyle: jar beside water glass and lab report on kitchen counter, soft daylight"
          />
        )}
        {active === 3 && (
          <div className="flex aspect-square w-full flex-col justify-center rounded-lg border border-ink/10 bg-white p-6 sm:p-8">
            <p className="eyebrow text-clay">Nutrition facts · Per daily serving (2 capsules)</p>
            <table className="mt-4 w-full text-sm">
              <tbody className="divide-y divide-ink/10">
                {[
                  ["Myo-Inositol", "600 mg"],
                  ["L-Tyrosine", "500 mg"],
                  ["Iodine (potassium iodide)", "112 mcg"],
                  ["Selenium (L-selenomethionine)", "83 mcg"],
                  ["Zinc (bisglycinate)", "8 mg"],
                  ["Vitamin D3", "25 mcg"],
                ].map(([n, d]) => (
                  <tr key={n}>
                    <td className="py-2.5">{n}</td>
                    <td className="py-2.5 text-right font-mono text-[13px]">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-clay">
              Other ingredients: vegetable cellulose capsule, rice flour. No proprietary blends.
            </p>
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setActive(i)}
            aria-label={`Show ${s.label} image`}
            aria-pressed={active === i}
            className={`cursor-pointer rounded-md border px-2 py-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-pine ${
              active === i ? "border-pine bg-pine text-bone" : "border-ink/15 text-ink/70 hover:border-ink/35"
            }`}
          >
            <span className="eyebrow">{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
