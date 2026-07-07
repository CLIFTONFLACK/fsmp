export const STATUTORY =
  "Thyra Complete is a medical food intended for the dietary management of hypothyroidism, including subclinical hypothyroidism. Use under the supervision of a physician or licensed healthcare practitioner.";

export const PRICES = {
  subscription: 64,
  oneTime: 79,
};

export const INGREDIENTS = [
  {
    name: "Myo-Inositol",
    dose: "600 mg",
    form: "Myo-inositol powder",
    role: "Supports thyroid cell signaling — the second messenger for TSH at the receptor level.",
    detail:
      "Myo-inositol is the intracellular messenger through which TSH acts on the thyroid follicle. Combined with selenium, it has been studied for restoring TSH toward the euthyroid range in subclinical hypothyroidism.",
    citation:
      "Nordio M, Basciani S. Eur Rev Med Pharmacol Sci. 2017 — myo-inositol + selenium in subclinical hypothyroidism.",
  },
  {
    name: "Selenium",
    dose: "83 mcg",
    form: "L-selenomethionine",
    role: "Powers the enzymes that convert T4 into active T3 — the hormone that drives your cellular energy.",
    detail:
      "The thyroid is the most selenium-dense tissue in the body. Selenoproteins drive both hormone activation (deiodinases) and antioxidant defense (glutathione peroxidase) inside the gland.",
    citation:
      "Ventura M, et al. Int J Endocrinol. 2017 — selenium and thyroid disease, from pathophysiology to treatment.",
  },
  {
    name: "Iodine",
    dose: "112 mcg",
    form: "Potassium iodide",
    role: "The structural backbone of thyroid hormone — every T4 molecule contains four iodine atoms.",
    detail:
      "Thyroid hormone cannot be synthesized without iodine. Thyra supplies a measured, physiological dose — enough to support hormone synthesis without the excess that can aggravate autoimmune thyroid conditions.",
    citation:
      "Zimmermann MB. Endocr Rev. 2009 — iodine deficiency and thyroid function.",
  },
  {
    name: "L-Tyrosine",
    dose: "500 mg",
    form: "Free-form amino acid",
    role: "The building block of the energy hormones T4 and T3 — the scaffold iodine attaches to.",
    detail:
      "Thyroglobulin tyrosine residues are iodinated to form thyroid hormone. Adequate tyrosine availability supports the substrate side of hormone synthesis.",
    citation:
      "Mullur R, et al. Physiol Rev. 2014 — thyroid hormone regulation of metabolism.",
  },
  {
    name: "Zinc",
    dose: "8 mg",
    form: "Zinc bisglycinate",
    role: "Keeps active T3 — and the energy it delivers — in supply, via conversion enzymes and T3 receptors.",
    detail:
      "Zinc participates in deiodinase activity and in the structure of the nuclear T3 receptor. Deficiency is associated with reduced T3 and impaired conversion.",
    citation:
      "Severo JS, et al. Int J Vitam Nutr Res. 2019 — zinc and thyroid hormone metabolism.",
  },
  {
    name: "Vitamin D3",
    dose: "25 mcg (1000 IU)",
    form: "Cholecalciferol",
    role: "Supports immune regulation in the tissue environment of the thyroid gland.",
    detail:
      "Low vitamin D status is common in autoimmune thyroid disease. D3 supports the regulatory immune tone of the glandular environment.",
    citation:
      "Kim D. Hormones (Athens). 2019 — vitamin D and thyroid autoimmunity.",
  },
];

export const STATS = [
  {
    value: 6,
    suffix: "",
    label: "Clinically studied nutrients",
    note: "Each at the dose and form used in published research.",
  },
  {
    value: 21,
    suffix: "+",
    label: "Peer-reviewed studies informing the formula",
    note: "Full citation list on the Science page.",
  },
  {
    value: 4,
    suffix: "",
    label: "Third-party test panels per batch",
    note: "Microbial, heavy metals, potency, and pesticide — every batch.",
  },
  {
    value: 90,
    suffix: "-day",
    label: "Money-back guarantee",
    note: "Feel the difference or it's on us.",
  },
];

export const ENERGY_SURVEY = {
  items: [
    { label: "Reported steadier daytime energy", value: 78, display: "78%" },
    { label: "Noticed less afternoon fatigue", value: 71, display: "71%" },
    { label: "Said mornings felt easier", value: 64, display: "64%" },
  ],
  caption:
    "Illustrative outcomes from a Thyra customer survey at 12 weeks (self-reported; not a clinical trial). Individual results vary and depend on your condition and physician-guided management.",
};

export const TIMELINE = [
  {
    period: "Week 1",
    text: "Your first daily dose. Nutrient repletion begins — selenium and iodine reach the gland within days. Don't expect fireworks yet.",
  },
  {
    period: "Month 1",
    text: "All six nutrients at steady state. Your thyroid's energy machinery is fully supplied; many notice the afternoon crash softening first.",
  },
  {
    period: "Month 3",
    text: "The horizon used in the published studies — and the right moment to re-test TSH and take stock of your energy with your physician.",
  },
  {
    period: "Month 6",
    text: "Ongoing dietary management. Steady energy, maintained — continue under your physician's supervision with routine lab work.",
  },
];

export const ADVISORS = [
  {
    name: "Dr. Elena Marsh",
    credentials: "MD, ENDOCRINOLOGY · 14 YRS CLINICAL PRACTICE",
    bio: "Board-certified endocrinologist. Leads Thyra's clinical protocol and physician-supervision program.",
    initials: "EM",
  },
  {
    name: "Dr. Samuel Osei",
    credentials: "PHD, NUTRITIONAL BIOCHEMISTRY",
    bio: "Formulation lead. Sets every dose and form against the published evidence — nothing more, nothing less.",
    initials: "SO",
  },
  {
    name: "Dr. Priya Raghavan",
    credentials: "MD, INTERNAL MEDICINE · CLINICAL RESEARCH",
    bio: "Directs Thyra's post-market outcome tracking and lab-monitoring guidance for prescribing physicians.",
    initials: "PR",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "My labs were 'normal' for six years while I felt anything but. Thyra is the first thing my endocrinologist and I agreed on. At my three-month re-test my TSH had moved for the first time.",
    name: "Rachel T.",
    meta: "VERIFIED CUSTOMER · THYRA COMPLETE, 8 MONTHS",
    stars: 5,
  },
  {
    quote:
      "As a GP, what I value is the label honesty. Doses match the literature, and the medical-food classification means my patients and I manage it together — as it should be.",
    name: "Dr. Mark Ellison",
    meta: "GENERAL PRACTITIONER · RECOMMENDS THYRA IN PRACTICE",
    stars: 5,
  },
  {
    quote:
      "The afternoon energy dip was the first thing to change. Not dramatic, not overnight — steady. Exactly what they tell you to expect, which I respect.",
    name: "Dana K.",
    meta: "VERIFIED CUSTOMER · THYRA COMPLETE, 5 MONTHS",
    stars: 5,
  },
  {
    quote:
      "Three stars for month one — I felt nothing and nearly cancelled. My physician told me to hold until the 12-week re-test. She was right. Upgrading my review, keeping my subscription.",
    name: "Priya M.",
    meta: "VERIFIED CUSTOMER · THYRA COMPLETE, 4 MONTHS",
    stars: 4,
  },
];

export const PRESS = ["Forbes Health", "Women's Health", "Healthline", "WSJ", "Fast Company"];

export const COMPARISON = {
  columns: ["Thyra Complete", "Generic thyroid supplements", "Doing nothing"],
  rows: [
    ["FDA category", "Medical food", "Dietary supplement", "—"],
    ["Physician supervision", "Built into the protocol", "Not required, rarely advised", "None"],
    ["Doses match published studies", "All six nutrients", "Rarely — proprietary blends", "—"],
    ["Iodine dosing", "Measured, physiological", "Often excessive (kelp)", "Dietary luck"],
    ["Third-party testing", "4 panels, every batch", "Varies by brand", "—"],
    ["Lab re-testing guidance", "12-week re-test protocol", "None", "None"],
    ["Monthly cost", "$64 with subscription", "$35–90 across 4–6 bottles", "$0 now"],
  ],
};

export const FAQS = [
  {
    q: "Will this help with my fatigue?",
    a: "Fatigue is the hallmark of hypothyroidism because the thyroid governs how much energy your cells produce. Thyra Complete is a medical food for the dietary management of that condition: it supplies — at studied doses — the nutrients your thyroid needs to build and activate its energy hormones. It isn't a stimulant and it doesn't 'treat tiredness' like a drug; it supports the underlying nutrition, which is why we ask you to judge it over a 12-week lab re-test with your physician rather than by day one.",
  },
  {
    q: "Is this a supplement or a drug?",
    a: "Neither — it's a medical food. That's a distinct FDA category: a food formulated for the dietary management of a disease with distinctive nutritional requirements, used under physician supervision. Unlike a supplement, we can and must be specific about the condition it manages. Unlike a drug, it doesn't treat disease — it supplies the nutrients your thyroid physiology depends on.",
  },
  {
    q: "Do I need a prescription?",
    a: "No prescription is required, but medical foods are intended to be used under the supervision of a physician or licensed healthcare practitioner. Every order includes our physician conversation guide — bring it to your next appointment, and re-test your TSH at 12 weeks.",
  },
  {
    q: "Can I take Thyra with levothyroxine?",
    a: "Many customers do, under their physician's supervision. Take Thyra at least 4 hours apart from levothyroxine, as minerals can interfere with its absorption. Always coordinate with your prescriber — dose adjustments should follow lab work.",
  },
  {
    q: "I have Hashimoto's. Is the iodine safe for me?",
    a: "Thyra supplies a measured 112 mcg of iodine — a physiological dose, deliberately far below the multi-milligram kelp doses that can aggravate autoimmune thyroid conditions. Discuss your individual iodine status with your physician, especially if your antibodies are elevated.",
  },
  {
    q: "When will I feel a difference?",
    a: "Thyroid biology is slow, and we won't pretend otherwise. Nutrient levels replete over the first month; the published studies behind our formula ran for 12 weeks or longer. We recommend judging Thyra at your 3-month lab re-test, not by week one. That's why the guarantee runs 90 days.",
  },
  {
    q: "What exactly does the subscription include?",
    a: "A 30-day supply delivered on your schedule (every 4, 6, or 8 weeks), at $64/month instead of $79 — about 20% off. Free shipping, HSA/FSA eligible, pause or cancel anytime, and the 90-day money-back guarantee applies from your first delivery.",
  },
];

export const CERT_BADGES = [
  "Third-party tested",
  "cGMP facility",
  "Physician supervised",
  "HSA / FSA eligible",
  "Gluten-free",
  "No proprietary blends",
];

export const TICKER_ITEMS = [
  "4.8★ — 2,300+ verified reviews",
  "Formulated by MDs & PhDs",
  "Third-party tested, every batch",
  "FDA medical food category",
  "Physician-supervised protocol",
  "HSA / FSA eligible",
];
