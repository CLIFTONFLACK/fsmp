"use client";

import { useState } from "react";
import { PRICES } from "@/lib/data";
import { useCart } from "@/components/cart";

const INTERVALS = ["4 weeks", "6 weeks", "8 weeks"];

export default function PricingCard() {
  const [plan, setPlan] = useState<"subscription" | "oneTime">("subscription");
  const [interval, setInterval] = useState(INTERVALS[0]);
  const { addItem } = useCart();

  return (
    <div id="pricing" className="rounded-lg border border-ink/10 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-3" role="radiogroup" aria-label="Purchase plan">
        {/* Subscription option */}
        <button
          role="radio"
          aria-checked={plan === "subscription"}
          onClick={() => setPlan("subscription")}
          className={`cursor-pointer rounded-lg border-2 p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-pine ${
            plan === "subscription" ? "border-pine bg-pine/[0.04]" : "border-ink/10 hover:border-ink/25"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <RadioDot active={plan === "subscription"} />
              <div>
                <p className="font-medium">Subscribe &amp; save</p>
                <p className="text-sm text-clay">30-day supply, delivered on your schedule</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium">${PRICES.subscription}/mo</p>
              <p className="eyebrow text-amber-dark">Save 20%</p>
            </div>
          </div>
          {plan === "subscription" && (
            <div className="mt-4 border-t border-ink/10 pt-4">
              <p className="eyebrow mb-2 text-clay">Deliver every</p>
              <div className="flex gap-2">
                {INTERVALS.map((iv) => (
                  <span
                    key={iv}
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      setInterval(iv);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setInterval(iv);
                      }
                    }}
                    className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm transition-colors duration-200 ${
                      interval === iv
                        ? "border-pine bg-pine text-bone"
                        : "border-ink/15 text-ink/75 hover:border-ink/35"
                    }`}
                  >
                    {iv}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-clay">
                {["Free shipping", "Pause, skip, or cancel anytime", "HSA / FSA eligible", "Physician conversation guide included"].map(
                  (perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-pine">
                        <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {perk}
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </button>

        {/* One-time option */}
        <button
          role="radio"
          aria-checked={plan === "oneTime"}
          onClick={() => setPlan("oneTime")}
          className={`cursor-pointer rounded-lg border-2 p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-pine ${
            plan === "oneTime" ? "border-pine bg-pine/[0.04]" : "border-ink/10 hover:border-ink/25"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <RadioDot active={plan === "oneTime"} />
              <div>
                <p className="font-medium">One-time purchase</p>
                <p className="text-sm text-clay">Single 30-day supply</p>
              </div>
            </div>
            <p className="font-medium">${PRICES.oneTime}</p>
          </div>
        </button>
      </div>

      <button
        onClick={() => addItem(plan)}
        className="mt-5 w-full cursor-pointer rounded-md bg-amber px-6 py-3.5 font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-pine"
      >
        Add to cart — ${plan === "subscription" ? `${PRICES.subscription}/mo` : PRICES.oneTime}
      </button>
      <p className="mt-3 text-center text-xs text-clay">
        90-day money-back guarantee · Feel the difference or it&apos;s on us
      </p>
    </div>
  );
}

function RadioDot({ active }: { active: boolean }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
        active ? "border-pine" : "border-ink/25"
      }`}
    >
      {active && <span className="h-2.5 w-2.5 rounded-full bg-pine" />}
    </span>
  );
}
