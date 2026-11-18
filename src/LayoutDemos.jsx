import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Moon,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Database,
  Activity,
  Wrench,
  FileSearch,
  ChevronLeft,
  ChevronRight,
  Search,
  Pause,
  Play,
} from 'lucide-react';
import HarmonizerDemo from './HarmonizerDemo';
import { VisualizerDemo, InsightsDemo } from './CapabilityDemos';
import UsecaseDemo from './UsecaseDemo';
import fumindLogo from './assets/fumind-logo.png';
import './layout-demos.css';

const consoleSources = [
  [
    { name: 'Quality inspection', meta: 'Zeiss PiWeb / Q-DAS', active: true, icon: FileSearch },
    { name: 'Production orders', meta: 'MES shifts & batches', active: true, icon: Database },
    { name: 'Machine telemetry', meta: 'OPC UA · Line 5', active: true, icon: Activity },
    { name: 'Maintenance logs', meta: 'Work orders & PDFs', active: true, icon: Wrench },
  ],
  [
    { name: 'Production orders', meta: 'MES shift schedule', active: true, icon: Database },
    { name: 'Machine telemetry', meta: 'Cycle & stop states', active: true, icon: Activity },
    { name: 'Quality inspection', meta: 'Reference yields', active: false, icon: FileSearch },
    { name: 'Maintenance logs', meta: 'Planned checks', active: false, icon: Wrench },
  ],
  [
    { name: 'Machine telemetry', meta: 'Pre-stop signals', active: true, icon: Activity },
    { name: 'Maintenance logs', meta: 'Closed work orders', active: true, icon: Wrench },
    { name: 'Production orders', meta: 'Line stop events', active: true, icon: Database },
    { name: 'Quality inspection', meta: 'Post-restart check', active: false, icon: FileSearch },
  ],
];

const gains = [
  'Pinpoint affected batches and the records to inspect next.',
  'Separate performance differences from assumptions about their cause.',
  'Bring the event sequence and maintenance context into one review.',
];

/* -------------------------------------------------------------------------- */
/* Prototype 01: Asymmetric Architecture Bento Grid (for 03 / Platform)       */
/* -------------------------------------------------------------------------- */
function BentoPlatformDemo({ capabilities }) {
  const [harmonizer, visualizer, insights] = capabilities;
  return (
    <section className="wrap section demo-section" id="demo-bento">
      <div className="demo-tag-row">
        <span className="demo-pill">PROTOTYPE 01</span>
        <span className="demo-tag-desc">Asymmetric Architecture Bento Grid — candidate for 03 / The Fusion Platform</span>
      </div>
      <div className="eyebrow">03 / THE FUSION PLATFORM</div>
      <div className="section-heading">
        <h2>
          One platform.
          <br />
          <span>Three connected capabilities.</span>
        </h2>
        <div className="heading-description">
          <p>
            From harmonizing industrial data to exploring performance and investigating operational
            questions, Fusion brings these essential workflows together—all visible at once.
          </p>
        </div>
      </div>

      <div className="bento-grid">
        {/* Top Wide Foundation Tile: Data Harmonizer */}
        <article className="bento-card bento-wide">
          <div className="bento-copy">
            <div className="bento-meta">
              <span>01</span>
              <small>FOUNDATION LAYER</small>
            </div>
            <h3>{harmonizer.title}</h3>
            <p>{harmonizer.description}</p>
            <ul>
              {harmonizer.points.map((pt) => (
                <li key={pt}>
                  <Check size={14} />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="bento-stage capability">
            <div className="bento-window">
              <div className="window-bar">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <span>FUSION / DATA HARMONIZER</span>
                <small>
                  <b className="status" /> CONCEPT VIEW
                </small>
              </div>
              <HarmonizerDemo />
            </div>
          </div>
        </article>

        {/* Subtle Architectural Connector Strip */}
        <div className="bento-flow-divider" aria-hidden="true">
          <span />
          <small>GOVERNED CANONICAL FOUNDATION FEEDS BOTH MODULES</small>
          <span />
        </div>

        {/* Bottom Left Tile: Data Visualizer */}
        <article className="bento-card bento-half">
          <div className="bento-half-head">
            <div className="bento-meta">
              <span>02</span>
              <small>{visualizer.name.toUpperCase()}</small>
            </div>
            <h3>{visualizer.title}</h3>
            <p>{visualizer.description}</p>
          </div>
          <div className="bento-stage capability">
            <div className="bento-window">
              <div className="window-bar">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <span>FUSION / DATA VISUALIZER</span>
                <small>
                  <b className="status" /> INTERACTIVE
                </small>
              </div>
              <VisualizerDemo />
            </div>
          </div>
        </article>

        {/* Bottom Right Tile: AI Insights */}
        <article className="bento-card bento-half">
          <div className="bento-half-head">
            <div className="bento-meta">
              <span>03</span>
              <small>{insights.name.toUpperCase()}</small>
            </div>
            <h3>{insights.title}</h3>
            <p>{insights.description}</p>
          </div>
          <div className="bento-stage capability">
            <div className="bento-window">
              <div className="window-bar">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <span>FUSION / AI INSIGHTS</span>
                <small>
                  <b className="status" /> INTERACTIVE
                </small>
              </div>
              <InsightsDemo />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Prototype 02: Sticky Scrollytelling Showcase (for 05 / Use Cases)          */
/* -------------------------------------------------------------------------- */
function StickyScrollytellingDemo({ cases }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const els = refs.current.filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.stepIndex);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (i) => {
    setActive(i);
    refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section className="wrap section demo-section" id="demo-sticky">
      <div className="demo-tag-row">
        <span className="demo-pill">PROTOTYPE 02</span>
        <span className="demo-tag-desc">
          Sticky Scrollytelling Split — scroll or click chapters on the left while the live demo stays pinned
        </span>
      </div>
      <div className="eyebrow">05 / MANUFACTURING USE CASES</div>
      <div className="section-heading">
        <h2>
          From factory data to
          <br />
          <span>decisions that matter.</span>
        </h2>
        <div className="heading-description">
          <p>
            Scroll through real operational questions. Each chapter highlights how Fusion connects
            context and updates the pinned investigation view automatically.
          </p>
        </div>
      </div>

      <div className="sticky-layout">
        <div className="sticky-chapters">
          <div className="sticky-rail" aria-hidden="true">
            <div
              className="sticky-rail-fill"
              style={{ height: `${((active + 1) / cases.length) * 100}%` }}
            />
          </div>
          {cases.map((c, i) => (
            <article
              key={c.name}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-step-index={i}
              className={'sticky-chapter ' + (active === i ? 'is-active' : '')}
              onClick={() => jumpTo(i)}
            >
              <div className="sticky-chapter-head">
                <span className="sticky-index">0{i + 1}</span>
                <small>{c.name.toUpperCase()}</small>
              </div>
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
              <div className="sticky-gain">
                <ArrowUpRight size={16} />
                <span>{gains[i]}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="sticky-stage-col">
          <div className="sticky-stage-pin">
            <div className="sticky-stage-indicator">
              {cases.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  className={active === i ? 'is-active' : ''}
                  onClick={() => jumpTo(i)}
                >
                  <span>0{i + 1}</span> {c.name}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="sticky-stage-frame"
              >
                <UsecaseDemo scenario={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Prototype 02A: Scroll-Driven Sticky Investigation Console (Hybrid 02 + 03) */
/* -------------------------------------------------------------------------- */
function StickyInvestigationConsoleDemo({ cases }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const els = refs.current.filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.stepIndex);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (i) => {
    setActive(i);
    refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const current = cases[active];
  const sources = consoleSources[active];

  return (
    <section className="wrap section demo-section" id="demo-sticky-console">
      <div className="demo-tag-row">
        <span className="demo-pill">OPTION A · HYBRID</span>
        <span className="demo-tag-desc">
          Scroll-Driven Sticky Investigation Console — scrolling walks through all 3 use cases while the live Ask Fusion console &amp; sources update pinned on the right
        </span>
      </div>
      <div className="eyebrow">05 / MANUFACTURING USE CASES</div>
      <div className="section-heading">
        <h2>
          From factory data to
          <br />
          <span>decisions that matter.</span>
        </h2>
        <div className="heading-description">
          <p>
            Scroll or select a scenario to see which factory sources connect automatically and how
            Fusion turns fragmented evidence into clear next checks.
          </p>
        </div>
      </div>

      <div className="sticky-layout sticky-console-layout">
        <div className="sticky-chapters">
          <div className="sticky-rail" aria-hidden="true">
            <div
              className="sticky-rail-fill"
              style={{ height: `${((active + 1) / cases.length) * 100}%` }}
            />
          </div>
          {cases.map((c, i) => (
            <article
              key={c.name}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-step-index={i}
              className={'sticky-chapter ' + (active === i ? 'is-active' : '')}
              onClick={() => jumpTo(i)}
            >
              <div className="sticky-chapter-head">
                <span className="sticky-index">0{i + 1}</span>
                <small>{c.name.toUpperCase()}</small>
                <span className="sticky-source-count">
                  {consoleSources[i].filter((s) => s.active).length} sources linked
                </span>
              </div>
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
              <div className="sticky-gain">
                <ArrowUpRight size={16} />
                <span>{gains[i]}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="sticky-stage-col">
          <div className="sticky-stage-pin">
            <div className="sticky-console-shell">
              <div className="sticky-console-head">
                <div className="sticky-console-prompt">
                  <span className="console-query-icon">
                    <Sparkles size={14} />
                  </span>
                  <div className="sticky-prompt-copy">
                    <small>ASK FUSION · SCENARIO 0{active + 1}</small>
                    <strong>{current.title}</strong>
                  </div>
                  <div className="sticky-console-dots" role="tablist" aria-label="Jump to scenario">
                    {cases.map((c, i) => (
                      <button
                        key={c.name}
                        type="button"
                        role="tab"
                        aria-selected={active === i}
                        aria-label={`Scenario 0${i + 1}: ${c.name}`}
                        className={active === i ? 'is-active' : ''}
                        onClick={() => jumpTo(i)}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sticky-sources-strip" aria-label="Connected data sources">
                  <span className="sticky-sources-label">SOURCES</span>
                  <div className="sticky-sources-pills">
                    {sources.map((src) => {
                      const Icon = src.icon;
                      return (
                        <span
                          key={src.name}
                          className={'sticky-source-pill ' + (src.active ? 'is-linked' : 'is-idle')}
                        >
                          <Icon size={11} />
                          {src.name}
                          <i aria-hidden="true" />
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="sticky-console-body"
                >
                  <UsecaseDemo scenario={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Prototype 02B: 3 Question Cards + Auto-Preview 3-Pane Console (Option B)   */
/* -------------------------------------------------------------------------- */
const cardMeta = [
  '4 sources · Inspection, MES, telemetry & maintenance',
  '2 core sources · Orders, shifts & machine states',
  '3 sources · Telemetry, work orders & stop events',
];

function QuestionCardConsoleDemo({ cases }) {
  const [scenario, setScenario] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() => {
    try {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return true;
    }
  });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!autoPlay || hovered) return;
    const id = window.setInterval(() => {
      setScenario((s) => (s + 1) % cases.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [autoPlay, hovered, cases.length]);

  const selectScenario = (i) => {
    setScenario(i);
    setAutoPlay(false);
  };

  const current = cases[scenario];
  const sources = consoleSources[scenario];

  return (
    <section className="wrap section demo-section" id="demo-card-console">
      <div className="demo-tag-row">
        <span className="demo-pill">OPTION B · COMPACT</span>
        <span className="demo-tag-desc">
          3 Prominent Question Cards + 3-Pane Investigation Console — unmistakably clickable with gentle auto-preview (pauses on hover or click)
        </span>
      </div>
      <div className="eyebrow">05 / MANUFACTURING USE CASES</div>
      <div className="section-heading">
        <h2>
          From factory data to
          <br />
          <span>decisions that matter.</span>
        </h2>
        <div className="heading-description">
          <p>
            Choose a real shop-floor question below to explore the connected data sources, live
            visual evidence, and recommended next validation step.
          </p>
        </div>
      </div>

      <div
        className="qconsole-wrap"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="qcard-grid" role="tablist" aria-label="Select a manufacturing scenario">
          {cases.map((c, i) => {
            const isActive = scenario === i;
            return (
              <button
                key={c.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={'qcard ' + (isActive ? 'is-active' : '')}
                onClick={() => selectScenario(i)}
              >
                <div className="qcard-top">
                  <span className="qcard-num">0{i + 1}</span>
                  <span className="qcard-cat">{c.name.toUpperCase()}</span>
                  <ArrowUpRight size={14} className="qcard-arrow" />
                </div>
                <strong className="qcard-question">{c.title}</strong>
                <small className="qcard-meta">{cardMeta[i]}</small>
                <span className="qcard-progress" aria-hidden="true">
                  {isActive && autoPlay && !hovered ? (
                    <i key={`run-${scenario}`} className="qcard-progress-fill is-running" />
                  ) : isActive ? (
                    <i className="qcard-progress-fill is-static" />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <div className="console-shell qconsole-shell">
          <div className="qconsole-status-bar">
            <div className="qconsole-active-prompt">
              <span className="console-query-icon">
                <Sparkles size={14} />
              </span>
              <span className="console-query-label">ACTIVE INVESTIGATION</span>
              <strong>{current.title}</strong>
            </div>
            <button
              type="button"
              className="qconsole-auto-btn"
              onClick={() => setAutoPlay((v) => !v)}
              aria-pressed={autoPlay}
            >
              {autoPlay ? <Pause size={11} /> : <Play size={11} />}
              {autoPlay ? (hovered ? 'Paused on hover' : 'Auto-preview on') : 'Resume auto-preview'}
            </button>
          </div>

          <div className="console-board">
            <aside className="console-rail console-sources">
              <div className="console-rail-title">CONNECTED SOURCES</div>
              <div className="console-source-list">
                {sources.map((src) => {
                  const Icon = src.icon;
                  return (
                    <div
                      key={src.name}
                      className={'console-source-item ' + (src.active ? 'is-linked' : 'is-idle')}
                    >
                      <span className="console-source-icon">
                        <Icon size={14} />
                      </span>
                      <div>
                        <strong>{src.name}</strong>
                        <small>{src.meta}</small>
                      </div>
                      <i className="console-link-dot" aria-hidden="true" />
                    </div>
                  );
                })}
              </div>
              <div className="console-source-foot">
                {sources.filter((s) => s.active).length} of {sources.length} sources correlated in
                canonical view
              </div>
            </aside>

            <div className="console-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  style={{ height: '100%' }}
                >
                  <UsecaseDemo scenario={scenario} />
                </motion.div>
              </AnimatePresence>
            </div>

            <aside className="console-rail console-trace">
              <div className="console-rail-title">INVESTIGATION TRACE</div>
              <p className="console-trace-summary">{current.body}</p>
              <ol className="console-steps">
                {current.steps.map(([a, b], i) => (
                  <li key={a}>
                    <span>0{i + 1}</span>
                    <div>
                      <strong>{a}</strong>
                      <small>{b}</small>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="console-outcome">
                <small>WHAT THE TEAM GAINS</small>
                <p>{gains[scenario]}</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Prototype 03: Prompt-Driven Investigation Console (for 05 / Use Cases)     */
/* -------------------------------------------------------------------------- */
function InvestigationConsoleDemo({ cases }) {
  const [scenario, setScenario] = useState(0);
  const current = cases[scenario];
  const sources = consoleSources[scenario];

  return (
    <section className="wrap section demo-section" id="demo-console">
      <div className="demo-tag-row">
        <span className="demo-pill">PROTOTYPE 03</span>
        <span className="demo-tag-desc">
          Prompt-Driven Investigation Console — query bar + 3-pane sources, live evidence, and reasoning trace
        </span>
      </div>
      <div className="eyebrow">05 / MANUFACTURING USE CASES</div>
      <div className="section-heading">
        <h2>
          From factory data to
          <br />
          <span>decisions that matter.</span>
        </h2>
        <div className="heading-description">
          <p>
            Select an operational question to inspect which factory sources connect, how patterns
            surface, and what teams validate next.
          </p>
        </div>
      </div>

      <div className="console-shell">
        <div className="console-topbar">
          <div className="console-query-box">
            <span className="console-query-icon">
              <Sparkles size={15} />
            </span>
            <span className="console-query-label">ASK FUSION</span>
            <strong className="console-query-text">{current.title}</strong>
            <span className="console-query-status">
              <b className="status" /> EVIDENCE READY
            </span>
          </div>
          <div className="console-chips" role="tablist" aria-label="Operational questions">
            <span className="console-chips-label">
              <Search size={12} /> Try a scenario:
            </span>
            {cases.map((c, i) => (
              <button
                key={c.name}
                type="button"
                role="tab"
                aria-selected={scenario === i}
                className={'console-chip ' + (scenario === i ? 'is-active' : '')}
                onClick={() => setScenario(i)}
              >
                <span>0{i + 1}</span>
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="console-board">
          {/* Left Rail: Connected Sources */}
          <aside className="console-rail console-sources">
            <div className="console-rail-title">CONNECTED SOURCES</div>
            <div className="console-source-list">
              {sources.map((src) => {
                const Icon = src.icon;
                return (
                  <div
                    key={src.name}
                    className={'console-source-item ' + (src.active ? 'is-linked' : 'is-idle')}
                  >
                    <span className="console-source-icon">
                      <Icon size={14} />
                    </span>
                    <div>
                      <strong>{src.name}</strong>
                      <small>{src.meta}</small>
                    </div>
                    <i className="console-link-dot" aria-hidden="true" />
                  </div>
                );
              })}
            </div>
            <div className="console-source-foot">
              {sources.filter((s) => s.active).length} of {sources.length} sources correlated in
              canonical view
            </div>
          </aside>

          {/* Center Main Stage: Live UsecaseDemo */}
          <div className="console-center">
            <UsecaseDemo scenario={scenario} />
          </div>

          {/* Right Rail: Investigation Steps & Outcome */}
          <aside className="console-rail console-trace">
            <div className="console-rail-title">INVESTIGATION TRACE</div>
            <p className="console-trace-summary">{current.body}</p>
            <ol className="console-steps">
              {current.steps.map(([a, b], i) => (
                <li key={a}>
                  <span>0{i + 1}</span>
                  <div>
                    <strong>{a}</strong>
                    <small>{b}</small>
                  </div>
                </li>
              ))}
            </ol>
            <div className="console-outcome">
              <small>WHAT THE TEAM GAINS</small>
              <p>{gains[scenario]}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Prototype 04: Widescreen Peek Carousel / Stacked Deck (for 05 / Use Cases) */
/* -------------------------------------------------------------------------- */
function PeekCarouselDemo({ cases }) {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i + cases.length - 1) % cases.length);
  const next = () => setIndex((i) => (i + 1) % cases.length);

  return (
    <section className="section demo-section carousel-section" id="demo-carousel">
      <div className="wrap">
        <div className="demo-tag-row">
          <span className="demo-pill">PROTOTYPE 04</span>
          <span className="demo-tag-desc">
            Widescreen Peek Carousel — active scenario centered with adjacent scenarios peeking at the edges
          </span>
        </div>
        <div className="eyebrow">05 / MANUFACTURING USE CASES</div>
        <div className="section-heading carousel-header">
          <h2>
            From factory data to
            <br />
            <span>decisions that matter.</span>
          </h2>
          <div className="carousel-controls">
            <span className="carousel-counter">
              <strong>0{index + 1}</strong> / 0{cases.length}
            </span>
            <button
              type="button"
              className="carousel-arrow"
              onClick={prev}
              aria-label="Previous use case"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={next}
              aria-label="Next use case"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ '--active-index': index }}
        >
          {cases.map((c, i) => {
            const isActive = i === index;
            return (
              <div
                key={c.name}
                className={'carousel-slide ' + (isActive ? 'is-active' : 'is-peek')}
                onClick={() => !isActive && setIndex(i)}
              >
                <div className="carousel-card">
                  <div className="carousel-card-copy">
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
                        <p>{gains[i]}</p>
                      </div>
                    </div>
                  </div>
                  <div className="carousel-card-demo">
                    <UsecaseDemo scenario={i} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="wrap carousel-dots" role="tablist" aria-label="Select use case slide">
        {cases.map((c, i) => (
          <button
            key={c.name}
            type="button"
            role="tab"
            aria-selected={index === i}
            className={'carousel-dot-btn ' + (index === i ? 'is-active' : '')}
            onClick={() => setIndex(i)}
          >
            <span>0{i + 1}</span> {c.name}
          </button>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Main /demo Sandbox Page                                                    */
/* -------------------------------------------------------------------------- */
export default function LayoutDemos({ capabilities, cases, theme, setTheme, onBack }) {
  return (
    <div data-theme={theme} className="original-layout demo-page">
      <header className="demo-header">
        <div className="nav-wrap">
          <a
            className="brand"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            aria-label="Back to FuMind home"
          >
            <img className="brand-logo" src={fumindLogo} alt="" width="28" height="28" />
            FuMind<span>.</span>
          </a>

          <nav className="demo-nav" aria-label="Layout prototypes">
            <a href="#demo-bento">01 Bento</a>
            <a href="#demo-sticky">02 Scroll</a>
            <a href="#demo-sticky-console">Option A · Sticky Console</a>
            <a href="#demo-card-console">Option B · Card Console</a>
            <a href="#demo-console">03 Console</a>
            <a href="#demo-carousel">04 Carousel</a>
          </nav>

          <div className="demo-header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              className="button demo-back-btn"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
            >
              <ArrowLeft size={14} /> Main site
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="wrap demo-intro">
          <div className="eyebrow">
            <span className="status" /> LAYOUT SANDBOX · /DEMO
          </div>
          <h1>
            Four layout directions
            <br />
            <span>to differentiate Sections 03 &amp; 05.</span>
          </h1>
          <p>
            Every prototype below uses your real interactive demos and supports both dark and light
            themes. Compare how each one feels, and tell me which one (or combination) you’d like to
            promote to the main page.
          </p>
          <div className="demo-jump-grid demo-jump-grid-6">
            {[
              ['#demo-bento', '01', 'Asymmetric Bento Grid', 'Best for 03 / Platform'],
              ['#demo-sticky', '02', 'Sticky Scrollytelling', 'Scroll-driven baseline'],
              ['#demo-sticky-console', 'OPT A', 'Sticky Investigation Console', 'Hybrid: Scroll + Console'],
              ['#demo-card-console', 'OPT B', 'Question Cards + Console', 'Compact + Auto-preview'],
              ['#demo-console', '03', 'Investigation Console', 'Original 3-pane concept'],
              ['#demo-carousel', '04', 'Widescreen Peek Carousel', 'Deck-style showcase'],
            ].map(([href, num, title, note]) => (
              <a key={href} href={href} className="demo-jump-card">
                <span>{num}</span>
                <strong>{title}</strong>
                <small>{note}</small>
                <ArrowRight size={14} />
              </a>
            ))}
          </div>
        </section>

        <BentoPlatformDemo capabilities={capabilities} />
        <StickyScrollytellingDemo cases={cases} />
        <StickyInvestigationConsoleDemo cases={cases} />
        <QuestionCardConsoleDemo cases={cases} />
        <InvestigationConsoleDemo cases={cases} />
        <PeekCarouselDemo cases={cases} />
      </main>
    </div>
  );
}
