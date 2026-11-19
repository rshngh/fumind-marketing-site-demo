import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Cpu,
  Pause,
  Play,
} from 'lucide-react';
import OrbitConveyorInspection from './OrbitConveyorInspection';
import EdgeIoTSystemGraphic from './EdgeIoTSystemGraphic';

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
    overview: 'Continuous inline optical screening with real-time AI micro-defect segmentation and pneumatic divert.',
    statusChip: 'SYSTEM ACTIVE // 240 FPS · SUB-15MS GATING',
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
    overview: 'Continuous vibration and thermal condition monitoring on critical assets with SARIMA predictive forecasting.',
    statusChip: 'MQTT TELEMETRY // 3-AXIS RMS 1.77 M/S² · 31.40 °C',
    icon: Cpu,
  },
];

export function ProductVisual({ id, motionEnabled = true }) {
  if (id === 'orbit') {
    return (
      <div className="pst-iso-stage">
        <OrbitConveyorInspection
          motionEnabled={motionEnabled}
          showFloor={false}
          showTopline={false}
          showCaption={false}
          showBadges={false}
        />
      </div>
    );
  }
  return (
    <div className="pst-iso-stage">
      <EdgeIoTSystemGraphic
        motionEnabled={motionEnabled}
        showFloor={false}
        showTopline={false}
        showFootnote={false}
        showBadges={false}
      />
    </div>
  );
}

export default function ProductSuite({ motionEnabled = true, onNavigate }) {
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
                  onClick={() => onNavigate && onNavigate(`solution-${current.id}`)}
                >
                  Explore {current.name} in detail <ArrowUpRight size={15} />
                </button>
              </div>
            </div>

            <div className="ps-visual">
              <ProductVisual id={current.id} />
              <div className="pst-overview-line">
                <span className="pst-overview-dot" />
                <span>{current.overview}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function ProductSuiteTabs({ motionEnabled = true, onNavigate }) {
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
                  onClick={() => onNavigate && onNavigate(`solution-${current.id}`)}
                >
                  Explore {current.name} in detail <ArrowUpRight size={15} />
                </button>
              </div>
            </div>

            <div className="pst-window is-unpanelled">
              <div className="ps-visual pst-visual">
                <ProductVisual id={current.id} motionEnabled={motionEnabled} />
                <div className="pst-overview-line">
                  <span className="pst-overview-dot" />
                  <span>{current.overview}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
