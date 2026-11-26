import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Database,
  Activity,
  Wrench,
  FileSearch,
} from 'lucide-react';
import UsecaseDemo from './UsecaseDemo';

const scenarioSources = [
  [
    { name: 'Inspection', active: true, icon: FileSearch },
    { name: 'MES orders', active: true, icon: Database },
    { name: 'Machine telemetry', active: true, icon: Activity },
    { name: 'Maintenance', active: true, icon: Wrench },
  ],
  [
    { name: 'MES shifts', active: true, icon: Database },
    { name: 'Machine states', active: true, icon: Activity },
    { name: 'Inspection', active: false, icon: FileSearch },
    { name: 'Maintenance', active: false, icon: Wrench },
  ],
  [
    { name: 'Machine telemetry', active: true, icon: Activity },
    { name: 'Maintenance', active: true, icon: Wrench },
    { name: 'Line stop events', active: true, icon: Database },
    { name: 'Inspection', active: false, icon: FileSearch },
  ],
];

const scenarioGains = [
  'Pinpoint affected batches and the records to inspect next.',
  'Separate performance differences from assumptions about their cause.',
  'Bring the event sequence and maintenance context into one review.',
];

export default function StickyUsecaseCarousel({ cases, motionEnabled = true }) {
  const runwayRef = useRef(null);
  const viewportRef = useRef(null);
  const touchStartX = useRef(null);
  const touchDeltaX = useRef(0);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [useStickyMode, setUseStickyMode] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const checkMode = () => {
      const wideEnough = window.innerWidth >= 920;
      const tallEnough = window.innerHeight >= 660;
      setUseStickyMode(wideEnough && tallEnough && motionEnabled && !reduced);
    };
    checkMode();
    window.addEventListener('resize', checkMode);
    return () => window.removeEventListener('resize', checkMode);
  }, [motionEnabled, reduced]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Brief dwell plateaus at Slide 0, Slide 1, and Slide 2 so users can comfortably
  // click interactive bars & timeline rows without the card drifting away.
  const slidePos = useTransform(
    scrollYProgress,
    [0, 0.12, 0.42, 0.58, 0.88, 1],
    [0, 0, 1, 1, 2, 2]
  );

  const trackTransform = useTransform(
    slidePos,
    (v) =>
      `translateX(calc(50% - var(--slide-w) / 2 - ${v.toFixed(4)} * (var(--slide-w) + var(--slide-gap))))`
  );

  const progressScale = useTransform(slidePos, [0, 2], [0.333, 1]);
  const manualProgress = (active + 1) / cases.length;

  useMotionValueEvent(slidePos, 'change', (latest) => {
    if (!useStickyMode) return;
    const idx = Math.max(0, Math.min(cases.length - 1, Math.round(latest)));
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const goTo = (targetIdx) => {
    const nextIdx = ((targetIdx % cases.length) + cases.length) % cases.length;
    if (useStickyMode && runwayRef.current) {
      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, runwayRef.current.offsetHeight - window.innerHeight);
      const targets = [0.04, 0.5, 0.96];
      window.scrollTo({
        top: runwayTop + scrollable * targets[nextIdx],
        behavior: 'smooth',
      });
    } else {
      setActive(nextIdx);
    }
  };

  const onPointerDown = (e) => {
    if (useStickyMode) return;
    if (e.pointerType === 'mouse') return;
    if (e.target.closest?.('button, a, input, textarea, select, label')) return;
    touchStartX.current = e.clientX;
    touchDeltaX.current = 0;
    setIsDragging(true);
  };

  const onPointerMove = (e) => {
    if (useStickyMode || touchStartX.current == null) return;
    touchDeltaX.current = e.clientX - touchStartX.current;
    setDragOffset(touchDeltaX.current);
  };

  const onPointerUp = () => {
    if (useStickyMode || touchStartX.current == null) return;
    const delta = touchDeltaX.current;
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setIsDragging(false);
    setDragOffset(0);
    if (Math.abs(delta) < 48) return;
    if (delta < 0 && active < cases.length - 1) goTo(active + 1);
    else if (delta > 0 && active > 0) goTo(active - 1);
  };

  const manualTrackStyle = {
    transform: `translateX(calc(50% - var(--slide-w) / 2 - ${active} * (var(--slide-w) + var(--slide-gap)) + ${dragOffset}px))`,
    transition: isDragging ? 'none' : undefined,
  };

  return (
    <div
      ref={runwayRef}
      className={'sc-runway ' + (useStickyMode ? 'is-sticky-mode' : 'is-manual-mode')}
    >
      <div className="sc-pin">
        <div className="wrap sc-header-wrap">
          <div className="eyebrow">05 / MANUFACTURING USE CASES</div>
          <div className="section-heading sc-heading">
            <h2>
              From factory data to
              <br />
              <span>decisions that matter.</span>
            </h2>
            <div className="sc-header-right">
              <p>
                When a production issue appears, the evidence is rarely in one place.
                Explore how Fusion connects operational context and guides what to validate next.
              </p>
            </div>
          </div>
        </div>

        <div
          className="sc-viewport"
          ref={viewportRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <motion.div
            className="sc-track"
            style={useStickyMode ? { transform: trackTransform } : manualTrackStyle}
          >
            {cases.map((c, i) => {
              const isActive = i === active;
              const sources = scenarioSources[i];
              return (
                <div
                  key={c.name}
                  className={'sc-slide ' + (isActive ? 'is-active' : 'is-peek')}
                  onClick={() => !isActive && goTo(i)}
                >
                  <article className="sc-card">
                    <div className="sc-card-copy">
                      <div className="eyebrow">{c.label}</div>
                      <h3>{c.title}</h3>
                      <p>{c.body}</p>
                      <ol>
                        {c.steps.map(([a, b], idx) => (
                          <li key={a}>
                            <span>0{idx + 1}</span>
                            <div>
                              <strong>{a}</strong>
                              <small>{b}</small>
                            </div>
                          </li>
                        ))}
                      </ol>
                      <div className="team-gains">
                        <ArrowUpRight size={18} />
                        <div>
                          <strong>What the team gains</strong>
                          <p>{scenarioGains[i]}</p>
                        </div>
                      </div>
                    </div>

                    <div className="sc-card-stage">
                      <div className="sc-sources-bar" aria-label="Connected data sources">
                        <span className="sc-sources-label">SOURCES</span>
                        <div className="sc-sources-pills">
                          {sources.map((src) => {
                            const Icon = src.icon;
                            return (
                              <span
                                key={src.name}
                                className={
                                  'sc-source-pill ' + (src.active ? 'is-linked' : 'is-idle')
                                }
                              >
                                <Icon size={11} />
                                {src.name}
                                <i aria-hidden="true" />
                              </span>
                            );
                          })}
                        </div>
                      </div>
                      <UsecaseDemo scenario={i} />
                    </div>
                  </article>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="wrap sc-footer-bar">
          <div className="sc-nav-controls">
            <button
              type="button"
              className="sc-nav-arrow"
              aria-label="Previous use case"
              disabled={active === 0 && !useStickyMode}
              onClick={() => goTo(active - 1)}
            >
              <ArrowLeft size={16} />
            </button>
            <div className="sc-dots" role="tablist" aria-label="Select manufacturing use case">
              {cases.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  className={'sc-dot-btn ' + (active === i ? 'is-active' : '')}
                  onClick={() => goTo(i)}
                >
                  <span>0{i + 1}</span>
                  <em>{c.name}</em>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="sc-nav-arrow"
              aria-label="Next use case"
              disabled={active === cases.length - 1 && !useStickyMode}
              onClick={() => goTo(active + 1)}
            >
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="sc-scroll-meter" aria-hidden="true">
            <small>
              {useStickyMode
                ? 'SCROLL TO EXPLORE'
                : `SWIPE · 0${active + 1} / 0${cases.length}`}
            </small>
            <div className="sc-scroll-track">
              {useStickyMode ? (
                <motion.span className="sc-scroll-fill" style={{ scaleX: progressScale }} />
              ) : (
                <span
                  className="sc-scroll-fill"
                  style={{ transform: `scaleX(${manualProgress})` }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
