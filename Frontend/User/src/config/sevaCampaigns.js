// Fundraising figures for the seva cards (amounts in rupees), keyed by the seva id in Seva.jsx.
//
// shortcut: these are SAMPLE numbers for design review, not the trust's real figures.
// While `sample: true`, the progress/goal/raised/donors block shows only in `npm run dev`;
// production builds hide it so invented numbers never reach donors.
// To go live: enter the real goal, raised and donors for each seva and set `sample: false`.
export const SEVA_CAMPAIGNS = {
  oldAgeHome: { goal: 2000000, raised: 1000000, donors: 449, sample: true },
  eyeHospital: { goal: 2500000, raised: 1625000, donors: 612, sample: true },
  physiotherapy: { goal: 800000, raised: 296000, donors: 138, sample: true },
  gaushala: { goal: 1500000, raised: 1095000, donors: 527, sample: true },
  school: { goal: 1200000, raised: 456000, donors: 203, sample: true },
  nursing: { goal: 1000000, raised: 270000, donors: 96, sample: true },
};

export const showCampaign = (c) => Boolean(c && (!c.sample || import.meta.env.DEV));

// ₹20,00,000 -> "₹20L", ₹10,50,000 -> "₹10.5L", ₹1,20,00,000 -> "₹1.2Cr"
export const shortINR = (n) => {
  const fmt = (v) => String(Math.round(v * 10) / 10);
  if (n >= 1e7) return `₹${fmt(n / 1e7)}Cr`;
  if (n >= 1e5) return `₹${fmt(n / 1e5)}L`;
  if (n >= 1e3) return `₹${fmt(n / 1e3)}K`;
  return `₹${n}`;
};

export const percent = ({ goal, raised }) => (goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0);
