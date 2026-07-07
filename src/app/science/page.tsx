import type { Metadata } from "next";
import Link from "next/link";
import ScienceTabs from "@/components/ScienceTabs";
import { Reveal, ComplianceStamp, ButterflyMark, PhotoSlot } from "@/components/ui";
import { INGREDIENTS, ADVISORS, STATUTORY } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Science | THYRA",
  description:
    "How Thyra Complete supports the dietary management of hypothyroidism — the pathway, the evidence, and the medical team behind the formula.",
};

export default function SciencePage() {
  return (
    <>
      {/* ---------- FIXED MASTHEAD: hero + tabs pin under the nav; content scrolls beneath ---------- */}
      <div className="sticky top-[52px] z-30 sm:top-[57px]">
        <section className="bg-pine-deep text-bone">
          <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-7">
            <p className="eyebrow text-amber">The science of Thyra</p>
            <h1 className="display mt-2 text-2xl sm:text-3xl lg:text-4xl">
              Nutrition, designed to the evidence.
            </h1>
          </div>
        </section>
        <ScienceTabs />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl bg-bone px-4 sm:px-6">
        {/* THE BASICS */}
        <section id="basics" className="scroll-mt-52 py-16 lg:py-20">
          <Reveal>
            <p className="eyebrow text-clay">The basics</p>
            <h2 className="display mt-3 text-3xl text-pine sm:text-4xl">
              What a thyroid actually needs.
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-clay">
              The thyroid is a small gland with an outsized job: it sets the metabolic tempo of
              every cell. To do that it manufactures two hormones — T4 and its active form T3 —
              through a supply chain of specific micronutrients. When any link is short, the whole
              line slows — and your energy slows with it.
            </p>
          </Reveal>

          {/* Pathway diagram */}
          <Reveal className="mt-10">
            <figure className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
              <p className="eyebrow text-clay">Fig A. · The hormone-synthesis pathway</p>
              <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                {[
                  { label: "Iodine + Tyrosine", sub: "raw material" },
                  { label: "Thyroglobulin", sub: "T4 assembled" },
                  { label: "Selenium deiodinase", sub: "T4 → active T3" },
                  { label: "Zinc receptor", sub: "signal read by cell" },
                ].map((node, i, arr) => (
                  <div key={node.label} className="flex flex-1 items-center gap-3">
                    <div className="flex-1 rounded-md bg-sage-light/70 px-4 py-3 text-center">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-pine">
                        {node.label}
                      </p>
                      <p className="mt-1 text-xs text-clay">{node.sub}</p>
                    </div>
                    {i < arr.length - 1 && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="hidden shrink-0 text-pine sm:block">
                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
              <figcaption className="mt-6 text-xs leading-relaxed text-clay">
                Every step depends on a nutrient. Thyra Complete supplies all four points of the
                pathway — plus myo-inositol, the intracellular messenger that carries the TSH signal
                into the gland.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="mt-6">
            <PhotoSlot
              ratio="aspect-[16/9]"
              tone="sage"
              caption="Editorial illustration — the thyroid (butterfly) and its labeled hormone-synthesis pathway"
            />
          </Reveal>
        </section>

        {/* THE PROBLEM */}
        <section id="problem" className="scroll-mt-52 border-t border-ink/10 py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="eyebrow text-clay">The problem</p>
              <h2 className="display mt-3 text-3xl text-pine sm:text-4xl">
                &ldquo;Normal&rdquo; labs, exhausted life.
              </h2>
              <div className="mt-5 space-y-4 text-clay">
                <p className="leading-relaxed">
                  Millions live in the grey zone of subclinical hypothyroidism — a TSH that&apos;s
                  creeping up while free T4 still reads &ldquo;in range.&rdquo; Guidelines often
                  counsel watchful waiting, which leaves patients feeling dismissed: exhausted, cold,
                  foggy, and told nothing is wrong.
                </p>
                <p className="leading-relaxed">
                  Meanwhile, the gland&apos;s nutrient demands rise precisely when it&apos;s under
                  strain. Selenium status, iodine sufficiency, and inositol signaling all shape how
                  well the thyroid copes — and diet alone rarely delivers them at the levels studied
                  in the clinic. That distinctive nutritional requirement is exactly what defines a
                  medical food.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <PhotoSlot
                ratio="aspect-[4/3]"
                tone="bone"
                caption="Exhausted woman at her desk in late-afternoon light — dismissed, but not imagining it"
              />
            </Reveal>
          </div>
        </section>

        {/* THE SOLUTION — per-ingredient evidence */}
        <section id="solution" className="scroll-mt-52 border-t border-ink/10 py-16 lg:py-20">
          <Reveal>
            <p className="eyebrow text-clay">The solution</p>
            <h2 className="display mt-3 text-3xl text-pine sm:text-4xl">
              Six nutrients, each with a citation.
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-clay">
              Nothing in Thyra is there for marketing. Each nutrient earns its place in the pathway,
              at the dose and form used in published research.
            </p>
          </Reveal>
          <div className="mt-10 space-y-4">
            {INGREDIENTS.map((ing, i) => (
              <Reveal key={ing.name} delay={(i % 3) * 80}>
                <div className="rounded-2xl border border-ink/10 bg-white p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-pine">
                      {ing.name}
                      <sup className="ml-1 font-mono text-[10px] text-pine">{i + 1}</sup>
                    </h3>
                    <span className="font-mono text-sm text-pine">
                      {ing.dose} · {ing.form}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed">{ing.detail}</p>
                  <p className="mt-4 border-l-2 border-sage pl-3 font-mono text-[11px] leading-relaxed text-clay">
                    <sup>{i + 1}</sup> {ing.citation}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* DATA & VALIDATION */}
        <section id="data" className="scroll-mt-52 border-t border-ink/10 py-16 lg:py-20">
          <Reveal>
            <p className="eyebrow text-clay">Data &amp; validation</p>
            <h2 className="display mt-3 text-3xl text-pine sm:text-4xl">
              Tested for those who test themselves.
            </h2>
          </Reveal>

          {/* Sun-yellow highlight */}
          <Reveal className="mt-8">
            <div
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6 text-ink sm:p-8"
              style={{
                background:
                  "radial-gradient(500px 220px at 90% 0%, rgba(255,255,255,0.5), transparent 60%), linear-gradient(150deg, #ffd21e, #ffc61a)",
              }}
            >
              <div>
                <p className="eyebrow text-pine">Every single batch</p>
                <p className="display mt-2 text-2xl sm:text-3xl">
                  4 independent test panels before any bottle ships.
                </p>
              </div>
              <ButterflyMark className="h-12 w-12 text-ink/70" />
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              {
                t: "Every batch, four panels",
                d: "Each production lot is third-party tested for microbial contamination, heavy metals, label-claim potency, and pesticide residue before release.",
              },
              {
                t: "cGMP manufacturing",
                d: "Produced in an FDA-registered facility operating under current Good Manufacturing Practices for the medical-food category.",
              },
              {
                t: "The 12-week re-test",
                d: "We ask every customer to re-test TSH with their physician at three months — the same horizon used in the studies behind the formula.",
              },
              {
                t: "Outcome tracking",
                d: "Our medical team maintains anonymized, post-market outcome data to inform prescribing physicians and future reformulation.",
              },
            ].map((item, i) => (
              <Reveal key={item.t} delay={(i % 2) * 100}>
                <div className="h-full rounded-2xl border border-ink/10 bg-white p-6">
                  <ButterflyMark className="h-7 w-7 text-pine" />
                  <h3 className="display mt-3 text-xl text-pine">{item.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-clay">{item.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <p className="max-w-2xl text-xs leading-relaxed text-clay">
              Thyra Complete is a medical food, not a drug; it has not been evaluated by the FDA as a
              treatment for any disease, and it does not replace prescribed thyroid hormone therapy.
              Claims describe the role of its nutrients in normal thyroid physiology and their
              dietary management of a diagnosed condition under supervision.
            </p>
          </Reveal>
        </section>

        {/* TEAM */}
        <section id="team" className="scroll-mt-52 border-t border-ink/10 py-16 lg:py-20">
          <Reveal>
            <p className="eyebrow text-clay">Team</p>
            <h2 className="display mt-3 text-3xl text-pine sm:text-4xl">
              The clinicians behind the formula.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ADVISORS.map((a, i) => (
              <Reveal key={a.name} delay={i * 110}>
                <div className="h-full">
                  <PhotoSlot
                    ratio="aspect-square"
                    tone={i === 1 ? "pine" : "sage"}
                    caption={`Editorial B&W headshot — ${a.name}`}
                  />
                  <p className="mt-4 font-medium text-pine">{a.name}</p>
                  <p className="eyebrow mt-1 text-clay">{a.credentials}</p>
                  <p className="mt-3 text-sm leading-relaxed text-clay">{a.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-ink/10 py-16 text-center lg:py-20">
          <Reveal>
            <h2 className="display text-3xl text-pine sm:text-4xl">
              Ready to get your energy back?
            </h2>
            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-clay">
              Start Thyra Complete today, and bring your physician the evidence to manage it with
              you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/product"
                className="rounded-md bg-amber px-6 py-3.5 font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-pine"
              >
                Get started
              </Link>
              <Link
                href="/#faq"
                className="rounded-md border border-pine px-6 py-3.5 font-medium text-pine transition-colors duration-200 hover:bg-pine hover:text-bone focus-visible:outline-2 focus-visible:outline-pine"
              >
                Read the FAQ
              </Link>
            </div>
            <div className="mt-10 flex justify-center">
              <ComplianceStamp />
            </div>
          </Reveal>
        </section>
      </div>

      <div className="sr-only">{STATUTORY}</div>
    </>
  );
}
