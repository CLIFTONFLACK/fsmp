import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import PricingCard from "@/components/PricingCard";
import {
  Reveal,
  FAQAccordion,
  QuoteCard,
  Stars,
  ComplianceStamp,
  VideoSlot,
  PhotoSlot,
} from "@/components/ui";
import { STATUTORY, INGREDIENTS, TIMELINE, FAQS, TESTIMONIALS, CERT_BADGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Thyra Complete — Medical Food | THYRA",
  description:
    "A physician-supervised medical food for the dietary management of hypothyroidism. Six clinically studied nutrients at published doses.",
};

const BENEFITS = [
  "Feeds the energy hormones (T4 → active T3) your thyroid runs on",
  "For the fatigue, brain fog, and afternoon crash of hypothyroidism",
  "Doses and forms matched to published clinical research",
  "No stimulants, no proprietary blends — every milligram on the label",
];

export default function ProductPage() {
  return (
    <>
      {/* ---------- PDP HERO: gallery + buy box ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Gallery />
          </div>

          <div>
            <p className="eyebrow text-clay">Thyra · Medical food</p>
            <h1 className="display mt-3 text-4xl text-pine sm:text-5xl">Thyra Complete</h1>
            <div className="mt-3 flex items-center gap-3">
              <Stars count={5} />
              <span className="text-sm text-clay">4.8 · 2,300+ verified reviews</span>
            </div>

            {/* Statutory line beside the title (Metagenics pattern) */}
            <div className="mt-5 rounded-md border-l-2 border-amber bg-bone-light px-4 py-3">
              <p className="text-sm leading-relaxed text-clay">{STATUTORY}</p>
            </div>

            <ul className="mt-6 space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0 text-pine">
                    <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[15px] leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <PricingCard />
            </div>

            {/* Badge row */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CERT_BADGES.map((b) => (
                <span
                  key={b}
                  className="eyebrow rounded-md border border-ink/15 px-3 py-1.5 text-clay"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MECHANISM MODULE ---------- */}
      <section className="bg-pine-deep py-16 text-bone lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow text-amber">Fig B. · Inside the formula</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              From capsule to cellular energy.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { step: "Supply", text: "Iodine and tyrosine — the raw material of every energy hormone your thyroid builds." },
              { step: "Activate", text: "Selenium powers the enzymes that convert T4 into active T3, the driver of cellular energy." },
              { step: "Sustain", text: "Myo-inositol and zinc keep the signal — and your energy — flowing from TSH to receptor." },
            ].map((m, i) => (
              <Reveal key={m.step} delay={i * 120}>
                <div className="rounded-lg border border-bone/15 p-5">
                  <p className="eyebrow text-amber">{`0${i + 1}`}</p>
                  <p className="display mt-2 text-xl">{m.step}</p>
                  <p className="mt-2 text-sm leading-relaxed text-bone/75">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- RESULTS TIMELINE ---------- */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <p className="eyebrow text-clay">What to expect · An honest timeline</p>
          <h2 className="display mt-4 max-w-2xl text-3xl text-pine sm:text-4xl">
            Thyroid biology is slow. We won&apos;t pretend otherwise.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.period} delay={i * 110}>
              <div className="relative h-full rounded-2xl border border-ink/10 bg-white p-6">
                <span className="font-mono text-sm text-pine">{`0${i + 1}`}</span>
                <p className="display mt-2 text-2xl text-pine">{t.period}</p>
                <p className="mt-3 text-sm leading-relaxed text-clay">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <VideoSlot
            title="A day on Thyra"
            hook="One capsule, morning light, and the afternoon that follows."
            duration="0:40"
            tone="sun"
          />
        </Reveal>
      </section>

      {/* ---------- INGREDIENT TRANSPARENCY TABLE ---------- */}
      <section className="bg-sage-light/60 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <p className="eyebrow text-clay">Full transparency</p>
            <h2 className="display mt-4 text-3xl text-pine sm:text-4xl">Every nutrient, every dose.</h2>
          </Reveal>
          <Reveal className="mt-10">
            <div className="overflow-hidden rounded-lg border border-ink/10 bg-white">
              {INGREDIENTS.map((ing) => (
                <div key={ing.name} className="border-b border-ink/10 p-5 last:border-0 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium text-pine">{ing.name}</p>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm text-pine">{ing.dose}</span>
                      <span className="font-mono text-[11px] text-clay">{ing.form}</span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-clay">{ing.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-clay">Verified reviews</p>
              <h2 className="display mt-4 text-3xl text-pine sm:text-4xl">
                We publish the impatient ones too.
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Stars count={5} />
              <span className="text-sm text-clay">4.8 average · 2,300+ reviews</span>
            </div>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 120}>
              <QuoteCard {...t} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- SHARE WITH DOCTOR ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid items-center gap-8 rounded-lg border border-ink/10 bg-white p-8 sm:p-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-clay">Built for supervision</p>
            <h2 className="display mt-3 text-2xl text-pine sm:text-3xl">
              Bring your physician into the loop.
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-clay">
              Every order includes a one-page physician conversation guide — the formula, the
              evidence, and a 12-week lab re-test schedule — so you and your doctor manage Thyra
              together.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md border border-pine px-6 py-3.5 font-medium text-pine transition-colors duration-200 hover:bg-pine hover:text-bone focus-visible:outline-2 focus-visible:outline-amber"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download the guide
          </a>
        </div>
      </section>

      {/* ---------- ENERGY FOCAL BAND (sun yellow + imagery) ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div
            className="overflow-hidden rounded-3xl"
            style={{
              background:
                "radial-gradient(600px 300px at 88% 0%, rgba(255,255,255,0.5), transparent 60%), linear-gradient(150deg, #ffd21e, #ffc61a)",
            }}
          >
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-2">
              <div>
                <p className="eyebrow text-pine">Your afternoons, rewritten</p>
                <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
                  Picture 3pm without the crash.
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-ink/80">
                  No stimulants. No spike and crash. Just your thyroid, properly fed — so your energy
                  holds from the first coffee to the last email. Start the protocol today and judge it
                  at your 12-week re-test.
                </p>
                <Link
                  href="#pricing"
                  className="mt-6 inline-block rounded-md bg-pine px-6 py-3.5 font-medium text-bone transition-colors duration-200 hover:bg-pine-deep focus-visible:outline-2 focus-visible:outline-ink"
                >
                  Get your energy back
                </Link>
              </div>
              <PhotoSlot
                ratio="aspect-[4/3]"
                tone="bone"
                caption="3pm, still going strong — bright, focused, energized at a sunlit desk"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
        <Reveal>
          <h2 className="display text-center text-3xl text-pine sm:text-4xl">Questions</h2>
        </Reveal>
        <Reveal className="mt-10">
          <FAQAccordion items={FAQS} />
        </Reveal>
        <Reveal className="mt-10 flex flex-col items-center gap-4 text-center">
          <ComplianceStamp />
          <Link
            href="/science"
            className="font-medium text-pine underline underline-offset-4 transition-colors duration-200 hover:text-pine-deep"
          >
            See the full evidence base →
          </Link>
        </Reveal>
      </section>
    </>
  );
}
