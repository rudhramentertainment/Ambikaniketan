import React, { Children, useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

// Site-styled dropdown (replaces native <select> across the site) with the native select contract: <option> children, and onChange
// receives { target: { value } }, so call sites only swap the tag name.
// shortcut: no type-to-search and no flip above the trigger; add both if a list grows long.
const Select = ({ value, defaultValue, onChange, children, id, size = "md", align = "left", className = "", disabled, ...aria }) => {
  const options = Children.toArray(children)
    .filter((c) => c?.type === "option")
    .map((o) => ({ value: String(o.props.value ?? ""), label: o.props.children }));

  const [inner, setInner] = useState(String(defaultValue ?? options[0]?.value ?? ""));
  const current = value !== undefined && value !== null ? String(value) : inner;
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === current));

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selectedIndex);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const choose = (i) => {
    const v = options[i]?.value;
    setOpen(false);
    if (v === undefined || v === current) return;
    if (value === undefined) setInner(v);
    onChange?.({ target: { value: v, id }, currentTarget: { value: v, id } });
  };

  const openAt = (i) => { setActive(i); setOpen(true); };

  const onKeyDown = (e) => {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); openAt(selectedIndex); }
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(last, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(last); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
  };

  const selected = options[selectedIndex];
  const isPlaceholder = !selected || selected.value === "";
  const trigger =
    size === "sm"
      ? "h-10 px-3 rounded-xl border border-line bg-white text-sm"
      : "field";

  return (
    <div ref={rootRef} className={`relative ${size === "sm" ? "inline-block" : "w-full"} ${className}`}>
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openAt(selectedIndex))}
        onKeyDown={onKeyDown}
        className={`${trigger} w-full flex items-center justify-between gap-2 text-left hover:border-ink/40 aria-expanded:border-ink aria-expanded:ring-4 aria-expanded:ring-brand/15`}
        {...aria}
      >
        <span className={`truncate ${isPlaceholder ? "text-muted" : "text-ink"}`}>{selected?.label}</span>
        <ChevronDown size={18} aria-hidden="true" className={`shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={aria["aria-label"]}
          className={`absolute ${align === "right" ? "right-0" : "left-0"} mt-2 min-w-full w-max max-w-[min(22rem,calc(100vw-2rem))] max-h-72 overflow-auto z-[70] rounded-2xl border border-line bg-white p-1.5 text-left shadow-[var(--shadow-lift)]`}
        >
          {options.map((o, i) => {
            const isSel = i === selectedIndex;
            return (
              <li
                key={`${o.value}-${i}`}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={isSel}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 font-medium transition-colors ${size === "sm" ? "text-sm" : "text-[15px]"} ${isSel ? "bg-blush font-semibold text-brand-dark" : i === active ? "bg-canvas text-ink" : o.value === "" ? "text-muted" : "text-ink"}`}
              >
                <span>{o.label}</span>
                {isSel && <Check size={16} aria-hidden="true" className="shrink-0 text-brand" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Select;
