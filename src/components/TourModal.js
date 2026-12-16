import React, { useState, useEffect, useRef, useCallback } from "react";

// Spotlight walkthrough of the scoring tool.
//
// Deliberately mirrors components/GuidedTour.tsx in the CMSF research portal:
// same `data-tour` attribute convention, same cutout (a box-shadow with an
// enormous spread standing in for the dim), same sky ring, same placement
// cascade, same rAF rect tracking. A clinician who has seen one tour should
// recognise the other, and whoever maintains one should recognise the other.
//
// Differences from the portal version, all of them forced by this page:
//   - copy comes from the language bundle, so English and Spanish share it;
//   - first visit opens it automatically and a corner button reopens it,
//     rather than being driven by a parent;
//   - the target is the first VISIBLE match, not the first match: ModeCard is
//     rendered twice (mobile column and desktop row) and the blind toggle is
//     `hidden lg:inline-flex`, so matching by size is what keeps the spotlight
//     on the copy actually on screen at this width;
//   - under 640px the card is pinned to the bottom of the screen, because an
//     anchored card is unreadable on a phone and this tool gets heavy tablet
//     and phone use.
//
// The rect is tracked per animation frame rather than on scroll and resize.
// That matters here: one of the spotlit controls hides unchecked rows, which
// collapses the table underneath it, and a highlight left at a stale position
// is worse than no highlight.
//
// Bump TOUR_VERSION to show the walkthrough again after the tool changes
// enough that returning users should see it.
const TOUR_VERSION = "v1";
const storageKeyFor = (code) => `cmsfTourSeen-tool-${code}-${TOUR_VERSION}`;

const CARD_W = 360;
const CARD_H = 300; // rough height, used only to decide where the card fits
const SHEET_BELOW = 640;

const track = (action, label) => {
  if (window.gtag) {
    window.gtag("event", action, {
      event_category: "Engagement",
      event_label: label,
    });
  }
};

const resolveTarget = (name) => {
  if (!name) return null;
  const nodes = Array.from(
    document.querySelectorAll(`[data-tour="${name}"]`)
  );
  return (
    nodes.find((n) => {
      const r = n.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }) || null
  );
};

function TourModal({ t, langCode = "en" }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState(null);
  const nextRef = useRef(null);

  const steps = (t && t.steps) || [];
  const total = steps.length;
  const storageKey = storageKeyFor(langCode);
  const current = steps[step];
  const targetName = (current && current.target) || null;

  // First visit only. Private browsing can block localStorage entirely, in
  // which case the walkthrough simply doesn't auto-open — better than throwing
  // on a clinician's machine mid-assessment.
  useEffect(() => {
    if (!total) return;
    try {
      if (!localStorage.getItem(storageKey)) {
        setOpen(true);
        track("tour_auto_open", `Tool walkthrough shown (${langCode})`);
      }
    } catch {
      /* no-op */
    }
  }, [storageKey, langCode, total]);

  const remember = useCallback(() => {
    try {
      localStorage.setItem(storageKey, "true");
    } catch {
      /* no-op */
    }
  }, [storageKey]);

  const close = useCallback(
    (reason) => {
      setOpen(false);
      setRect(null);
      remember();
      track("tour_close", `${reason} at step ${step + 1} of ${total}`);
    },
    [remember, step, total]
  );

  const reopen = () => {
    setStep(0);
    setOpen(true);
    track("tour_reopen", `Tool walkthrough reopened (${langCode})`);
  };

  const next = useCallback(() => {
    if (step < total - 1) setStep(step + 1);
    else close("finished");
  }, [step, total, close]);

  const back = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);

  // Follow the spotlit element frame by frame, re-rendering only when its box
  // actually moves.
  useEffect(() => {
    if (!open) {
      setRect(null);
      return undefined;
    }
    if (!targetName) {
      setRect(null);
      if (nextRef.current) nextRef.current.focus();
      return undefined;
    }

    const first = resolveTarget(targetName);
    if (first) {
      // Smooth scrolling is pleasant over a short hop and disorienting over a
      // long one. The mode card sits near the top of the tool and the
      // hide-unchecked button sits below the whole feature table — thousands
      // of pixels apart — so a long jump is made instantly and only short
      // ones are animated.
      const box = first.getBoundingClientRect();
      const travel = Math.abs(box.top + box.height / 2 - window.innerHeight / 2);
      const behavior = travel > window.innerHeight * 2 ? "auto" : "smooth";
      try {
        first.scrollIntoView({ block: "center", behavior });
      } catch {
        first.scrollIntoView();
      }
    }

    let raf = 0;
    let prev = "";
    const tick = () => {
      const el = resolveTarget(targetName);
      const r = el ? el.getBoundingClientRect() : null;
      const key = r
        ? `${Math.round(r.top)}|${Math.round(r.left)}|${Math.round(
            r.width
          )}|${Math.round(r.height)}`
        : "none";
      if (key !== prev) {
        prev = key;
        setRect(
          r ? { top: r.top, left: r.left, width: r.width, height: r.height } : null
        );
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    if (nextRef.current) nextRef.current.focus();
    return () => cancelAnimationFrame(raf);
  }, [open, targetName, step]);

  // Escape closes; arrow keys move between steps.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close("escape");
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, next, back]);

  if (!total) return null;

  // The reopen control is always present, so someone who dismissed the
  // walkthrough months ago can still find it.
  const reopenButton = (
    <button
      onClick={reopen}
      className="no-print fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2 pl-3 pr-4 py-3 rounded-2xl bg-white border border-slate-300 shadow-lg text-slate-700 hover:text-slate-900 hover:border-slate-400 hover:shadow-xl transition-all"
      title={t.reopenTitle}
      aria-label={t.reopenTitle}
    >
      <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-sky-100 text-sky-700 border border-sky-200 text-sm font-black shrink-0">
        ?
      </span>
      <span className="text-[11px] font-black uppercase tracking-widest">
        {t.reopenLabel}
      </span>
    </button>
  );

  if (!open) return reopenButton;

  const isLast = step === total - 1;
  const vw = typeof window === "undefined" ? 1200 : window.innerWidth;
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const asSheet = Boolean(rect) && vw < SHEET_BELOW;

  // Below, above, beside, or pinned to the bottom — whichever fits.
  let pos = {
    top: Math.max(16, vh / 2 - CARD_H / 2),
    left: Math.max(16, vw / 2 - CARD_W / 2),
  };
  if (rect && !asSheet) {
    const clampLeft = (l) => Math.min(Math.max(16, l), vw - CARD_W - 16);
    const below = rect.top + rect.height + 14;
    if (below + CARD_H < vh) {
      pos = { top: below, left: clampLeft(rect.left) };
    } else if (rect.top - 14 - CARD_H > 0) {
      pos = { top: rect.top - 14 - CARD_H, left: clampLeft(rect.left) };
    } else if (rect.left + rect.width + 14 + CARD_W < vw) {
      pos = {
        top: Math.min(Math.max(16, rect.top), vh - CARD_H - 16),
        left: rect.left + rect.width + 14,
      };
    } else {
      pos = { top: vh - CARD_H - 16, left: clampLeft(rect.left) };
    }
  }

  return (
    <>
      <div
        className="fixed inset-0 z-[100] no-print"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-step-title"
      >
        {/* Blocks clicks on the page so people use the buttons, matching the
            portal. Dismissal is still one keystroke or one button away. */}
        <div className="absolute inset-0" />

        {rect ? (
          <div
            className="pointer-events-none absolute rounded-xl"
            style={{
              top: rect.top - 6,
              left: rect.left - 6,
              width: rect.width + 12,
              height: rect.height + 12,
              boxShadow:
                "0 0 0 4px #38bdf8, 0 0 0 9999px rgba(15,23,42,0.6)",
            }}
          />
        ) : (
          <div className="pointer-events-none absolute inset-0 bg-slate-900/60" />
        )}

        <div
          className={
            asSheet
              ? "absolute inset-x-3 bottom-3 rounded-2xl bg-white p-5 shadow-2xl border border-slate-300 max-h-[70vh] overflow-y-auto"
              : "absolute rounded-2xl bg-white p-5 shadow-2xl border border-slate-300 max-h-[80vh] overflow-y-auto"
          }
          style={
            asSheet
              ? undefined
              : {
                  top: pos.top,
                  left: pos.left,
                  width: CARD_W,
                  maxWidth: "calc(100vw - 32px)",
                }
          }
        >
          <button
            onClick={() => close("dismissed")}
            aria-label={t.closeLabel}
            className="absolute top-4 right-4 w-8 h-8 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-sky-700 pr-8">
            {t.eyebrow} ·{" "}
            {t.stepLabel
              .replace("{current}", step + 1)
              .replace("{total}", total)}
          </p>

          <h3
            id="tour-step-title"
            className="text-base font-bold text-slate-900 leading-snug pr-8"
          >
            {current.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
            {current.body}
          </p>

          {/* Progress dots double as direct navigation between steps. */}
          <div
            className="mt-4 flex items-center gap-1.5"
            role="tablist"
            aria-label={t.eyebrow}
          >
            {steps.map((s, i) => (
              <button
                key={s.title}
                onClick={() => setStep(i)}
                role="tab"
                aria-selected={i === step}
                aria-label={`${t.stepLabel
                  .replace("{current}", i + 1)
                  .replace("{total}", total)} — ${s.title}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === step
                    ? "w-6 bg-slate-900"
                    : i < step
                    ? "w-1.5 bg-slate-400 hover:bg-slate-600"
                    : "w-1.5 bg-slate-200 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              onClick={() => close("skipped")}
              className="text-xs font-bold text-slate-500 underline hover:text-slate-800 transition-colors shrink-0"
            >
              {t.skip}
            </button>
            <div className="flex gap-2">
              {step > 0 && (
                <button
                  onClick={back}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-black uppercase tracking-widest text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  {t.back}
                </button>
              )}
              <button
                ref={nextRef}
                onClick={next}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-black uppercase tracking-widest text-white hover:bg-slate-700 transition-colors"
              >
                {isLast ? t.done : t.next}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TourModal;
