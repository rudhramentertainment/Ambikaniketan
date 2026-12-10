// Trust photo library: resized WebP copies of the 2026 photo shoot, served from /public/photos.
// Every photo exists at two widths; `img()` returns props for a responsive <img>.

const SIZES = { hero: [1920, 1080], team: [1600, 800], default: [1280, 640] };

const img = (slug, alt, pos) => {
  const [big, small] = SIZES[slug.split("/")[0]] || SIZES.default;
  return {
    src: `/photos/${slug}-${big}.webp`,
    srcSet: `/photos/${slug}-${small}.webp ${small}w, /photos/${slug}-${big}.webp ${big}w`,
    alt,
    pos,
  };
};
const series = (cat, n, alt, prefix = cat) => Array.from({ length: n }, (_, k) => img(`${cat}/${prefix}-${String(k + 1).padStart(2, "0")}`, alt));

export const HERO_SLIDES = [
  img("hero/maa-ambika", "Maa Ambika at Shri Ambika Niketan Temple", "center 20%"),
  img("hero/drone", "Ambika Niketan Temple on the banks of the River Tapi, Surat"),
  img("hero/sanctum", "The sanctum of Shri Ambika Niketan Temple"),
  img("hero/gaushala", "Gir cows at the trust's gaushala"),
  img("hero/eye-surgery", "Eye surgery at K.P. Sanghvi Eye Institute"),
  img("hero/elders", "Residents of Ananddham old age home"),
  img("hero/physio", "Child therapy at the physiotherapy centre"),
  img("hero/school", "Students at the trust's school"),
];

export const PHOTOS = {
  mandir: series("mandir", 6, "Shri Ambika Niketan Temple"),
  gaushala: series("gaushala", 6, "Gaushala"),
  oldage: [...series("oldage", 5, "Ananddham old age home"), ...series("oldage", 1, "Satsang with elders", "satsang")],
  eye: series("eye", 8, "K.P. Sanghvi Eye Institute"),
  physio: series("physio", 8, "Physiotherapy centre"),
  school: series("school", 8, "School"),
  nursing: series("nursing", 8, "College of Nursing"),
  team: img("team/trust-team", "Shri Ambika Niketan Trust team"),
};

// Extra photos for the gallery section on each seva page (none of these appear in the sliders above).
export const GALLERY = {
  oldage: series("oldage", 6, "Ananddham old age home", "gallery"),
  eye: series("eye", 6, "K.P. Sanghvi Eye Institute", "gallery"),
  physio: series("physio", 6, "Physiotherapy centre", "gallery"),
  gaushala: series("gaushala", 6, "Gaushala", "gallery"),
  school: series("school", 6, "School", "gallery"),
  nursing: series("nursing", 6, "College of Nursing", "gallery"),
};

// Plain src lists for components that take string slides.
export const srcs = (list) => list.map((p) => p.src);
