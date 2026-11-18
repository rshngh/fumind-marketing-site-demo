import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Check, Database, ShieldCheck } from 'lucide-react';
import HarmonizerDemo from './HarmonizerDemo';
import { VisualizerDemo, InsightsDemo } from './CapabilityDemos';

export default function PlatformBento({ capabilities }) {
  const [harmonizer, visualizer, insights] = capabilities;
  const [handoffContext, setHandoffContext] = useState(null);
  const [handoffPulse, setHandoffPulse] = useState(false);
  const timerRef = useRef(0);
  const uid = useId().replace(/:/g, '');

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleSendContext = (ctx) => {
    setHandoffContext(ctx);
    setHandoffPulse(false);
    window.clearTimeout(timerRef.current);
    window.requestAnimationFrame(() => {
      setHandoffPulse(true);
      timerRef.current = window.setTimeout(() => setHandoffPulse(false), 1400);
    });
  };

  // End-to-end bus routes (viewBox 0 0 1000 120):
  // Exits right under Card 01's Canonical Entity (x=800), routes into the centered
  // Published Canonical Data gate (x=500), then forks cleanly into 02 (x=242) & 03 (x=758).
  const trunkPath = 'M 800 0 L 800 18 Q 800 32 786 32 L 514 32 Q 500 32 500 46 L 500 54';
  const leftBranchPath = 'M 500 68 L 500 78 Q 500 92 486 92 L 256 92 Q 242 92 242 106 L 242 120';
  const rightBranchPath = 'M 500 68 L 500 78 Q 500 92 514 92 L 744 92 Q 758 92 758 106 L 758 120';

  const fullLeftRoute =
    'M 800 0 L 800 18 Q 800 32 786 32 L 514 32 Q 500 32 500 46 L 500 78 Q 500 92 486 92 L 256 92 Q 242 92 242 106 L 242 120';
  const fullRightRoute =
    'M 800 0 L 800 18 Q 800 32 786 32 L 514 32 Q 500 32 500 46 L 500 78 Q 500 92 514 92 L 744 92 Q 758 92 758 106 L 758 120';

  return (
    <div className="platform-bento">
      {/* Row 1: Wide Foundation Layer — Data Harmonizer */}
      <article className="pb-card pb-wide">
        <div className="pb-copy">
          <div className="pb-meta">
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
        <div className="pb-stage capability">
          <div className="pb-window">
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

      {/* Architectural Data Flow Bridge: Canonical Entity -> Published Canonical Data -> 02 & 03 */}
      <div
        className="pb-flow-bridge"
        aria-label="Approved canonical data from Data Harmonizer feeds both Data Visualizer and AI Insights"
      >
        {/* Desktop SVG bus conduits (non-scaling-stroke keeps lines crisp at all widths) */}
        <svg
          className="pb-flow-svg"
          viewBox="0 0 1000 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-rail`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--pb-flow-line-top, #67cde9)" stopOpacity="0.6" />
              <stop offset="50%" stopColor="var(--pb-flow-line-mid, #59d5c8)" stopOpacity="0.65" />
              <stop offset="100%" stopColor="var(--pb-flow-line-bot, #67cde9)" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* Static architectural conduit rails */}
          <g
            fill="none"
            stroke={`url(#${uid}-rail)`}
            strokeWidth="1.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          >
            <path d={trunkPath} />
            <path d={leftBranchPath} />
            <path d={rightBranchPath} />
          </g>

          {/* Animated data packets flowing from Canonical Entity -> Gate -> both modules */}
          <g
            fill="none"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="pb-flow-packets"
          >
            <path
              d={fullLeftRoute}
              pathLength="100"
              className="pb-flow-packet pb-flow-packet-left"
            />
            <path
              d={fullRightRoute}
              pathLength="100"
              className="pb-flow-packet pb-flow-packet-right"
            />
          </g>
        </svg>

        {/* Crisp circular docking ports on card edges */}
        <span className="pb-port pb-port-src" aria-hidden="true" />
        <span className="pb-port pb-port-left" aria-hidden="true" />
        <span className="pb-port pb-port-right" aria-hidden="true" />

        {/* Mobile vertical stem fallback */}
        <span className="pb-flow-mobile-stem" aria-hidden="true" />

        {/* Central Canonical Data Publication Gate Pill */}
        <div className="pb-canonical-gate">
          <span className="pb-gate-badge">
            <ShieldCheck size={13} />
            <span>PUBLISHED CANONICAL DATA</span>
          </span>
          <span className="pb-gate-sep" aria-hidden="true" />
          <span className="pb-gate-id">MCH-005 · LINE 5</span>
        </div>

        {/* Subtle branch micro-labels matching Figure 1 of FuMind Fusion architecture */}
        <span className="pb-branch-label pb-branch-label-left" aria-hidden="true">
          EXPLORE MERGED DATA
        </span>
        <span className="pb-branch-label pb-branch-label-right" aria-hidden="true">
          INVESTIGATE CAUSES
        </span>
      </div>

      {/* Row 2: Downstream Modules + Horizontal Analytical Context Bridge (02 -> 03) */}
      <div className="pb-downstream-grid">
        {/* Row 2 Left: Data Visualizer */}
        <article className="pb-card pb-half">
          <div className="pb-half-head">
            <div className="pb-meta">
              <span>02</span>
              <small>{visualizer.name.toUpperCase()}</small>
              <em className="pb-source-tag">
                <Database size={10} />
                MCH-005
              </em>
            </div>
            <h3>{visualizer.title}</h3>
            <p>{visualizer.description}</p>
          </div>
          <div className="pb-stage capability">
            <div className="pb-window">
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
              <VisualizerDemo onSendContext={handleSendContext} />
            </div>
          </div>
        </article>

        {/* Horizontal Analytical Context Handoff Conduit (02 Data Visualizer -> 03 AI Insights) */}
        <div
          className={`pb-handoff-bridge${handoffPulse ? ' is-pulsing' : ''}`}
          aria-hidden="true"
          title="Analytical context flows from Data Visualizer to AI Insights"
        >
          <span className="pb-handoff-rail" />
          <span className="pb-handoff-node">
            <ArrowRight size={13} />
          </span>
          <span className="pb-handoff-mobile-label">ANALYTICAL CONTEXT</span>
        </div>

        {/* Row 2 Right: AI Insights */}
        <article className={`pb-card pb-half${handoffPulse ? ' pb-card-received' : ''}`}>
          <div className="pb-half-head">
            <div className="pb-meta">
              <span>03</span>
              <small>{insights.name.toUpperCase()}</small>
              <em className="pb-source-tag">
                <Database size={10} />
                MCH-005
              </em>
            </div>
            <h3>{insights.title}</h3>
            <p>{insights.description}</p>
          </div>
          <div className="pb-stage capability">
            <div className="pb-window">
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
              <InsightsDemo receivedContext={handoffContext} />
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
