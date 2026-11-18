import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import './footer-blueprint.css';

// True isometric projection:
//   u -> up-right along each glass plane (+cos30, -sin30)
//   v -> straight down along each glass plane (0, +1)
//   w -> forward depth from back neural sheet toward front 3D gear (+cos30, +sin30)
const COS30 = 0.8660254;
const SIN30 = 0.5;
const ORIGIN_X = 330;
const ORIGIN_Y = 278;

function iso(u, v, w) {
  return [
    ORIGIN_X + (u + w) * COS30,
    ORIGIN_Y + (w - u) * SIN30 + v,
  ];
}

function fmt(n) {
  return n.toFixed(1);
}

function polyPath(pts) {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${fmt(x)} ${fmt(y)}`).join(' ') + ' Z';
}

// ============================================================================
// 4-LAYER ISOMETRIC NEURAL GLASS STACK
// ============================================================================
const SHEET_HALF = 114;

// Slightly varied interior node topologies per layer for genuine 3D neural depth.
const SHEET_SPECS = [
  {
    w: -144,
    fillOpacity: 0.055,
    fillTint: '#72d0ee',
    stroke: '#5eb4d4',
    strokeOpacity: 0.42,
    edgeOpacity: 0.24,
    nodeFill: '#12394f',
    nodeStroke: '#6cc4e2',
    interior: [
      [-46, -42],
      [42, -52],
      [-18, 12],
      [54, 46],
    ],
  },
  {
    w: -86,
    fillOpacity: 0.095,
    fillTint: '#6cd2f2',
    stroke: '#77d1ee',
    strokeOpacity: 0.54,
    edgeOpacity: 0.3,
    nodeFill: '#113c54',
    nodeStroke: '#83dbf5',
    interior: [
      [-38, -54],
      [50, -34],
      [-52, 34],
      [26, 40],
    ],
  },
  {
    w: -28,
    // Slightly deeper smoked glass layer (mirrors the rich tonal depth in the reference)
    fillOpacity: 0.2,
    fillTint: '#2b7ea3',
    stroke: '#8de1fa',
    strokeOpacity: 0.66,
    edgeOpacity: 0.36,
    nodeFill: '#0e364d',
    nodeStroke: '#9ae8ff',
    interior: [
      [-48, -32],
      [34, -46],
      [-24, 38],
      [48, 22],
    ],
  },
  {
    w: 30,
    fillOpacity: 0.115,
    fillTint: '#8ce6ff',
    stroke: '#b4f2ff',
    strokeOpacity: 0.78,
    edgeOpacity: 0.42,
    nodeFill: '#0b3248',
    nodeStroke: '#c4f6ff',
    interior: [
      [-40, -44],
      [46, -28],
      [-36, 42],
      [32, 48],
    ],
  },
];

// Shared per-sheet node index layout (12 nodes per sheet):
// 0: TL, 1: T-mid, 2: TR, 3: R-mid, 4: BR, 5: B-mid, 6: BL, 7: L-mid,
// 8: inner-TL, 9: inner-TR, 10: inner-BL, 11: inner-BR
const SHEET_EDGES = [
  [0, 8], [1, 8], [7, 8],
  [1, 9], [2, 9], [3, 9],
  [7, 10], [6, 10], [5, 10],
  [3, 11], [4, 11], [5, 11],
  [8, 9], [8, 10], [9, 11], [10, 11],
  [8, 11], [9, 10],
  [1, 7], [1, 3], [5, 7], [5, 3],
];

// Cross-layer neural connections between consecutive sheets (back -> front).
const CROSS_LAYER_PAIRS = [
  [0, 0], [2, 2], [4, 4], [6, 6],
  [8, 8], [9, 9], [10, 10], [11, 11],
  [8, 9], [9, 11], [10, 8], [11, 10],
  [7, 8], [1, 9], [5, 10],
];

const SHEETS = SHEET_SPECS.map((spec, layerIdx) => {
  const S = SHEET_HALF;
  const rawNodes = [
    [-S, -S], [0, -S], [S, -S], [S, 0],
    [S, S], [0, S], [-S, S], [-S, 0],
    ...spec.interior,
  ];
  const nodes = rawNodes.map(([u, v], idx) => {
    const [x, y] = iso(u, v, spec.w);
    return { u, v, w: spec.w, x, y, corner: idx % 2 === 0 && idx < 8, inner: idx >= 8 };
  });
  const borderPath = polyPath([nodes[0], nodes[2], nodes[4], nodes[6]].map((n) => [n.x, n.y]));
  const topHighlight = `M ${fmt(nodes[0].x)} ${fmt(nodes[0].y)} L ${fmt(nodes[2].x)} ${fmt(nodes[2].y)}`;
  const leftHighlight = `M ${fmt(nodes[0].x)} ${fmt(nodes[0].y)} L ${fmt(nodes[6].x)} ${fmt(nodes[6].y)}`;
  return { ...spec, layerIdx, nodes, borderPath, topHighlight, leftHighlight };
});

// Cross-layer connectors grouped between layer k and layer k+1.
const CROSS_LINKS = [0, 1, 2].map((k) =>
  CROSS_LAYER_PAIRS.map(([a, b]) => ({
    x1: SHEETS[k].nodes[a].x,
    y1: SHEETS[k].nodes[a].y,
    x2: SHEETS[k + 1].nodes[b].x,
    y2: SHEETS[k + 1].nodes[b].y,
    strong: a === b && a >= 8,
  }))
);

// Gear 3D placement aligned in front of Sheet 3.
const GEAR_U = 10;
const GEAR_V = 22;
const GEAR_W_BACK = 88;
const GEAR_W_FRONT = 114;
const GEAR_CENTER_BACK = iso(GEAR_U, GEAR_V, GEAR_W_BACK);

// Subtle data-conduits feeding from Sheet 3 directly into the 3D gear hub.
const GEAR_FEED_LINES = [8, 9, 10, 11].map((idx) => {
  const n = SHEETS[3].nodes[idx];
  const target = iso(GEAR_U + n.u * 0.28, GEAR_V + n.v * 0.28, GEAR_W_BACK);
  return {
    x1: n.x,
    y1: n.y,
    x2: target[0],
    y2: target[1],
  };
});

// Multi-hop 3D neural pulses propagating back-left -> front-right into the gear.
const SIGNAL_PATHS = [
  { pts: [SHEETS[0].nodes[0], SHEETS[0].nodes[8], SHEETS[1].nodes[8], SHEETS[2].nodes[9], SHEETS[3].nodes[9], { x: GEAR_CENTER_BACK[0], y: GEAR_CENTER_BACK[1] }], dur: '5.8s', delay: '0s' },
  { pts: [SHEETS[0].nodes[7], SHEETS[1].nodes[8], SHEETS[2].nodes[8], SHEETS[3].nodes[8], { x: GEAR_CENTER_BACK[0], y: GEAR_CENTER_BACK[1] }], dur: '6.4s', delay: '-1.9s' },
  { pts: [SHEETS[0].nodes[1], SHEETS[0].nodes[9], SHEETS[1].nodes[9], SHEETS[2].nodes[11], SHEETS[3].nodes[11], { x: GEAR_CENTER_BACK[0], y: GEAR_CENTER_BACK[1] }], dur: '6.9s', delay: '-3.4s' },
  { pts: [SHEETS[0].nodes[6], SHEETS[0].nodes[10], SHEETS[1].nodes[10], SHEETS[2].nodes[10], SHEETS[3].nodes[10], { x: GEAR_CENTER_BACK[0], y: GEAR_CENTER_BACK[1] }], dur: '6.1s', delay: '-4.7s' },
  { pts: [SHEETS[1].nodes[2], SHEETS[1].nodes[9], SHEETS[2].nodes[8], SHEETS[3].nodes[10], SHEETS[3].nodes[11]], dur: '7.4s', delay: '-2.6s' },
].map((p) => ({
  ...p,
  d: p.pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${fmt(pt.x)} ${fmt(pt.y)}`).join(' '),
}));

// ============================================================================
// TRUE 3D EXTRUDED ISOMETRIC SPOKED GEAR (16 TEETH, 6 SPOKE WINDOWS)
// ============================================================================
const GEAR_TEETH = 16;
const GEAR_SPOKES = 6;
const R_TIP = 118;
const R_ROOT = 101;
const R_RIM_BEVEL = 88;
const R_SPOKE_OUT = 79;
const R_SPOKE_IN = 47;
const R_HUB_BEVEL = 39;
const R_BORE = 30;

// Directional light from upper-left-front for sculpted metallic shading.
const LIGHT_U = -0.58;
const LIGHT_V = -0.76;

function shadeWall(nu, nv, isInner) {
  const ndl = nu * LIGHT_U + nv * LIGHT_V; // roughly -1..+1
  const t = Math.max(0, Math.min(1, (ndl + 0.85) / 1.75));
  if (isInner) {
    // Recessed inner spoke & bore metallic depth
    const r = Math.round(14 + t * 34);
    const g = Math.round(44 + t * 78);
    const b = Math.round(64 + t * 92);
    return `rgb(${r}, ${g}, ${b})`;
  }
  // Outer extruded tooth flanks: deep machined steel to crisp cyan rim highlight
  const r = Math.round(18 + t * 76);
  const g = Math.round(58 + t * 124);
  const b = Math.round(82 + t * 130);
  return `rgb(${r}, ${g}, ${b})`;
}

// Build a closed 2D ring/loop in local gear (u, v) coordinates and extract
// camera-facing extruded side walls using exact orthographic dot product.
function extrudeLoop(localPts, isHole) {
  const walls = [];
  const n = localPts.length;
  for (let i = 0; i < n; i++) {
    const p1 = localPts[i];
    const p2 = localPts[(i + 1) % n];
    const du = p2[0] - p1[0];
    const dv = p2[1] - p1[1];
    const len = Math.hypot(du, dv);
    if (len < 0.001) continue;
    // Outward normal into open air:
    //   outer contour (increasing angle): (+dv, -du)
    //   inner hole contour (CCW in u,v): (-dv, +du)
    const sign = isHole ? -1 : 1;
    const nu = (sign * dv) / len;
    const nv = (sign * -du) / len;
    // Camera ray vector in (u, v, w) is (-1, -1, +1); wall faces camera iff nu + nv < 0.
    if (nu + nv < -0.02) {
      const f1 = iso(GEAR_U + p1[0], GEAR_V + p1[1], GEAR_W_FRONT);
      const f2 = iso(GEAR_U + p2[0], GEAR_V + p2[1], GEAR_W_FRONT);
      const b2 = iso(GEAR_U + p2[0], GEAR_V + p2[1], GEAR_W_BACK);
      const b1 = iso(GEAR_U + p1[0], GEAR_V + p1[1], GEAR_W_BACK);
      const cu = (p1[0] + p2[0]) * 0.5;
      const cv = (p1[1] + p2[1]) * 0.5;
      walls.push({
        d: polyPath([f1, f2, b2, b1]),
        fill: shadeWall(nu, nv, isHole),
        depth: -cu - cv,
        bright: nu * LIGHT_U + nv * LIGHT_V > 0.35,
      });
    }
  }
  return walls;
}

function buildGearGeometry(angleRad) {
  // 1. 16-tooth outer perimeter (increasing angle)
  const outerLocal = [];
  const toothStep = (Math.PI * 2) / GEAR_TEETH;
  for (let i = 0; i < GEAR_TEETH; i++) {
    const base = angleRad + i * toothStep;
    const a0 = base;
    const a1 = base + toothStep * 0.14;
    const a2 = base + toothStep * 0.25;
    const a3 = base + toothStep * 0.53;
    const a4 = base + toothStep * 0.64;
    outerLocal.push(
      [R_ROOT * Math.cos(a0), R_ROOT * Math.sin(a0)],
      [R_ROOT * Math.cos(a1), R_ROOT * Math.sin(a1)],
      [R_TIP * Math.cos(a2), R_TIP * Math.sin(a2)],
      [R_TIP * Math.cos(a3), R_TIP * Math.sin(a3)],
      [R_ROOT * Math.cos(a4), R_ROOT * Math.sin(a4)]
    );
  }

  // 2. 6 radial annular-sector spoke cutouts (CCW in u,v)
  const spokeStep = (Math.PI * 2) / GEAR_SPOKES;
  const spokeLoops = [];
  const arcSegs = 6;
  for (let i = 0; i < GEAR_SPOKES; i++) {
    const aStart = angleRad + i * spokeStep + 0.17;
    const aEnd = angleRad + (i + 1) * spokeStep - 0.17;
    const loop = [];
    for (let s = 0; s <= arcSegs; s++) {
      const a = aStart + ((aEnd - aStart) * s) / arcSegs;
      loop.push([R_SPOKE_OUT * Math.cos(a), R_SPOKE_OUT * Math.sin(a)]);
    }
    for (let s = arcSegs; s >= 0; s--) {
      const a = aStart + ((aEnd - aStart) * s) / arcSegs;
      loop.push([R_SPOKE_IN * Math.cos(a), R_SPOKE_IN * Math.sin(a)]);
    }
    spokeLoops.push(loop);
  }

  // 3. Central bore circle (increasing angle)
  const boreSegs = 28;
  const boreLocal = [];
  for (let s = 0; s < boreSegs; s++) {
    const a = angleRad + (s * Math.PI * 2) / boreSegs;
    boreLocal.push([R_BORE * Math.cos(a), R_BORE * Math.sin(a)]);
  }

  // 4. Recessed face bevel rings
  const ringPath = (r, segs = 40) => {
    const pts = [];
    for (let s = 0; s < segs; s++) {
      const a = (s * Math.PI * 2) / segs;
      pts.push(iso(GEAR_U + r * Math.cos(a), GEAR_V + r * Math.sin(a), GEAR_W_FRONT));
    }
    return polyPath(pts);
  };

  // Project front paths
  const projectLoop = (loop) => polyPath(loop.map(([u, v]) => iso(GEAR_U + u, GEAR_V + v, GEAR_W_FRONT)));
  const outerFrontPath = projectLoop(outerLocal);
  const spokeFrontPaths = spokeLoops.map(projectLoop);
  const boreFrontPath = projectLoop(boreLocal);

  // Extract & back-to-front sort visible extruded walls
  const outerWalls = extrudeLoop(outerLocal, false).sort((a, b) => a.depth - b.depth);
  const innerWalls = [
    ...spokeLoops.flatMap((loop) => extrudeLoop(loop, true)),
    ...extrudeLoop(boreLocal, true),
  ].sort((a, b) => a.depth - b.depth);

  return {
    outerWalls,
    innerWalls,
    frontFacePath: [outerFrontPath, ...spokeFrontPaths, boreFrontPath].join(' '),
    holesClipPath: [...spokeFrontPaths, boreFrontPath].join(' '),
    rimBevelPath: ringPath(R_RIM_BEVEL, 48),
    hubBevelPath: ringPath(R_HUB_BEVEL, 32),
    pitchRingPath: ringPath((R_ROOT + R_RIM_BEVEL) * 0.5, 48),
  };
}

function IsometricGear({ uid }) {
  const groupRef = useRef(null);
  const [angle, setAngle] = useState(0.24);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let currentAngle = 0.24;
    const speedRadPerSec = (Math.PI * 2) / 38; // calm industrial precision rotation

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const el = groupRef.current;
      const paused = reducedMotion.matches || (el && Boolean(el.closest('.motion-off')));
      if (!paused) {
        currentAngle = (currentAngle + dt * speedRadPerSec) % (Math.PI * 2);
        setAngle(currentAngle);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const geo = useMemo(() => buildGearGeometry(angle), [angle]);

  return (
    <g ref={groupRef} className="fb-iso-gear">
      <defs>
        <clipPath id={`${uid}-gear-holes`}>
          <path d={geo.holesClipPath} />
        </clipPath>
      </defs>

      {/* 1. Outer extruded tooth thickness walls (depth-sorted back-to-front) */}
      <g stroke="#7cd7f5" strokeWidth="0.7" strokeOpacity="0.45" strokeLinejoin="round">
        {geo.outerWalls.map((w, i) => (
          <path key={`ow-${i}`} d={w.d} fill={w.fill} />
        ))}
      </g>

      {/* 2. Inner spoke & bore extruded depth walls (clipped cleanly to front windows) */}
      <g clipPath={`url(#${uid}-gear-holes)`} stroke="#6bc9e8" strokeWidth="0.65" strokeOpacity="0.38" strokeLinejoin="round">
        {geo.innerWalls.map((w, i) => (
          <path key={`iw-${i}`} d={w.d} fill={w.fill} />
        ))}
      </g>

      {/* 3. Sculpted front face of the 3D gear (true evenodd windows show glass sheets behind) */}
      <path
        d={geo.frontFacePath}
        fillRule="evenodd"
        fill={`url(#${uid}-gear-face)`}
        stroke={`url(#${uid}-gear-rim)`}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* 4. Machined chamfer bevel rings on the front gear face */}
      <path
        d={geo.rimBevelPath}
        fill="none"
        stroke="#bdf4ff"
        strokeWidth="1.05"
        opacity="0.48"
      />
      <path
        d={geo.pitchRingPath}
        fill="none"
        stroke="#7bd9f5"
        strokeWidth="0.85"
        strokeDasharray="4 6"
        opacity="0.3"
      />
      <path
        d={geo.hubBevelPath}
        fill="none"
        stroke="#ccf7ff"
        strokeWidth="1.15"
        opacity="0.58"
      />
    </g>
  );
}

// ============================================================================
// FOOTER BACKDROP (SUBTLE ISOMETRIC CAD BLUEPRINT GRID)
// ============================================================================
const isoGridA = Array.from({ length: 20 }, (_, i) => {
  const ox = 460 + i * 70;
  return `M ${ox} -40 L ${ox + 720} 375`;
});
const isoGridB = Array.from({ length: 20 }, (_, i) => {
  const ox = 500 + i * 70;
  return `M ${ox} 660 L ${ox + 720} 245`;
});

export function FooterBackdrop() {
  return (
    <div className="footer-blueprint" aria-hidden="true">
      <svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="fb-radiance" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#52dcfa" stopOpacity="0.16" />
            <stop offset="48%" stopColor="#1e7ea3" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#081520" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="fb-grid-mask-grad" cx="76%" cy="38%" r="44%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="56%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <mask id="fb-grid-mask">
            <rect width="1440" height="620" fill="url(#fb-grid-mask-grad)" />
          </mask>
        </defs>

        <ellipse className="fb-radiance" cx="1090" cy="215" rx="440" ry="240" fill="url(#fb-radiance)" />

        <g mask="url(#fb-grid-mask)" stroke="#58b8dc" strokeWidth="0.7" opacity="0.2" fill="none">
          {isoGridA.map((d, i) => <path key={`a-${i}`} d={d} />)}
          {isoGridB.map((d, i) => <path key={`b-${i}`} d={d} />)}
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// MAIN FOOTER GRAPHIC: ISOMETRIC NEURAL GLASS STACK + 3D ROTATING GEAR
// ============================================================================
export function FuMindEmblem() {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="fumind-emblem-stage" aria-hidden="true">
      <svg className="fumind-emblem-svg" viewBox="64 6 516 508">
        <defs>
          {/* Ambient sapphire aura anchored behind the isometric stack */}
          <radialGradient id={`${uid}-aura`} cx="54%" cy="52%" r="50%">
            <stop offset="0%" stopColor="#58dcfa" stopOpacity="0.22" />
            <stop offset="48%" stopColor="#1d7ba3" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#081520" stopOpacity="0" />
          </radialGradient>

          {/* Subtle frosted glass sheen across each vertical isometric sheet */}
          <linearGradient id={`${uid}-glass-sheen`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#d8f9ff" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#66c8e8" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#081b2a" stopOpacity="0.06" />
          </linearGradient>

          {/* Machined brushed-steel / smoked-cyan face gradient for the 3D gear */}
          <linearGradient id={`${uid}-gear-face`} x1="0.12" y1="0.08" x2="0.88" y2="0.92">
            <stop offset="0%" stopColor="#8ce4fc" stopOpacity="0.92" />
            <stop offset="32%" stopColor="#52aed0" stopOpacity="0.94" />
            <stop offset="68%" stopColor="#276c8e" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#16445e" stopOpacity="0.98" />
          </linearGradient>

          {/* Crisp specular edge stroke for the 3D gear front face */}
          <linearGradient id={`${uid}-gear-rim`} x1="0.08" y1="0.05" x2="0.92" y2="0.95">
            <stop offset="0%" stopColor="#e6fbff" stopOpacity="0.98" />
            <stop offset="46%" stopColor="#8ce4fc" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#3e8eb0" stopOpacity="0.72" />
          </linearGradient>

          <filter id={`${uid}-glow`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft core atmospheric illumination */}
        <ellipse cx="332" cy="268" rx="242" ry="214" fill={`url(#${uid}-aura)`} className="fb-radiance" />

        {/* Render sheets back-to-front with interleaved cross-layer neural links */}
        {SHEETS.map((sheet, layerIdx) => (
          <g
            key={`sheet-${layerIdx}`}
            className={`fb-iso-sheet fb-iso-sheet-${layerIdx}`}
          >
            {/* Cross-layer links arriving from previous sheet */}
            {layerIdx > 0 && (
              <g fill="none" stroke="#6ecdf0" strokeLinecap="round">
                {CROSS_LINKS[layerIdx - 1].map((lnk, i) => (
                  <line
                    key={`cl-${layerIdx}-${i}`}
                    x1={fmt(lnk.x1)}
                    y1={fmt(lnk.y1)}
                    x2={fmt(lnk.x2)}
                    y2={fmt(lnk.y2)}
                    strokeWidth={lnk.strong ? '1.05' : '0.65'}
                    opacity={lnk.strong ? '0.32' : '0.16'}
                  />
                ))}
              </g>
            )}

            {/* Translucent smoked-glass parallelogram plane */}
            <path
              d={sheet.borderPath}
              fill={sheet.fillTint}
              fillOpacity={sheet.fillOpacity}
            />
            <path
              d={sheet.borderPath}
              fill={`url(#${uid}-glass-sheen)`}
              stroke={sheet.stroke}
              strokeOpacity={sheet.strokeOpacity}
              strokeWidth={layerIdx === 3 ? '1.45' : '1.1'}
              strokeLinejoin="round"
            />
            {/* Crisp specular top-left glass edge catch */}
            <path
              d={sheet.topHighlight}
              fill="none"
              stroke="#d6f9ff"
              strokeWidth="1.2"
              opacity={0.18 + layerIdx * 0.1}
            />
            <path
              d={sheet.leftHighlight}
              fill="none"
              stroke="#a2ebff"
              strokeWidth="0.9"
              opacity={0.12 + layerIdx * 0.06}
            />

            {/* Triangulated within-plane neural lattice */}
            <g fill="none" stroke={sheet.stroke} strokeWidth="0.8" opacity={sheet.edgeOpacity}>
              {SHEET_EDGES.map(([a, b], i) => (
                <line
                  key={`se-${layerIdx}-${i}`}
                  x1={fmt(sheet.nodes[a].x)}
                  y1={fmt(sheet.nodes[a].y)}
                  x2={fmt(sheet.nodes[b].x)}
                  y2={fmt(sheet.nodes[b].y)}
                />
              ))}
            </g>

            {/* Precision glass-beaded neural nodes */}
            {sheet.nodes.map((n, ni) => (
              <g key={`sn-${layerIdx}-${ni}`}>
                {n.inner && (
                  <circle
                    cx={fmt(n.x)}
                    cy={fmt(n.y)}
                    r="8.5"
                    fill="#6be4ff"
                    className="fb-node-halo"
                    style={{ animationDelay: `${-(layerIdx * 0.85 + ni * 0.37).toFixed(2)}s` }}
                  />
                )}
                <circle
                  cx={fmt(n.x)}
                  cy={fmt(n.y)}
                  r={n.inner ? '4.4' : n.corner ? '4.1' : '3.3'}
                  fill={sheet.nodeFill}
                  stroke={sheet.nodeStroke}
                  strokeWidth={n.inner ? '1.5' : '1.25'}
                />
                <circle
                  cx={fmt(n.x)}
                  cy={fmt(n.y)}
                  r={n.inner ? '1.7' : '1.2'}
                  fill="#e4fdff"
                  className={n.inner ? 'fb-node-core-hub' : 'fb-node-core'}
                  style={{ animationDelay: `${-(layerIdx * 0.85 + ni * 0.37).toFixed(2)}s` }}
                />
              </g>
            ))}
          </g>
        ))}

        {/* Forward data conduits bridging Sheet 3 directly into the 3D gear */}
        <g fill="none" stroke="#8ae6ff" strokeWidth="1.05" strokeDasharray="3 5" opacity="0.46">
          {GEAR_FEED_LINES.map((f, i) => (
            <line key={`gf-${i}`} x1={fmt(f.x1)} y1={fmt(f.y1)} x2={fmt(f.x2)} y2={fmt(f.y2)} />
          ))}
        </g>

        {/* Animated luminous neural signals propagating forward through the 3D stack */}
        <g
          fill="none"
          stroke="#e4fdff"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fb-neural-pulses"
          filter={`url(#${uid}-glow)`}
        >
          {SIGNAL_PATHS.map((p, i) => (
            <path
              key={`sp-${i}`}
              d={p.d}
              pathLength="1000"
              style={{ animationDuration: p.dur, animationDelay: p.delay }}
            />
          ))}
        </g>

        {/* Front 3D extruded rotating industrial gear */}
        <IsometricGear uid={uid} />
      </svg>
    </div>
  );
}

export default FooterBackdrop;
