import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";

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
//     and phone use;
//   - the spotlit control stays clickable and hoverable. The portal blocks the
//     whole page; here several steps ask the clinician to try the control
//     being described, so the click-blocker has a hole in it.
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
const CARD_H = 300; // starting estimate; the real height is measured below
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

function TourModal({ t, langCode = "en", applyDemo, demoIsSafe }) {
  const [open, setOpen] = useState(false);
  // Whether the worked example may drive the page. Decided once, when the
  // walkthrough opens, so that ticking the example's own features cannot
  // later make it decide it is no longer safe.
  const [demoReady, setDemoReady] = useState(false);
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState(null);
  const nextRef = useRef(null);
  const cardRef = useRef(null);
  // The card's real height. Steps differ a lot in length, and placing a tall
  // card with a guessed height pushes its buttons off the bottom of the
  // screen where they cannot be clicked at all.
  const [cardH, setCardH] = useState(CARD_H);

  const steps = useMemo(() => (t && t.steps) || [], [t]);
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
        setDemoReady(demoIsSafe ? demoIsSafe() : false);
        setOpen(true);
        track("tour_auto_open", `Tool walkthrough shown (${langCode})`);
      }
    } catch {
      /* no-op */
    }
    // demoIsSafe is read once, at open time, on purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      // Put the page back exactly as it was before the example ran.
      if (demoReady && applyDemo) applyDemo("none");
      remember();
      track("tour_close", `${reason} at step ${step + 1} of ${total}`);
    },
    [remember, step, total, demoReady, applyDemo]
  );

  const reopen = () => {
    setStep(0);
    setDemoReady(demoIsSafe ? demoIsSafe() : false);
    setOpen(true);
    track("tour_reopen", `Tool walkthrough reopened (${langCode})`);
  };

  // Smooth scrolling is pleasant over a short hop and disorienting over a
  // long one. The mode card sits near the top of the tool and the
  // hide-unchecked button sits below the whole feature table — thousands of
  // pixels apart — so a long jump is made instantly and only short ones are
  // animated.
  const scrollToTarget = useCallback(() => {
    const el = resolveTarget(targetName);
    if (!el) return;
    const box = el.getBoundingClientRect();
    const travel = Math.abs(box.top + box.height / 2 - window.innerHeight / 2);
    const behavior = travel > window.innerHeight * 2 ? "auto" : "smooth";
    try {
      el.scrollIntoView({ block: "center", behavior });
    } catch {
      el.scrollIntoView();
    }
  }, [targetName]);

  // The example's state is a function of how far through the walkthrough you
  // are, not a sequence of one-way actions, so stepping backwards unwinds it
  // as cleanly as stepping forwards.
  useEffect(() => {
    if (!open || !demoReady || !applyDemo) return;
    let want = "none";
    for (let i = 0; i <= step; i += 1) {
      if (steps[i] && steps[i].demo) want = steps[i].demo;
    }
    applyDemo(want);
    const settle = setTimeout(scrollToTarget, 90);
    return () => clearTimeout(settle);
  }, [open, step, demoReady, applyDemo, steps, scrollToTarget]);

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
    scrollToTarget();

    let raf = 0;
    let prev = "";
    let el = first;
    const tick = () => {
      let r = el && el.isConnected ? el.getBoundingClientRect() : null;
      if (!r || (r.width === 0 && r.height === 0)) {
        el = resolveTarget(targetName);
        r = el ? el.getBoundingClientRect() : null;
      }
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
  }, [open, targetName, step, scrollToTarget]);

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

  // Measure the rendered card so the placement maths above can keep it, and
  // its buttons, inside the viewport. No dependency array on purpose: the
  // height changes with the step's text, and the 4px threshold stops the
  // measurement from oscillating.
  useLayoutEffect(() => {
    if (!open || !cardRef.current) return;
    const h = cardRef.current.offsetHeight;
    if (h && Math.abs(h - cardH) > 4) setCardH(h);
  }, [open, cardH, step, rect]);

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
    const h = Math.min(cardH, vh - 32);
    const clampLeft = (l) => Math.min(Math.max(16, l), vw - CARD_W - 16);
    const clampTop = (tp) => Math.min(Math.max(16, tp), Math.max(16, vh - h - 16));
    const below = rect.top + rect.height + 14;
    if (below + h < vh) {
      pos = { top: below, left: clampLeft(rect.left) };
    } else if (rect.top - 14 - h > 0) {
      pos = { top: rect.top - 14 - h, left: clampLeft(rect.left) };
    } else if (rect.left + rect.width + 14 + CARD_W < vw) {
      pos = { top: clampTop(rect.top), left: rect.left + rect.width + 14 };
    } else {
      pos = { top: clampTop(vh - h - 16), left: clampLeft(rect.left) };
    }
    // Whatever branch ran, the card must end up fully on screen.
    pos.top = clampTop(pos.top);
  }

  return (
    <>
      <div
        className="fixed inset-0 z-[100] no-print"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-step-title"
      >
        {/* Blocks clicks on the rest of the page, but leaves a hole over the
            spotlit control so it can actually be tried: the step explaining
            the information button is pointless if the overlay eats the hover.
            Four panels rather than one full-screen sheet, because the dim
            itself is a box-shadow and cannot be clicked through. */}
        {rect ? (
          <>
            <div
              className="absolute left-0 right-0 top-0"
              style={{ height: Math.max(0, rect.top - 6) }}
            />
            <div
              className="absolute left-0 right-0 bottom-0"
              style={{ top: rect.top + rect.height + 6 }}
            />
            <div
              className="absolute left-0"
              style={{
                top: rect.top - 6,
                width: Math.max(0, rect.left - 6),
                height: rect.height + 12,
              }}
            />
            <div
              className="absolute right-0"
              style={{
                top: rect.top - 6,
                left: rect.left + rect.width + 6,
                height: rect.height + 12,
              }}
            />
          </>
        ) : (
          <div className="absolute inset-0" />
        )}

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
          ref={cardRef}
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

          {current.demo && !demoReady && t.demoSkipped && (
            <p className="mt-3 rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-xs font-bold leading-relaxed text-amber-900">
              {t.demoSkipped}
            </p>
          )}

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
