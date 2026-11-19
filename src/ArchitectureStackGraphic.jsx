import React from 'react';
import './architecture-stack.css';

/**
 * ArchitectureStackGraphic
 * 
 * Reusable 3-tier architectural isometric glass stack modeled after the
 * multi-layer blueprint system architecture. Features an animated continuous
 * data routing trace weaving down through layer apertures to a pulsing concentric
 * ripple target.
 */
export default function ArchitectureStackGraphic({
  className = '',
  style = {},
  motionEnabled = true,
}) {
  const pathData =
    'M 75 50 L 115 65 L 145 54 L 145 114 L 105 129 L 125 136 L 125 196 L 165 185';

  return (
    <div className={`arch-stack-container ${className}`} style={style}>
      <svg
        viewBox="0 0 250 250"
        className={motionEnabled ? 'arch-stack-breathe' : ''}
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        <defs>
          {/* Ambient glow behind stack */}
          <radialGradient id="arch-stack-ambient" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#52c8f2" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#52c8f2" stopOpacity="0" />
          </radialGradient>

          {/* Plate 1 (Top Layer) Glass Gradient */}
          <linearGradient id="arch-plate-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#52c8f2" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0f2b3e" stopOpacity="0.25" />
          </linearGradient>

          {/* Plate 2 (Middle Layer) Glass Gradient */}
          <linearGradient id="arch-plate-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#52c8f2" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0f2b3e" stopOpacity="0.28" />
          </linearGradient>

          {/* Plate 3 (Bottom Layer) Glass Gradient */}
          <linearGradient id="arch-plate-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#52c8f2" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0f2b3e" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {/* Ambient background aura */}
        <ellipse cx="125" cy="135" rx="95" ry="65" fill="url(#arch-stack-ambient)" />

        {/* Vertical corner guide lines */}
        <line x1="45" y1="56" x2="45" y2="176" stroke="#52c8f2" strokeOpacity="0.12" strokeDasharray="3 3" />
        <line x1="205" y1="56" x2="205" y2="176" stroke="#52c8f2" strokeOpacity="0.12" strokeDasharray="3 3" />
        <line x1="125" y1="86" x2="125" y2="206" stroke="#52c8f2" strokeOpacity="0.14" strokeDasharray="3 3" />

        {/* ========================================================
            PLATE 3: BOTTOM LAYER (Edge & Physical Operations)
            ======================================================== */}
        <g className="arch-layer-bottom">
          <path d="M 45 170 L 125 200 V 206 L 45 176 Z" fill="#0c2333" stroke="#52c8f2" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 125 200 L 205 170 V 176 L 125 206 Z" fill="#081824" stroke="#52c8f2" strokeWidth="0.8" strokeOpacity="0.25" />
          <polygon points="125,140 205,170 125,200 45,170" fill="url(#arch-plate-grad-3)" stroke="#52c8f2" strokeWidth="1.1" strokeOpacity="0.45" />
          <line x1="75" y1="151" x2="155" y2="181" stroke="#52c8f2" strokeOpacity="0.22" strokeWidth="0.75" />
          <line x1="105" y1="192" x2="125" y2="170" stroke="#52c8f2" strokeOpacity="0.2" strokeWidth="0.7" strokeDasharray="2 2" />
          <path d="M 95 181 L 102 184 L 99 178" fill="none" stroke="#52c8f2" strokeWidth="0.75" strokeOpacity="0.35" />
        </g>

        {/* ========================================================
            PLATE 2: MIDDLE LAYER (Execution & Context)
            ======================================================== */}
        <g className="arch-layer-middle">
          <path d="M 45 110 L 125 140 V 146 L 45 116 Z" fill="#0d273a" stroke="#52c8f2" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 125 140 L 205 110 V 116 L 125 146 Z" fill="#091b28" stroke="#52c8f2" strokeWidth="0.8" strokeOpacity="0.25" />
          <polygon points="125,80 205,110 125,140 45,110" fill="url(#arch-plate-grad-2)" stroke="#52c8f2" strokeWidth="1.1" strokeOpacity="0.45" />
          <line x1="75" y1="91" x2="155" y2="121" stroke="#52c8f2" strokeOpacity="0.22" strokeWidth="0.75" />
          <line x1="85" y1="125" x2="145" y2="103" stroke="#52c8f2" strokeOpacity="0.18" strokeWidth="0.7" strokeDasharray="2 2" />
          <ellipse cx="145" cy="114" rx="4" ry="2" fill="none" stroke="#52c8f2" strokeWidth="0.8" strokeOpacity="0.5" />
        </g>

        {/* ========================================================
            PLATE 1: TOP LAYER (Decision & AI Intelligence)
            ======================================================== */}
        <g className="arch-layer-top">
          <path d="M 45 50 L 125 80 V 86 L 45 56 Z" fill="#0f3047" stroke="#52c8f2" strokeWidth="0.8" strokeOpacity="0.35" />
          <path d="M 125 80 L 205 50 V 56 L 125 86 Z" fill="#0a2030" stroke="#52c8f2" strokeWidth="0.8" strokeOpacity="0.3" />
          <polygon points="125,20 205,50 125,80 45,50" fill="url(#arch-plate-grad-1)" stroke="#52c8f2" strokeWidth="1.2" strokeOpacity="0.55" />
          <line x1="75" y1="31" x2="155" y2="61" stroke="#52c8f2" strokeOpacity="0.25" strokeWidth="0.75" />
          <line x1="95" y1="69" x2="175" y2="39" stroke="#52c8f2" strokeOpacity="0.2" strokeWidth="0.7" strokeDasharray="2 2" />
          <path d="M 135 43 L 142 46 L 139 40" fill="none" stroke="#52c8f2" strokeWidth="0.75" strokeOpacity="0.4" />
        </g>

        {/* ========================================================
            CONTINUOUS ROUTING TRAJECTORY
            ======================================================== */}
        <path
          d={pathData}
          fill="none"
          stroke="#52c8f2"
          strokeWidth="1.3"
          strokeOpacity="0.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {motionEnabled && (
          <path
            d={pathData}
            fill="none"
            stroke="#e0f7ff"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="arch-trace-pulse"
          />
        )}

        {/* Top Entry Source Node */}
        <circle cx="75" cy="50" r="4.5" fill="#081824" stroke="#52c8f2" strokeWidth="1.5" />
        <circle cx="75" cy="50" r="2" fill="#e0f7ff" />

        {/* Middle Pass-through Node */}
        <circle cx="125" cy="136" r="3" fill="#0c2333" stroke="#52c8f2" strokeWidth="1.2" />
        <circle cx="125" cy="136" r="1.5" fill="#7dd3fc" />

        {/* Target Concentric Ripple Anchor */}
        <g className="arch-ripple-target">
          <ellipse cx="165" cy="185" rx="15" ry="7.5" fill="none" stroke="#52c8f2" strokeWidth="0.9" className={motionEnabled ? 'arch-ripple-ring-1' : ''} />
          <ellipse cx="165" cy="185" rx="10" ry="5" fill="none" stroke="#52c8f2" strokeWidth="1" className={motionEnabled ? 'arch-ripple-ring-2' : ''} />
          <ellipse cx="165" cy="185" rx="5" ry="2.5" fill="#0c2333" stroke="#52c8f2" strokeWidth="1.2" />
          <circle cx="165" cy="185" r="2" fill="#e0f7ff" />
        </g>
      </svg>
    </div>
  );
}
