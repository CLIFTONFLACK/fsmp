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
} from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section
        className="relative overflow-hidden text-bone"
        style={{
          background:
            "radial-gradient(1100px 520px at 82% -12%, rgba(255,92,57,0.42), transparent 62%), radial-gradient(900px 500px at 5% 110%, rgba(61,220,230,0.18), transparent 60%), linear-gradient(158deg, #241155 0%, #35186f 60%, #2a1160 100%)",
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow text-amber">FDA medical food · For the fatigue of hypothyroidism</p>
            <h1 className="display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Get your energy back.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-bone/80">
              The bone-deep tiredness. The afternoon crash. The brain fog. Thyra Complete is a
              physician-supervised medical food that supplies the six nutrients your thyroid needs to
              power your energy — formulated for the dietary management of hypothyroidism and the
              fatigue that comes with it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/product"
                className="rounded-md bg-amber px-6 py-3.5 font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-bone"
              >
                Get started
              </Link>
              <Link
                href="/science"
                className="rounded-md border border-bone/30 px-6 py-3.5 font-medium text-bone transition-colors duration-200 hover:border-bone/60 hover:bg-bone/5 focus-visible:outline-2 focus-visible:outline-amber"
              >
                How it works
              </Link>
            </div>
            <p className="mt-6 text-sm text-bone/60">
              4.8★ from 2,300+ verified reviews · 90-day guarantee
            </p>
          </div>
          <div className="relative">
            <div className="flex aspect-[4/5] items-center justify-center rounded-lg bg-pine sm:aspect-square lg:aspect-[4/5]">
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
              <ButterflyMark className="h-3.5 w-3.5 text-amber" />
            </span>
          ))}
        </div>
      </section>

      {/* ---------- MECHANISM: PROBLEM → SOLUTION ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <p className="eyebrow text-clay">Fig A. · Where the tiredness comes from</p>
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
              <div className="h-full rounded-lg border border-ink/10 bg-white p-6">
                <p className="font-mono text-sm text-amber-dark">{step.n}</p>
                <h3 className="display mt-3 text-xl text-pine">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-clay">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- INGREDIENT TAXONOMY ---------- */}
      <section id="ingredients" className="bg-sage-light/60 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow text-clay">The formula · Six nutrients, zero blends</p>
            <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
              Every dose on the label. Every form from the literature.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INGREDIENTS.map((ing, i) => (
              <Reveal key={ing.name} delay={(i % 3) * 100}>
                <div className="h-full rounded-lg border border-ink/10 bg-white p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="eyebrow text-pine">{ing.name}</p>
                    <p className="font-mono text-sm text-amber-dark">{ing.dose}</p>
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
          <p className="eyebrow text-clay">Data &amp; validation</p>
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
                <div className="h-full rounded-lg border border-bone/15 p-6">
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

      {/* ---------- TESTIMONIALS + PRESS ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <p className="eyebrow text-clay">Loved by patients. Trusted by clinicians.</p>
          <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
            2,300+ verified reviews — including the impatient ones.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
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
            <div className="overflow-x-auto rounded-lg border border-ink/10 bg-white">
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

      {/* ---------- GUARANTEE ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-center gap-10 rounded-lg bg-pine p-8 text-bone sm:p-12 lg:grid-cols-[1fr_auto]">
          <Reveal>
            <p className="eyebrow text-amber">The 90-day guarantee</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              Feel the difference or it&apos;s on us.
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-bone/80">
              Thyroid biology moves in 12-week arcs, so our guarantee does too. Take Thyra daily,
              re-test with your physician at three months — if you and your labs aren&apos;t
              convinced, we&apos;ll refund every bottle.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <Link
              href="/product"
              className="inline-block rounded-md bg-amber px-8 py-4 font-medium text-ink transition-colors duration-200 hover:bg-amber-dark focus-visible:outline-2 focus-visible:outline-bone"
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
