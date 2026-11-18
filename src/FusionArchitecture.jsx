import React, { useState } from 'react';
import { Factory, Database, ScanLine, Network, Sparkles } from 'lucide-react';
import './fusion-architecture.css';
import FusionStack from './FusionStack';

const sources = [
  {
    id: 'machines',
    y: 79,
    portY: 128,
    Icon: Factory,
    title: 'Machines & controllers',
    detail: 'Equipment signals · PLC events',
    caption: 'Ingests live machine telemetry, controller states, and alarm events.',
  },
  {
    id: 'mes',
    y: 205,
    portY: 254,
    Icon: Database,
    title: 'MES & ERP',
    detail: 'Orders · operations · context',
    caption: 'Maps work orders, batches, and shifts onto canonical machines and lines.',
  },
  {
    id: 'quality',
    y: 331,
    portY: 380,
    Icon: ScanLine,
    title: 'Inspection & files',
    detail: 'Measurements · CSV · PDF',
    caption: 'Links quality measurements, spreadsheets, and maintenance PDFs with lineage.',
  },
];

const destinations = [
  {
    id: 'context',
    y: 126,
    portY: 181,
    Icon: Network,
    title: 'Connected operational context',
    detail: 'Canonical entities · lineage · quality',
    caption: 'Publishes approved canonical records with provenance and quality metadata.',
  },
  {
    id: 'analysis',
    y: 282,
    portY: 337,
    Icon: Sparkles,
    title: 'Analysis & investigation',
    detail: 'Visualizations · evidence · hypotheses',
    caption: 'Powers traceable KPI drill-downs and evidence-linked investigation.',
  },
];

function Stream({ d, index, portX, portY, state }) {
  return (
    <g className={'arch-stream-group is-' + state}>
      <path d={d} fill="none" stroke="#58dcfa" strokeWidth="7" opacity=".06" className="fusion-stream-halo" />
      <path d={d} fill="none" stroke="#2b7ea3" strokeWidth="1.15" opacity=".68" className="fusion-stream-track" />
      <path
        d={d}
        className="fusion-stream"
        pathLength="100"
        style={{ animationDelay: `${-index * 1.05}s` }}
      />
      <circle r="2.6" fill="#c4f6ff" className="fusion-port" cx={portX} cy={portY} />
    </g>
  );
}

export default function FusionArchitecture() {
  const [active, setActive] = useState(null);

  const isSourceLit = (id) =>
    !active || active === id || active === 'context' || active === 'analysis';
  const isDestLit = (id) =>
    !active || active === id || sources.some((s) => s.id === active);

  const getStreamState = (side, id) => {
    if (!active) return 'idle';
    if (side === 'in') {
      return active === id || active === 'context' || active === 'analysis' ? 'lit' : 'dim';
    }
    return active === id || sources.some((s) => s.id === active) ? 'lit' : 'dim';
  };

  const activeCaption =
    sources.find((s) => s.id === active)?.caption ||
    destinations.find((d) => d.id === active)?.caption ||
    'Connect · Contextualize · Govern';

  return (
    <div
      className="architecture graphic-panel advanced-architecture"
      tabIndex="0"
      aria-label="Animated Fusion architecture; scroll horizontally on small screens"
      onMouseLeave={() => setActive(null)}
    >
      <svg
        viewBox="0 60 1100 390"
        role="img"
        aria-label="Three manufacturing sources flow into a layered FuMind Fusion intelligence core, connecting to trusted operational context and evidence-linked investigation"
      >
        <defs>
          <radialGradient id="arch-halo">
            <stop stopColor="#58dcfa" stopOpacity=".22" />
            <stop offset=".55" stopColor="#1d7ba3" stopOpacity=".07" />
            <stop offset="1" stopColor="#081520" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arch-stream">
            <stop stopColor="#58dcfa" />
            <stop offset=".55" stopColor="#8ce4fc" />
            <stop offset="1" stopColor="#e6fbff" />
          </linearGradient>
        </defs>

        <ellipse className="arch-halo-glow" cx="550" cy="265" rx="275" ry="240" fill="url(#arch-halo)" />
        <g className="arch-floor" stroke="#58b8dc" strokeWidth=".55" fill="none" opacity=".16">
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              <path d={`M ${355 + i * 24} 350 L ${550 + i * 24} 445`} />
              <path d={`M ${550 - i * 24} 445 L ${745 - i * 24} 350`} />
            </g>
          ))}
        </g>

        {sources.map((s, i) => (
          <Stream
            key={s.id}
            index={i}
            portX={278}
            portY={s.portY}
            state={getStreamState('in', s.id)}
            d={`M 278 ${s.portY} C 370 ${s.portY} 375 237 448 237`}
          />
        ))}
        {destinations.map((d, i) => (
          <Stream
            key={d.id}
            index={i + 3}
            portX={766}
            portY={d.portY}
            state={getStreamState('out', d.id)}
            d={`M 652 237 C 716 237 698 ${d.portY} 766 ${d.portY}`}
          />
        ))}

        {sources.map((s) => {
          const Icon = s.Icon;
          return (
            <g
              key={s.id}
              transform={`translate(34 ${s.y})`}
              className={'arch-system arch-node-card' + (isSourceLit(s.id) ? ' is-lit' : ' is-dim') + (active === s.id ? ' is-selected' : '')}
              tabIndex="0"
              role="button"
              aria-label={`${s.title}: ${s.caption}`}
              onMouseEnter={() => setActive(s.id)}
              onFocus={() => setActive(s.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((curr) => (curr === s.id ? null : s.id))}
            >
              <rect className="arch-hit" x="4" y="14" width="242" height="68" rx="8" fill="transparent" />
              <rect className="arch-icon-plate" x="10" y="23" width="43" height="43" rx="10" />
              <Icon x="19" y="32" width="25" height="25" color="#8ce4fc" strokeWidth="1.3" />
              <text x="66" y="42" className="arch-title">
                {s.title}
              </text>
              <text x="66" y="64" className="arch-detail">
                {s.detail}
              </text>
            </g>
          );
        })}

        <g transform="translate(550 275) scale(1.45)">
          <g className="shared-fusion-core">
            <FusionStack />
          </g>
        </g>
        <text x="550" y="388" textAnchor="middle" className="advanced-wordmark">
          FuMind Fusion
        </text>
        <text x="550" y="414" textAnchor="middle" className="arch-detail arch-live-caption">
          {activeCaption}
        </text>

        {destinations.map((d) => {
          const Icon = d.Icon;
          return (
            <g
              key={d.id}
              transform={`translate(766 ${d.y})`}
              className={'arch-system arch-node-card' + (isDestLit(d.id) ? ' is-lit' : ' is-dim') + (active === d.id ? ' is-selected' : '')}
              tabIndex="0"
              role="button"
              aria-label={`${d.title}: ${d.caption}`}
              onMouseEnter={() => setActive(d.id)}
              onFocus={() => setActive(d.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((curr) => (curr === d.id ? null : d.id))}
            >
              <rect className="arch-hit" x="4" y="16" width="290" height="68" rx="8" fill="transparent" />
              <rect className="arch-icon-plate" x="10" y="25" width="43" height="43" rx="10" />
              <Icon x="19" y="34" width="25" height="25" color="#8ce4fc" strokeWidth="1.3" />
              <text x="66" y="44" className="arch-title">
                {d.title}
              </text>
              <text x="66" y="66" className="arch-detail">
                {d.detail}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="graphic-note">
        Illustrative system relationships · Integration depends on available interfaces and configuration.
      </div>
    </div>
  );
}
