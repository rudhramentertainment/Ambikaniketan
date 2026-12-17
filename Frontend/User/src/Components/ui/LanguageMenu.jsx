import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Globe } from "lucide-react";

const LANGS = [
  { code: "en", label: "English", glyph: "A" },
  { code: "hi", label: "हिन्दी", glyph: "अ" },
  { code: "gu", label: "ગુજરાતી", glyph: "અ" },
];

// Site-styled language switcher (replaces the native <select>). `up` opens the menu above the button.
const LanguageMenu = ({ className = "inline-flex", up = false }) => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0); // keyboard-highlighted option
  const root = useRef(null);
  const btn = useRef(null);
  const optionRefs = useRef([]);
  const lang = (i18n.resolvedLanguage || i18n.language || "en").slice(0, 2);
  const current = LANGS.find((l) => l.code === lang) || LANGS[0];

  const choose = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
    btn.current?.focus();
  };

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => root.current && !root.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Opening moves focus to the current language.
  useEffect(() => {
    if (open) optionRefs.current[active]?.focus();
  }, [open, active]);

  const openMenu = () => {
    setActive(LANGS.indexOf(current));
    setOpen(true);
  };

  const onListKey = (e) => {
    if (e.key === "ArrowDown") (e.preventDefault(), setActive((i) => (i + 1) % LANGS.length));
    else if (e.key === "ArrowUp") (e.preventDefault(), setActive((i) => (i - 1 + LANGS.length) % LANGS.length));
    else if (e.key === "Home") (e.preventDefault(), setActive(0));
    else if (e.key === "End") (e.preventDefault(), setActive(LANGS.length - 1));
    else if (e.key === "Escape" || e.key === "Tab") (setOpen(false), e.key === "Escape" && btn.current?.focus());
  };

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        ref={btn}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("ui.language")}: ${current.label}`}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(e) => (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), openMenu())}
        className={`flex h-10 items-center gap-2 rounded-full border bg-white pr-3 pl-3 text-sm font-semibold text-ink transition-colors ${open ? "border-ink" : "border-line hover:border-ink/30"}`}
      >
        <Globe size="1rem" className="text-muted" aria-hidden="true" />
        {current.label}
        <ChevronDown size="0.875rem" className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t("ui.language")}
            onKeyDown={onListKey}
            initial={{ opacity: 0, y: up ? 6 : -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: up ? 6 : -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            style={{ transformOrigin: up ? "bottom left" : "top right" }}
            className={`absolute z-[70] w-48 rounded-2xl border border-line bg-white p-1.5 shadow-[var(--shadow-lift)] ${up ? "bottom-full left-0 mb-2" : "top-full right-0 mt-2"}`}
          >
            {LANGS.map((l, i) => {
              const selected = l.code === current.code;
              return (
                <li key={l.code} role="presentation">
                  <button
                    ref={(el) => (optionRefs.current[i] = el)}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => choose(l.code)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-base font-semibold outline-none transition-colors ${selected ? "bg-blush text-brand-dark" : "text-ink"} ${i === active && !selected ? "bg-canvas" : ""} focus-visible:ring-2 focus-visible:ring-brand/40`}
                  >
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold ${selected ? "bg-brand text-white" : "bg-canvas text-ink"}`} aria-hidden="true">
                      {l.glyph}
                    </span>
                    <span className="flex-1">{l.label}</span>
                    {selected && <Check size="1rem" className="text-brand" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageMenu;
