import Link from "next/link";
import {
  Reveal,
  StatCounter,
  FAQAccordion,
  ComplianceStamp,
  QuoteCard,
  PhotoSlot,
  ProductRender,
  ButterflyMark,
  VideoSlot,
  EnergyBars,
} from "@/components/ui";
import {
  INGREDIENTS,
  STATS,
  ADVISORS,
  TESTIMONIALS,
  PRESS,
  COMPARISON,
  FAQS,
  TICKER_ITEMS,
  ENERGY_SURVEY,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* ---------- HERO (sun yellow) ---------- */}
      <section
        className="relative overflow-hidden text-ink"
        style={{
          background:
            "radial-gradient(1100px 520px at 82% -10%, rgba(255,255,255,0.6), transparent 60%), radial-gradient(900px 620px at 0% 125%, rgba(255,150,0,0.4), transparent 60%), linear-gradient(160deg, #ffd21e 0%, #ffdd52 55%, #ffc61a 100%)",
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow text-pine">For everyone told their labs are &ldquo;normal&rdquo;</p>
            <h1 className="display mt-5 text-5xl sm:text-6xl lg:text-[4rem]">
              Tired of being tired?
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">
              The bone-deep exhaustion. The 3pm crash. The brain fog you&apos;ve learned to live
              with. Thyra Complete is a physician-supervised medical food that feeds the six nutrients
              your thyroid needs to power your energy — for the dietary management of hypothyroidism.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/product"
                className="rounded-md bg-pine px-6 py-3.5 font-medium text-bone transition-colors duration-200 hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-ink"
              >
                Get your energy back
              </Link>
              <Link
                href="/science"
                className="rounded-md border border-ink/25 px-6 py-3.5 font-medium text-ink transition-colors duration-200 hover:border-ink/50 hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-pine"
              >
                See how it works
              </Link>
            </div>
            <p className="mt-6 text-sm text-ink/60">
              4.8★ from 2,300+ verified reviews · 90-day guarantee
            </p>
          </div>
          <div className="relative">
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-pine sm:aspect-square lg:aspect-[4/5]">
              <ButterflyMark className="absolute left-6 top-6 h-10 w-10 text-bone/15" />
              <ProductRender className="h-4/5 drop-shadow-2xl" />
              <p className="eyebrow absolute bottom-4 left-6 text-bone/40">
                PHOTO · Person striding into bright morning light, full of energy — warm sunrise glow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TRUST TICKER ---------- */}
      <section className="overflow-hidden border-b border-ink/10 bg-bone-light py-3.5" aria-label="Trust highlights">
        <div className="ticker-track flex w-max gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="eyebrow flex items-center gap-10 whitespace-nowrap text-pine">
              {item}
              <ButterflyMark className="h-3.5 w-3.5 text-pine" />
            </span>
          ))}
        </div>
      </section>

      {/* ---------- MECHANISM: PROBLEM → SOLUTION ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <p className="eyebrow text-clay">Where the tiredness actually comes from</p>
          <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
            Your thyroid sets your energy. When it runs short on fuel, so do you.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "The thyroid is your metabolic engine",
              text: "It builds T4 and active T3 — the hormones that tell every cell how much energy to make. That job runs on iodine, tyrosine, selenium, and zinc.",
            },
            {
              n: "02",
              title: "Hypothyroidism drains the tank",
              text: "When the gland underperforms, cellular energy production dips — and you feel it as fatigue, brain fog, and the 3pm crash. Diet alone rarely supplies these nutrients at studied levels.",
            },
            {
              n: "03",
              title: "Thyra refuels it, precisely",
              text: "Six nutrients at the exact doses and forms used in published research — feeding your thyroid's energy machinery, managed with your physician through 12-week lab re-tests.",
            },
          ].map((step, i) => (
            <Reveal key={step.n} delay={i * 120}>
              <div className="h-full rounded-2xl border border-ink/10 bg-white p-6">
                <p className="font-mono text-sm text-pine">{step.n}</p>
                <h3 className="display mt-3 text-xl text-pine">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-clay">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Hero explainer video */}
        <Reveal className="mt-10">
          <VideoSlot
            title="How Thyra works"
            hook="Where your energy actually goes — in 60 seconds."
            duration="0:58"
            tone="pine"
          />
        </Reveal>
      </section>

      {/* ---------- ENERGY, TRACKED — animated data + video ---------- */}
      <section className="bg-pine-deep py-20 text-bone lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow text-amber">The 3pm crash, by the numbers</p>
            <h2 className="display mt-4 max-w-2xl text-3xl sm:text-4xl">
              People don&apos;t just take Thyra. They feel their afternoons change.
            </h2>
          </Reveal>
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
            <Reveal>
              <EnergyBars items={ENERGY_SURVEY.items} caption={ENERGY_SURVEY.caption} />
            </Reveal>
            <Reveal delay={120}>
              <VideoSlot
                title="The 3pm crash, explained"
                hook="Why you hit a wall at 3pm — every single day."
                duration="0:45"
                tone="sun"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- INGREDIENT TAXONOMY ---------- */}
      <section id="ingredients" className="bg-sage-light/60 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow text-clay">Six nutrients. Zero filler. All on the label.</p>
            <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
              Every dose earns its place in your energy.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INGREDIENTS.map((ing, i) => (
              <Reveal key={ing.name} delay={(i % 3) * 100}>
                <div className="h-full rounded-2xl border border-ink/10 bg-white p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="eyebrow text-pine">{ing.name}</p>
                    <p className="font-mono text-sm text-pine">{ing.dose}</p>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-clay">{ing.form}</p>
                  <p className="mt-3 text-sm leading-relaxed">{ing.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <Link
              href="/science"
              className="inline-flex items-center gap-2 font-medium text-pine underline underline-offset-4 transition-colors duration-200 hover:text-pine-deep"
            >
              Read the evidence behind each nutrient
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- CLINICAL EVIDENCE BAND ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <p className="eyebrow text-clay">Proof, not promises</p>
          <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
            Built on published research, not marketing claims.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <StatCounter {...s} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <p className="max-w-3xl text-xs leading-relaxed text-clay">
            The myo-inositol and selenium combination in Thyra Complete reflects randomized
            controlled research in adults with subclinical hypothyroidism (TSH 3–6 mIU/L) conducted
            over 12 weeks and longer. Thyra Complete itself is a formulation of these studied
            nutrients; individual results depend on your condition and must be evaluated with your
            physician through lab work. Full citations on the Science page.
          </p>
        </Reveal>
      </section>

      {/* ---------- ADVISORY PANEL ---------- */}
      <section className="bg-pine-deep py-20 text-bone lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow text-amber">The people behind the protocol</p>
            <h2 className="display mt-4 max-w-2xl text-3xl sm:text-4xl">
              Formulated and supervised by physicians and scientists.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ADVISORS.map((a, i) => (
              <Reveal key={a.name} delay={i * 120}>
                <div className="h-full rounded-2xl border border-bone/15 p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bone/10">
                    <span className="font-mono text-sm text-amber">{a.initials}</span>
                  </div>
                  <p className="mt-4 font-medium">{a.name}</p>
                  <p className="eyebrow mt-1 text-bone/60">{a.credentials}</p>
                  <p className="mt-3 text-sm leading-relaxed text-bone/75">{a.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <p className="eyebrow text-bone/50">
              PHOTO · Replace initials with editorial B&amp;W headshots, consistent crop and lighting
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- TESTIMONIALS + VIDEO + PRESS ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <p className="eyebrow text-clay">Real people. Real afternoons.</p>
          <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
            2,300+ verified reviews — including the impatient ones.
          </h2>
        </Reveal>

        {/* Video testimonial row (vertical, scroll-stopping) */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {[
            { title: "Rachel's story", hook: "“I stopped needing a nap by week six.”", duration: "0:38" },
            { title: "Dr. Ellison, GP", hook: "“Why ‘normal’ labs can still feel exhausted.”", duration: "0:52" },
            { title: "Dana's 90 days", hook: "“The afternoon wall? Gone.”", duration: "0:31" },
          ].map((v, i) => (
            <Reveal key={v.title} delay={i * 110}>
              <VideoSlot {...v} vertical tone={i === 1 ? "sun" : "pine"} />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 120}>
              <QuoteCard {...t} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14">
          <p className="eyebrow text-center text-clay">Featured in</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PRESS.map((p) => (
              <span key={p} className="display text-xl text-ink/40">
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------- COMPARISON TABLE ---------- */}
      <section className="bg-bone-light py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow text-clay">Spec sheet</p>
            <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
              A medical food is a different instrument.
            </h2>
          </Reveal>
          <Reveal className="mt-10">
            <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-ink/10">
                    <th className="px-5 py-4" />
                    {COMPARISON.columns.map((c, i) => (
                      <th
                        key={c}
                        className={`px-5 py-4 text-left font-mono text-xs uppercase tracking-[0.12em] ${
                          i === 0 ? "bg-pine text-bone" : "text-clay"
                        }`}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {COMPARISON.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <td className="px-5 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-clay">
                        {label}
                      </td>
                      {cells.map((cell, i) => (
                        <td
                          key={i}
                          className={`px-5 py-3.5 ${i === 0 ? "bg-pine/[0.05] font-medium text-pine" : "text-ink/75"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- GUARANTEE (sun yellow focal block) ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div
          className="grid items-center gap-10 rounded-3xl p-8 text-ink sm:p-12 lg:grid-cols-[1fr_auto]"
          style={{
            background:
              "radial-gradient(600px 300px at 90% 0%, rgba(255,255,255,0.55), transparent 60%), linear-gradient(150deg, #ffd21e, #ffc61a)",
          }}
        >
          <Reveal>
            <p className="eyebrow text-pine">The 90-day promise</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              Feel the difference or it&apos;s on us.
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink/80">
              Thyroid biology moves in 12-week arcs, so our guarantee does too. Take Thyra daily,
              re-test with your physician at three months — if you and your labs aren&apos;t
              convinced, we&apos;ll refund every bottle.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <Link
              href="/product"
              className="inline-block rounded-md bg-pine px-8 py-4 font-medium text-bone transition-colors duration-200 hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-ink"
            >
              Try it risk-free
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
        <Reveal>
          <p className="eyebrow text-center text-clay">Questions, answered plainly</p>
          <h2 className="display mt-4 text-center text-3xl text-pine sm:text-4xl">
            Frequently asked questions
          </h2>
        </Reveal>
        <Reveal className="mt-10">
          <FAQAccordion items={FAQS} />
        </Reveal>
        <Reveal className="mt-10 text-center">
          <ComplianceStamp />
        </Reveal>
      </section>

      {/* ---------- LIFESTYLE PHOTO BAND ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <PhotoSlot caption="Woman waking up energized, throwing back the curtains to morning sun" tone="sage" />
          <PhotoSlot caption="Full-of-energy midday — cycling / power-walking outdoors, motion and light" tone="bone" />
          <PhotoSlot caption="Still going at 3pm — focused and bright at a desk, no afternoon crash" tone="pine" />
        </div>
      </section>
    </>
  );
}
