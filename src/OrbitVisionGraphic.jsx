import React, { useState } from 'react';
import {
  Eye,
  ScanLine,
  Layers,
  Sliders,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  Activity,
  Crosshair,
} from 'lucide-react';
import './orbit-vision.css';

export default function OrbitVisionGraphic({ motionEnabled = true }) {
  // View modes: 'segmentation' (default AI view), 'raw' (unprocessed camera), 'mask' (binary AI mask)
  const [viewMode, setViewMode] = useState('segmentation');
  // Selected defect: 0 (all), 1 (scratch 1), 2 (scratch 2)
  const [selectedDefect, setSelectedDefect] = useState(0);
  // Scanning animation toggle
  const [isScanning, setIsScanning] = useState(motionEnabled);

  // Scratch 1 data
  const scratch1 = {
    id: 1,
    name: 'Surface Scratch',
    type: 'Hairline Fissure',
    severity: '0.18 mm',
    confidence: '98.7%',
    area: '14.2 mm²',
    status: 'CRITICAL',
  };

  // Scratch 2 data
  const scratch2 = {
    id: 2,
    name: 'Tooling Abrasion',
    type: 'Micro-Inclusion',
    severity: '0.09 mm',
    confidence: '96.2%',
    area: '4.8 mm²',
    status: 'WARNING',
  };

  const currentDefect = selectedDefect === 2 ? scratch2 : scratch1;

  return (
    <div className="orbit-vision-card" role="region" aria-label="FuMind Orbit Vision Inspection Demonstration">
      {/* Top Camera Status & Stream Header */}
      <div className="ov-header">
        <div className="ov-header-left">
          <span className="ov-live-dot" aria-hidden="true" />
          <span>OPTICAL-CAM-02 // COLD MILL COIL SURFACE</span>
        </div>
        <div className="ov-header-right">
          <span>1080P · 60 FPS</span>
          <span className="ov-model-tag">ORBIT-SEG-V3 · GPU INFERENCE</span>
        </div>
      </div>

      {/* Main Vision Viewport */}
      <div className="ov-viewport">
        {/* Real-time Verdict Overlay */}
        <div className="ov-verdict-overlay">
          <span className="verdict-indicator" aria-hidden="true" />
          <span>REJECT // DEFECTS &gt; 0.10mm TOLERANCE</span>
        </div>

        {/* Live Coordinate Telemetry Overlay */}
        <div className="ov-coords-overlay">
          <span>LOC:</span>
          {selectedDefect === 2
            ? 'X: 338.4mm · Y: 74.2mm'
            : selectedDefect === 1
            ? 'X: 178.6mm · Y: 132.8mm'
            : 'SCANNING FULL ROI (500×312mm)'}
        </div>

        {/* SVG Vision Specimen Canvas */}
        <svg
          viewBox="0 0 500 312"
          className="ov-svg"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            {/* Specimen Metal Surface Gradient */}
            <linearGradient id="ov-metal-base" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0c1622" />
              <stop offset="35%" stopColor="#111f2e" />
              <stop offset="50%" stopColor="#16273a" />
              <stop offset="65%" stopColor="#101c2a" />
              <stop offset="100%" stopColor="#080e15" />
            </linearGradient>

            {/* Specimen Brushed Texture Grain Pattern */}
            <pattern id="ov-metal-grain" width="100" height="4" patternUnits="userSpaceOnUse">
              <line x1="0" y1="1" x2="100" y2="1" stroke="#52c8f2" strokeOpacity="0.03" strokeWidth="0.75" />
              <line x1="20" y1="3" x2="80" y2="3" stroke="#ffffff" strokeOpacity="0.02" strokeWidth="0.5" />
            </pattern>

            {/* Blueprint Grid Pattern */}
            <pattern id="ov-grid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#52c8f2" strokeOpacity="0.06" strokeWidth="0.5" />
            </pattern>

            {/* Laser Beam Gradient */}
            <linearGradient id="ov-laser-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#52c8f2" stopOpacity="0" />
              <stop offset="40%" stopColor="#52c8f2" stopOpacity="0.15" />
              <stop offset="90%" stopColor="#52c8f2" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>

            {/* Laser Trail Glow */}
            <linearGradient id="ov-laser-trail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#52c8f2" stopOpacity="0" />
              <stop offset="100%" stopColor="#52c8f2" stopOpacity="0.08" />
            </linearGradient>

            {/* Segmentation Mask Glow Filter */}
            <filter id="ov-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Scratch 1 Segmentation Mask Pattern */}
            <radialGradient id="ov-mask-grad-1" cx="45%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#52c8f2" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.05" />
            </radialGradient>

            {/* Scratch 2 Segmentation Mask Pattern */}
            <radialGradient id="ov-mask-grad-2" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#fb923c" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0.05" />
            </radialGradient>
          </defs>

          {/* ========================================================
              BACKGROUND / METAL SPECIMEN
              ======================================================== */}
          {viewMode !== 'mask' ? (
            <>
              {/* Cold-rolled metal plate */}
              <rect x="0" y="0" width="500" height="312" fill="url(#ov-metal-base)" />
              {/* Brushed grain texture */}
              <rect x="0" y="0" width="500" height="312" fill="url(#ov-metal-grain)" />
              {/* Specular sheen beam */}
              <path
                d="M -50 0 L 150 0 L 320 312 L 120 312 Z"
                fill="url(#ov-laser-trail)"
                opacity="0.35"
              />
            </>
          ) : (
            /* Binary mask background: pure dark inspection matrix */
            <rect x="0" y="0" width="500" height="312" fill="#03070c" />
          )}

          {/* Inspection Grid */}
          <rect x="0" y="0" width="500" height="312" fill="url(#ov-grid)" />

          {/* Outer Border with Measurement Ticks */}
          <rect
            x="10"
            y="10"
            width="480"
            height="292"
            fill="none"
            stroke="#52c8f2"
            strokeOpacity="0.2"
            strokeWidth="1"
          />

          {/* Fiducial Registration Corner Marks */}
          {/* Top-Left */}
          <path d="M 18 28 V 18 H 28" fill="none" stroke="#52c8f2" strokeWidth="1.5" />
          <circle cx="23" cy="23" r="2" fill="#52c8f2" opacity="0.6" />
          {/* Top-Right */}
          <path d="M 482 28 V 18 H 472" fill="none" stroke="#52c8f2" strokeWidth="1.5" />
          <circle cx="477" cy="23" r="2" fill="#52c8f2" opacity="0.6" />
          {/* Bottom-Left */}
          <path d="M 18 284 V 294 H 28" fill="none" stroke="#52c8f2" strokeWidth="1.5" />
          <circle cx="23" cy="289" r="2" fill="#52c8f2" opacity="0.6" />
          {/* Bottom-Right */}
          <path d="M 482 284 V 294 H 472" fill="none" stroke="#52c8f2" strokeWidth="1.5" />
          <circle cx="477" cy="289" r="2" fill="#52c8f2" opacity="0.6" />

          {/* Center Target Crosshair */}
          <line x1="250" y1="148" x2="250" y2="164" stroke="#52c8f2" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="242" y1="156" x2="258" y2="156" stroke="#52c8f2" strokeOpacity="0.25" strokeWidth="1" />

          {/* ========================================================
              RAW SCRATCH ANOMALIES (Physical surface layer)
              ======================================================== */}
          {viewMode !== 'mask' && (
            <g className="ov-raw-scratches">
              {/* Scratch 1 Shadow (Groove depth) */}
              <path
                d="M 132 108 Q 152 128 178 133 T 212 152 Q 228 158 244 148"
                fill="none"
                stroke="#02060a"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Scratch 1 Highlights (Reflected light edge) */}
              <path
                d="M 130 107 Q 150 127 176 132 T 210 151 Q 226 157 242 147"
                fill="none"
                stroke="#7091a4"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.6"
              />
              {/* Scratch 1 Micro-branch */}
              <path
                d="M 182 134 Q 190 144 196 148"
                fill="none"
                stroke="#04090e"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.75"
              />
              <path
                d="M 181 133 Q 189 143 195 147"
                fill="none"
                stroke="#688494"
                strokeWidth="0.8"
                strokeLinecap="round"
                opacity="0.5"
              />

              {/* Scratch 2 (Abrasion cluster in top right) */}
              <path
                d="M 324 72 Q 338 82 352 76 Q 362 86 368 81"
                fill="none"
                stroke="#03070b"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.8"
              />
              <path
                d="M 323 71 Q 337 81 351 75 Q 361 85 367 80"
                fill="none"
                stroke="#7796a8"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.55"
              />
              <circle cx="342" cy="80" r="1.5" fill="#04080c" />
              <circle cx="343" cy="79" r="1.2" fill="#80a0b2" opacity="0.6" />
            </g>
          )}

          {/* ========================================================
              AI SEGMENTATION MASKS & BOUNDING RETICLES
              ======================================================== */}
          {viewMode !== 'raw' && (
            <g className="ov-ai-segmentation">
              {/* ----------------- DEFECT 01 ----------------- */}
              {(selectedDefect === 0 || selectedDefect === 1) && (
                <g className="ov-defect-group" onClick={() => setSelectedDefect(1)} style={{ cursor: 'pointer' }}>
                  {/* Segmentation polygon overlay */}
                  <path
                    d="M 125 104 Q 146 122 170 128 L 180 142 L 198 152 Q 218 160 248 148 Q 235 158 208 158 T 172 138 Q 148 134 125 110 Z"
                    fill="url(#ov-mask-grad-1)"
                    stroke="#52c8f2"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                    filter="url(#ov-glow-cyan)"
                  />

                  {/* High-confidence defect backbone trace */}
                  <path
                    d="M 130 107 Q 150 127 176 132 T 210 151 Q 226 157 242 147"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    filter="url(#ov-glow-cyan)"
                  />

                  {/* Bounding Box Reticle */}
                  <rect
                    x="116"
                    y="92"
                    width="142"
                    height="76"
                    fill="rgba(82, 200, 242, 0.04)"
                    stroke="#52c8f2"
                    strokeWidth="0.8"
                    strokeDasharray="2 3"
                    opacity="0.6"
                  />

                  {/* Bounding Corner Brackets */}
                  {/* Top-Left */}
                  <path d="M 116 102 V 92 H 126" fill="none" stroke="#52c8f2" strokeWidth="1.6" />
                  {/* Top-Right */}
                  <path d="M 258 102 V 92 H 248" fill="none" stroke="#52c8f2" strokeWidth="1.6" />
                  {/* Bottom-Left */}
                  <path d="M 116 158 V 168 H 126" fill="none" stroke="#52c8f2" strokeWidth="1.6" />
                  {/* Bottom-Right */}
                  <path d="M 258 158 V 168 H 248" fill="none" stroke="#52c8f2" strokeWidth="1.6" />

                  {/* Callout Indicator Line */}
                  <polyline
                    points="258,92 278,80 300,80"
                    fill="none"
                    stroke="#52c8f2"
                    strokeWidth="0.9"
                    strokeOpacity="0.75"
                  />

                  {/* Callout Badge #1 */}
                  <g transform="translate(116, 70)">
                    <rect
                      x="0"
                      y="0"
                      width="132"
                      height="18"
                      rx="3"
                      className="ov-defect-pill-bg"
                    />
                    <text x="6" y="12" className="ov-defect-tag">
                      DEFECT 01 · SCRATCH (18.4mm)
                    </text>
                  </g>

                  {/* Confidence Pill #1 */}
                  <g transform="translate(210, 168)">
                    <rect
                      x="0"
                      y="0"
                      width="48"
                      height="14"
                      rx="2"
                      fill="#0284c7"
                      opacity="0.95"
                    />
                    <text x="5" y="10" className="ov-defect-tag" fill="#ffffff">
                      98.7%
                    </text>
                  </g>
                </g>
              )}

              {/* ----------------- DEFECT 02 ----------------- */}
              {(selectedDefect === 0 || selectedDefect === 2) && (
                <g className="ov-defect-group" onClick={() => setSelectedDefect(2)} style={{ cursor: 'pointer' }}>
                  {/* Segmentation polygon overlay */}
                  <path
                    d="M 318 68 Q 336 82 352 75 Q 365 85 372 80 Q 362 88 348 83 Q 334 85 316 74 Z"
                    fill="url(#ov-mask-grad-2)"
                    stroke="#f59e0b"
                    strokeWidth="1.4"
                    strokeDasharray="3 2"
                  />

                  {/* Bounding Box Reticle */}
                  <rect
                    x="310"
                    y="60"
                    width="68"
                    height="32"
                    fill="rgba(245, 158, 11, 0.05)"
                    stroke="#f59e0b"
                    strokeWidth="0.8"
                    strokeDasharray="2 3"
                    opacity="0.6"
                  />

                  {/* Corner Brackets */}
                  <path d="M 310 66 V 60 H 316" fill="none" stroke="#f59e0b" strokeWidth="1.4" />
                  <path d="M 378 66 V 60 H 372" fill="none" stroke="#f59e0b" strokeWidth="1.4" />
                  <path d="M 310 86 V 92 H 316" fill="none" stroke="#f59e0b" strokeWidth="1.4" />
                  <path d="M 378 86 V 92 H 372" fill="none" stroke="#f59e0b" strokeWidth="1.4" />

                  {/* Callout Badge #2 */}
                  <g transform="translate(310, 42)">
                    <rect
                      x="0"
                      y="0"
                      width="104"
                      height="16"
                      rx="3"
                      className="ov-defect-pill-warn"
                    />
                    <text x="5" y="11" className="ov-defect-tag" fill="#fde68a">
                      DEFECT 02 · ABRASION
                    </text>
                  </g>
                </g>
              )}
            </g>
          )}

          {/* ========================================================
              ANIMATED LASER SCANNING BEAM
              ======================================================== */}
          {isScanning && (
            <g className={`ov-laser-beam ${!isScanning ? 'ov-laser-paused' : ''}`}>
              {/* Scan Beam Trail Glow */}
              <rect x="-40" y="10" width="40" height="292" fill="url(#ov-laser-trail)" />
              {/* High-intensity vertical laser line */}
              <line
                x1="0"
                y1="10"
                x2="0"
                y2="302"
                stroke="#52c8f2"
                strokeWidth="2"
                filter="url(#ov-glow-cyan)"
              />
              <line
                x1="0"
                y1="10"
                x2="0"
                y2="302"
                stroke="#ffffff"
                strokeWidth="0.8"
              />
              {/* Laser head pointer */}
              <polygon points="-4,10 4,10 0,16" fill="#52c8f2" />
              <polygon points="-4,302 4,302 0,296" fill="#52c8f2" />
            </g>
          )}
        </svg>
      </div>

      {/* Interactive Toolbar */}
      <div className="ov-toolbar">
        {/* View Mode Switches */}
        <div className="ov-mode-buttons" role="group" aria-label="Inspection View Mode">
          <button
            type="button"
            className={`ov-mode-btn ${viewMode === 'segmentation' ? 'is-active' : ''}`}
            onClick={() => setViewMode('segmentation')}
          >
            AI Segmentation
          </button>
          <button
            type="button"
            className={`ov-mode-btn ${viewMode === 'raw' ? 'is-active' : ''}`}
            onClick={() => setViewMode('raw')}
          >
            Raw Camera Feed
          </button>
          <button
            type="button"
            className={`ov-mode-btn ${viewMode === 'mask' ? 'is-active' : ''}`}
            onClick={() => setViewMode('mask')}
          >
            Binary Mask
          </button>
        </div>

        {/* Quick Defect Filter & Scan Play/Pause */}
        <div className="ov-action-buttons">
          <button
            type="button"
            className="ov-tool-btn"
            onClick={() => setSelectedDefect((prev) => (prev === 0 ? 1 : prev === 1 ? 2 : 0))}
            title="Cycle Defect Focus"
          >
            <Crosshair size={12} />
            <span>
              {selectedDefect === 0 ? 'All Defects (2)' : `Focus #${selectedDefect}`}
            </span>
          </button>

          <button
            type="button"
            className="ov-tool-btn"
            onClick={() => setIsScanning((prev) => !prev)}
            title={isScanning ? 'Pause Laser Scan' : 'Resume Laser Scan'}
          >
            {isScanning ? <Pause size={12} /> : <Play size={12} />}
            <span>{isScanning ? 'Scanning' : 'Paused'}</span>
          </button>
        </div>
      </div>

      {/* Real-Time Inspection Telemetry Ribbon */}
      <div className="ov-stats-bar">
        <div className="ov-stat-item">
          <span className="ov-stat-label">Defects Detected</span>
          <span className="ov-stat-value is-warn">2 Surface Imperfections</span>
        </div>
        <div className="ov-stat-item">
          <span className="ov-stat-label">Max Defect Length</span>
          <span className="ov-stat-value">{currentDefect.severity} (Scratch #01)</span>
        </div>
        <div className="ov-stat-item">
          <span className="ov-stat-label">Model Confidence</span>
          <span className="ov-stat-value is-good">{currentDefect.confidence} (U-Net IoU)</span>
        </div>
        <div className="ov-stat-item">
          <span className="ov-stat-label">Inference Latency</span>
          <span className="ov-stat-value">14.8 ms · Line Gated</span>
        </div>
      </div>
    </div>
  );
}
