import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Cpu,
  Layers,
  Sparkles,
  Pause,
  Play,
  Radio,
  FileText,
  ShieldCheck,
} from 'lucide-react';

export const products = [
  {
    id: 'orbit',
    name: 'Orbit',
    category: 'IMAGE QUALITY',
    shortDesc: 'No-code deep learning vision for inline defect inspection',
    headline: 'Automated visual inspection without custom software.',
    description:
      'Orbit connects directly to existing line cameras to segment micro-defects in real time—cutting manual inspection effort by up to 80% without line stoppages.',
    highlights: [
      'Non-invasive deployment on existing line cameras',
      'Pixel-level defect segmentation for hairline scratches',
      'Line-side REST API integration for automated gating',
    ],
    fusionLink: 'Streams defect classifications and visual QA records into Fusion.',
    icon: Compass,
  },
  {
    id: 'edgeiot',
    name: 'EdgeIoT',
    category: 'SHOP-FLOOR CONNECTIVITY',
    shortDesc: 'Plug-and-play edge hardware for legacy machines',
    headline: 'Bring brownfield machines online without replacing them.',
    description:
      'EdgeIoT connects legacy shop-floor equipment directly to modern software—capturing reliable machine signals across mixed-vendor environments.',
    highlights: [
      'Plug-and-play deployment on legacy brownfield assets',
      'Reliable real-time signal capture across mixed controllers',
      'Built for continuous shop-floor streaming',
    ],
    fusionLink: 'Streams live equipment telemetry straight into FuMind Fusion.',
    icon: Cpu,
  },
  {
    id: 'genmes',
    name: 'GenMES',
    category: 'PRODUCTION EXECUTION',
    shortDesc: 'Next-generation MES for modern factory execution',
    headline: 'Streamline shift execution and production tracking.',
    description:
      'GenMES brings production orders, operations, and shop-floor workflows together in an adaptable execution layer designed around real factory teams.',
    highlights: [
      'Order, shift, and operation tracking in one workflow',
      'Real-time production visibility across lines',
      'Structured execution context for downstream analysis',
    ],
    fusionLink: 'Supplies structured order, batch, and shift context to Fusion.',
    icon: Layers,
  },
  {
    id: 'mentor',
    name: 'Mentor',
    category: 'GUIDED INTELLIGENCE',
    shortDesc: 'AI-guided assistance for manufacturing teams',
    headline: 'Put operational knowledge within reach of every team.',
    description:
      'Mentor supports shop-floor and engineering teams with guided industrial AI assistance—helping people navigate procedures, operational context, and everyday decisions.',
    highlights: [
      'Context-aware guidance for factory and engineering teams',
      'Faster access to operational and process knowledge',
      'Designed around human-in-the-loop workflows',
    ],
    fusionLink: 'Grounded in approved operational context and technical documentation.',
    icon: Sparkles,
  },
];

function OrbitVisual() {
  const drivers = [
    ['Tool changeover', 42, true],
    ['Micro-stops', 28, false],
    ['Material wait', 18, false],
    ['Planned checks', 12, false],
  ];
  return (
    <div className="ps-mock ps-mock-orbit">
      <div className="ps-mock-bar">
        <small>LINE 05 · OEE OVERVIEW</small>
        <span className="ps-live-tag">
          <i /> ILLUSTRATIVE VIEW
        </span>
      </div>
      <div className="ps-orbit-top">
        <div className="ps-oee-ring" aria-hidden="true">
          <svg viewBox="0 0 88 88">
            <circle cx="44" cy="44" r="35" className="ps-ring-track" />
            <circle
              cx="44"
              cy="44"
              r="35"
              className="ps-ring-value"
              strokeDasharray="185 220"
            />
          </svg>
          <div>
            <strong>84.2%</strong>
            <small>OEE</small>
          </div>
        </div>
        <div className="ps-kpi-stack">
          <div>
            <small>AVAILABILITY</small>
            <strong>91.0%</strong>
          </div>
          <div>
            <small>PERFORMANCE</small>
            <strong>94.8%</strong>
          </div>
          <div>
            <small>QUALITY</small>
            <strong className="is-good">97.4%</strong>
          </div>
        </div>
      </div>
      <div className="ps-driver-list">
        <small className="ps-sublabel">CLASSIFIED DOWNTIME DRIVERS</small>
        {drivers.map(([label, pct, highlight]) => (
          <div className="ps-driver-row" key={label}>
            <div>
              <span>{label}</span>
              <strong>{pct}%</strong>
            </div>
            <div className="ps-driver-track">
              <i className={highlight ? 'is-amber' : ''} style={{ width: `${pct * 2.1}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EdgeIoTVisual() {
  const assets = [
    ['CNC Press #04', 'Modbus / Serial'],
    ['Legacy PLC Line 2', 'OPC UA / I/O'],
    ['Thermal Sensors', '4–20mA Analog'],
  ];
  return (
    <div className="ps-mock ps-mock-edge">
      <div className="ps-mock-bar">
        <small>EDGE GATEWAY · LIVE BRIDGE</small>
        <span className="ps-live-tag">
          <i /> PLUG &amp; PLAY
        </span>
      </div>
      <div className="ps-edge-diagram">
        <div className="ps-edge-assets">
          {assets.map(([name, proto]) => (
            <div className="ps-edge-asset" key={name}>
              <Radio size={12} />
              <div>
                <strong>{name}</strong>
                <small>{proto}</small>
              </div>
              <b className="ps-signal-dot" />
            </div>
          ))}
        </div>
        <div className="ps-edge-wires" aria-hidden="true">
          <svg viewBox="0 0 54 156" preserveAspectRatio="none">
            {['M0 24 C26 24 22 78 54 78', 'M0 78 H54', 'M0 132 C26 132 22 78 54 78'].map(
              (d, i) => (
                <g key={d}>
                  <path d={d} className="ps-wire-track" />
                  <path
                    d={d}
                    pathLength="100"
                    className="ps-wire-pulse"
                    style={{ animationDelay: `${i * 0.6}s` }}
                  />
                </g>
              )
            )}
          </svg>
        </div>
        <div className="ps-edge-hub">
          <span className="ps-edge-hub-icon">
            <Cpu size={18} />
          </span>
          <small>EDGE GATEWAY</small>
          <strong>EdgeIoT</strong>
          <div className="ps-edge-stats">
            <span>Local buffer</span>
            <span>Secure stream</span>
          </div>
          <div className="ps-edge-target">→ FuMind Fusion</div>
        </div>
      </div>
    </div>
  );
}

function GenMESVisual() {
  const orders = [
    ['WO-4821', 'Housing Batch B05', 'Line 5 · Op 20', 'Running', 78, 'is-running'],
    ['WO-4822', 'Rotor Assembly', 'Line 5 · Op 10', 'Queued', 0, 'is-queued'],
    ['WO-4819', 'Gear Casing B04', 'Line 3 · Op 30', 'Complete', 100, 'is-done'],
  ];
  return (
    <div className="ps-mock ps-mock-mes">
      <div className="ps-mock-bar">
        <small>SHIFT EXECUTION · ACTIVE ORDERS</small>
        <span className="ps-live-tag">
          <i /> SHIFT B
        </span>
      </div>
      <div className="ps-mes-list">
        {orders.map(([id, title, station, state, pct, cls]) => (
          <div className={'ps-mes-row ' + cls} key={id}>
            <div className="ps-mes-top">
              <span className="ps-mes-id">{id}</span>
              <strong>{title}</strong>
              <span className={'ps-mes-status ' + cls}>{state}</span>
            </div>
            <div className="ps-mes-meta">
              <small>{station}</small>
              <small>{pct}% complete</small>
            </div>
            <div className="ps-mes-bar">
              <i style={{ width: `${Math.max(pct, 4)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MentorVisual() {
  return (
    <div className="ps-mock ps-mock-mentor">
      <div className="ps-mock-bar">
        <small>GUIDED ASSISTANT · CONTEXTUAL HELP</small>
        <span className="ps-live-tag">
          <i /> GROUNDED
        </span>
      </div>
      <div className="ps-mentor-q">
        What checks should we run after a Line 5 changeover?
      </div>
      <div className="ps-mentor-a">
        <div className="ps-mentor-a-head">
          <Sparkles size={13} />
          <small>GUIDED CHECKLIST</small>
        </div>
        <ol>
          <li>
            <span>01</span>Verify fixture offset against the active setup sheet.
          </li>
          <li>
            <span>02</span>Confirm first-piece inspection before full shift release.
          </li>
        </ol>
        <div className="ps-mentor-sources">
          <span>
            <FileText size={10} /> SOP-204
          </span>
          <span>
            <ShieldCheck size={10} /> Changeover log
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProductVisual({ id }) {
  if (id === 'orbit') return <OrbitVisual />;
  if (id === 'edgeiot') return <EdgeIoTVisual />;
  if (id === 'genmes') return <GenMESVisual />;
  return <MentorVisual />;
}

export default function ProductSuite({ motionEnabled = true }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const canAutoPlay = autoPlay && motionEnabled && !reduced;

  useEffect(() => {
    if (!canAutoPlay || hovered) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % products.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [canAutoPlay, hovered]);

  const selectProduct = (i) => {
    setActive(i);
    setAutoPlay(false);
  };

  const current = products[active];
  const ActiveIcon = current.icon;

  return (
    <div
      className="product-suite"
      id="products"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="ps-header">
        <div>
          <div className="eyebrow">THE FUMIND PORTFOLIO</div>
          <p>
            Fusion is part of a wider FuMind suite built for different manufacturing needs. Select a
            product to preview its role in the factory stack.
          </p>
        </div>
        {motionEnabled && !reduced && (
          <button
            type="button"
            className="ps-auto-btn"
            onClick={() => setAutoPlay((v) => !v)}
            aria-pressed={autoPlay}
          >
            {autoPlay ? <Pause size={11} /> : <Play size={11} />}
            {autoPlay ? (hovered ? 'Paused on hover' : 'Auto-preview on') : 'Resume auto-preview'}
          </button>
        )}
      </div>

      <div className="ps-card-grid" role="tablist" aria-label="FuMind product suite">
        {products.map((p, i) => {
          const Icon = p.icon;
          const isActive = active === i;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`suite-tab-${p.id}`}
              aria-controls="suite-panel"
              aria-selected={isActive}
              className={'ps-card ' + (isActive ? 'is-active' : '')}
              onClick={() => selectProduct(i)}
            >
              <div className="ps-card-top">
                <span className="ps-card-icon" aria-hidden="true">
                  <Icon size={15} />
                </span>
                <span className="ps-card-num">0{i + 1}</span>
                <ArrowUpRight size={14} className="ps-card-arrow" />
              </div>
              <strong className="ps-card-name">{p.name}</strong>
              <small className="ps-card-desc">{p.shortDesc}</small>
              <span className="ps-progress" aria-hidden="true">
                {isActive && canAutoPlay && !hovered ? (
                  <i key={`ps-run-${active}`} className="ps-progress-fill is-running" />
                ) : isActive ? (
                  <i className="ps-progress-fill is-static" />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="ps-window"
        id="suite-panel"
        role="tabpanel"
        aria-labelledby={`suite-tab-${current.id}`}
      >
        <div className="window-bar">
          <span>
            <i />
            <i />
            <i />
          </span>
          <span>FUMIND SUITE / {current.name.toUpperCase()}</span>
          <small>
            <b className="status" /> {current.category}
          </small>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={motionEnabled && !reduced ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionEnabled && !reduced ? { opacity: 0, y: -6 } : undefined}
            transition={{ duration: 0.2 }}
            className="ps-spotlight"
          >
            <div className="ps-main">
              <div className="ps-product-badge">
                <span className="ps-badge-icon" aria-hidden="true">
                  <ActiveIcon size={16} />
                </span>
                <strong>FuMind {current.name}</strong>
                <span>· {current.category}</span>
              </div>
              <h3>{current.headline}</h3>
              <p>{current.description}</p>
              <ul className="ps-highlights">
                {current.highlights.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="ps-cta-row">
                <button
                  type="button"
                  className="button primary ps-detail-btn"
                  aria-disabled="true"
                >
                  Explore {current.name} in detail <ArrowUpRight size={15} />
                </button>
                <small className="ps-coming-note">Dedicated product page coming soon</small>
              </div>
            </div>

            <div className="ps-visual">
              <ProductVisual id={current.id} />
              <div className="ps-fusion-note">
                <span className="status" />
                <span>{current.fusionLink}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ProductSuiteTabs({ motionEnabled = true }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = products[active];
  const ActiveIcon = current.icon;

  return (
    <div className="product-suite-tabs">
      <div className="pst-tabs" role="tablist" aria-label="FuMind product suite tabs">
        {products.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            id={`pst-tab-${p.id}`}
            aria-controls="pst-panel"
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
                e.preventDefault();
                const next =
                  e.key === 'Home'
                    ? 0
                    : e.key === 'End'
                      ? products.length - 1
                      : (i + (e.key === 'ArrowRight' ? 1 : products.length - 1)) % products.length;
                setActive(next);
                document.getElementById(`pst-tab-${products[next].id}`)?.focus();
              }
            }}
          >
            <span>0{i + 1}</span>
            {p.name}
            <ArrowUpRight size={15} />
          </button>
        ))}
      </div>

      <div
        className="pst-body"
        id="pst-panel"
        role="tabpanel"
        aria-labelledby={`pst-tab-${current.id}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={motionEnabled && !reduced ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionEnabled && !reduced ? { opacity: 0, y: -6 } : undefined}
            transition={{ duration: 0.2 }}
            className="pst-split"
          >
            <div className="pst-copy">
              <div className="eyebrow">
                <ActiveIcon size={13} /> FUMIND {current.name.toUpperCase()} · {current.category}
              </div>
              <h3>{current.headline}</h3>
              <p>{current.description}</p>
              <ul className="ps-highlights">
                {current.highlights.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="ps-cta-row">
                <button
                  type="button"
                  className="button primary ps-detail-btn"
                  aria-disabled="true"
                >
                  Explore {current.name} in detail <ArrowUpRight size={15} />
                </button>
                <small className="ps-coming-note">Dedicated product page coming soon</small>
              </div>
            </div>

            <div className="pst-window">
              <div className="window-bar">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <span>FUMIND SUITE / {current.name.toUpperCase()}</span>
                <small>
                  <b className="status" /> CONCEPT VIEW
                </small>
              </div>
              <div className="ps-visual pst-visual">
                <ProductVisual id={current.id} />
                <div className="ps-fusion-note">
                  <span className="status" />
                  <span>{current.fusionLink}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
