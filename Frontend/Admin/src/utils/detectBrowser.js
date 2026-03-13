// src/utils/detectBrowser.js
export function shouldUseLocalStorageForAuth() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";

  // Quick flags
  const isIOS = /\b(iPad|iPhone|iPod)\b/.test(ua);
  const isAndroid = /\bAndroid\b/.test(ua);
  const isMac = /\bMacintosh\b/.test(ua);

  // Chromium-based (desktop + iOS wrappers)
  const isChromium = /\b(Chrome|Chromium|CriOS|CrMo)\b/.test(ua);
  const isEdge = /\b(Edg|Edge)\/\d+/.test(ua);
  const isOpera = /\b(OPR|Opera)\/\d+/.test(ua);
  const isFirefox = /\b(Firefox)\/\d+/.test(ua);

  // Safari (desktop) has "Version/X.Y Safari" token. Chrome also contains "Safari/xxx"
  // so we require the "Version/X" token and ensure not Chromium/Edge/Opera/Firefox
  const looksLikeDesktopSafari = /Version\/\d+(\.\d+)?\s+.*Safari/.test(ua);

  // Use localStorage only for:
  //  - any iOS device (all iOS browsers use WebKit and are subject to Safari ITP)
  //  - OR true Desktop Safari (has Version/... Safari) — but only if not Chromium/Fx/Edge/Opera
  const useLocal = isIOS || (looksLikeDesktopSafari && !isChromium && !isEdge && !isOpera && !isFirefox);

  return Boolean(useLocal);
}
