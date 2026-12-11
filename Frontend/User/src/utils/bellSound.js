// Temple-bell ring for the hero bells: one short MP3, played at a slightly different speed per bell
// so each rings at its own pitch.
const SRC = "/audio/temple-bell.mp3";
const base = new Audio(SRC); // preloaded with the page (18 KB), so the first ring is instant

// Browsers keep audio locked until the visitor has clicked, tapped or pressed a key on the page.
// Skip until then, so hovers made before that don't pile up and all play at once later.
const audioAllowed = () => navigator.userActivation?.hasBeenActive ?? true;

// The visitor's on/off choice from the sound button, remembered across visits.
const KEY = "bellMuted";
let muted = localStorage.getItem(KEY) === "1";
export const isBellMuted = () => muted;
export const setBellMuted = (m) => {
  muted = m;
  localStorage.setItem(KEY, m ? "1" : "0");
};

export const ringBell = (rate = 1) => {
  if (muted || !audioAllowed()) return;
  const a = base.cloneNode(); // a fresh copy each ring, so rings can overlap
  a.volume = 0.5;
  a.preservesPitch = false; // speed changes the pitch, like a smaller or bigger bell
  a.playbackRate = rate;
  a.play().catch(() => {}); // blocked or unsupported: the bell just swings
};
