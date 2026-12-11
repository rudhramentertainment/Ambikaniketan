// Temple-bell ring for the hero bells and the sound button: one short MP3, always at its natural pitch.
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

export const ringBell = () => {
  if (muted || !audioAllowed()) return;
  const a = base.cloneNode(); // a fresh copy each ring, so rings can overlap
  a.volume = 0.5;
  a.play()
    .then(() => window.dispatchEvent(new Event("bellring"))) // the sound button ripples on each real ring
    .catch(() => {}); // blocked or unsupported: the bell just swings
};
