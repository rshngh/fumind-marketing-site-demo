import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { project, point, Box } from './IsometricBox';
import './orbit-conveyor.css';

/**
 * OrbitConveyorInspection
 * 
 * Large-scale unpanelled isometric inspection graphic matching FuMind's homepage
 * hero graphic (FactoryScene) in size, layout, and architectural blueprint aesthetic:
 * - Unpanelled: No card borders or heavy box containers; bleeds into the hero canvas
 * - Generous scale: Prominent conveyor line, overhead optical gantry, and passing workpieces
 * - Color system: 100% FuMind blueprint cyans, ice-blues, and deep slate/navies (NO red/orange)
 * - Dynamic AI segmentation: Fluorescent cyan & crisp white scratch contour with reticle brackets
 * - Gating: Automated pneumatic diverter arm guiding defective parts to reject collection
 * - Plant-style topline and interactive caption with pause/play control
 */
export default function OrbitConveyorInspection({ motionEnabled = true }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const moving = motionEnabled && !paused && !reduced;
  const [progress, setProgress] = useState(0.2); // normalized 0 -> 1 progress cycle
  const animRef = useRef(null);
  const lastTimeRef = useRef(null);

  // 60FPS Continuous Time Loop (8.0s full cycle)
  useEffect(() => {
    if (!moving) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      lastTimeRef.current = null;
      return;
    }

    const duration = 8000;
    const animate = (time) => {
      if (lastTimeRef.current != null) {
        const delta = time - lastTimeRef.current;
        setProgress((prev) => (prev + delta / duration) % 1);
      }
      lastTimeRef.current = time;
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [moving]);

  // Two alternating workpieces
  // Part 1: Clean Nominal Part
  const u1 = progress;
  // Part 2: Defective Part with Surface Scratch (offset by 0.5 cycle)
  const u2 = (progress + 0.5) % 1;

  // Calculate coordinates for a part along the isometric conveyor
  const getPartTransform = (u, isDefect) => {
    // Stage 1: Infeed to diverter approach (u: 0.0 -> 0.56)
    if (u < 0.56) {
      const x = -160 + (u / 0.56) * 215; // moves from x = -160 to x = 55
      const opacity = u < 0.05 ? u / 0.05 : 1;
      return { x, y: 0, z: 22, opacity };
    }

    // Stage 2: Post-diverter path
    if (!isDefect) {
      // Nominal part continues straight down the line to x = 160
      const v = (u - 0.56) / 0.36;
      const x = 55 + Math.min(1, v) * 105;
      const opacity = v > 0.78 ? Math.max(0, 1 - (v - 0.78) / 0.22) : 1;
      return { x, y: 0, z: 22, opacity };
    } else {
      // Defective part deflects along the reject chute towards +y (down-left into tray)
      const v = Math.min(1, (u - 0.56) / 0.22);
      const x = 55 + v * 18;
      const y = v * 44;
      const z = 22 - v * 6; // ramp down into tray
      const opacity = u > 0.88 ? Math.max(0, 1 - (u - 0.88) / 0.12) : 1;
      return { x, y, z, opacity };
    }
  };

  const part1 = getPartTransform(u1, false);
  const part2 = getPartTransform(u2, true);

  // Inspection states
  // Scanner is centered at x = -15, which corresponds to u ≈ 0.378
  const isPart2Scanned = u2 >= 0.34 && u2 <= 0.86;
  const isPart2DirectlyUnderBeam = u2 >= 0.35 && u2 <= 0.42;
  const isPart1DirectlyUnderBeam = u1 >= 0.35 && u1 <= 0.42;

  // Diverter pneumatic arm angle: swings open when defective part reaches x ≈ 55 (u2 in [0.54, 0.76])
  let diverterAngle = 0; // degrees
  if (u2 >= 0.54 && u2 <= 0.76) {
    if (u2 < 0.58) {
      diverterAngle = ((u2 - 0.54) / 0.04) * 32;
    } else if (u2 > 0.72) {
      diverterAngle = (1 - (u2 - 0.72) / 0.04) * 32;
    } else {
      diverterAngle = 32;
    }
  }

  // Calculate diverter arm geometry
  // Pivot at (52, -15, 23), arm length 28 units
  const rad = (diverterAngle * Math.PI) / 180;
  const armEndX = 52 + Math.cos(rad) * 28;
  const armEndY = -15 + Math.sin(rad) * 28;

  // Conveyor moving belt tread ticks (18 ticks evenly spaced)
  const beltTreadX = Array.from({ length: 18 }, (_, i) => {
    return -160 + ((i * 20 + progress * 260) % 320);
  });

  return (
    <div className={`factory-scene orbit-hero-scene ${moving ? 'is-running' : 'is-paused'}`}>
      {/* Topline header bar matching FuMind homepage Connected Factory */}
      <div className="plant-topline">
        <span>
          <i /> FUMIND ORBIT // VISION QUALITY INSPECTION CELL
        </span>
        <span>AI OPTICAL SEGMENTATION · 240 FPS · SUB-15MS GATING</span>
      </div>

      {/* Main Isometric Blueprint SVG Viewport (Larger, unboxed) */}
      <svg
        viewBox="0 75 680 430"
        className="plant-svg orbit-hero-svg"
        aria-label="Interactive animated conveyor optical inspection with real-time AI defect detection"
      >
        <defs>
          {/* Ambient radial glow under the inspection cell */}
          <radialGradient id="orbit-ambient" cx="50%" cy="50%" r="50%">
            <stop stopColor="#58dcfa" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#1d7ba3" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#081520" stopOpacity="0" />
          </radialGradient>

          {/* Isometric floor slab gradient */}
          <linearGradient id="orbit-floor" x1="0" y1="0" x2="0.7" y2="1">
            <stop stopColor="#12394f" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#081520" stopOpacity="0.24" />
          </linearGradient>

          {/* Volumetric scanner laser curtain */}
          <linearGradient id="scan-laser-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="16%" stopColor="#58dcfa" stopOpacity="0.48" />
            <stop offset="85%" stopColor="#2b7ea3" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#58dcfa" stopOpacity="0.38" />
          </linearGradient>

          {/* AI Segmentation mask glow */}
          <filter id="orbit-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <filter id="orbit-laser-bloom" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>

        {/* Ambient background glow */}
        <ellipse cx="340" cy="295" rx="335" ry="180" fill="url(#orbit-ambient)" className="plant-ambient-glow" />

        {/* Centered Isometric Stage */}
        <g transform="translate(340 295)">
          {/* Large Floor Plinth Slab (600px span) */}
          <path
            d="M 0 -185 L 300 -6 Q 312 0 300 6 L 0 185 L -300 6 Q -312 0 -300 -6 Z"
            fill="url(#orbit-floor)"
            stroke="#2b7ea3"
            strokeOpacity="0.55"
            strokeWidth="0.85"
            className="plant-floor-slab"
          />

          {/* Floor Blueprint Grid */}
          <g opacity="0.16" stroke="#58b8dc" strokeWidth="0.6" className="plant-grid">
            {[-150, -100, -50, 0, 50, 100, 150].map((n, i) => (
              <g key={i}>
                <path d={`M ${point(n, -140)} L ${point(n, 140)}`} />
                <path d={`M ${point(-140, n)} L ${point(140, n)}`} />
              </g>
            ))}
          </g>

          {/* ======================================================== */}
          {/* Conveyor Bed Foundation & Support Legs                   */}
          {/* ======================================================== */}
          {/* Plinth Base Foundation */}
          <Box x={-165} y={-18} z={0} w={330} d={36} h={5} tone="plinth" />

          {/* Structural Leg Posts */}
          {[-130, -50, 40, 120].map((x) => (
            <g key={x}>
              <Box x={x} y={-14} z={5} w={7} d={5} h={17} tone="dark" />
              <Box x={x} y={9} z={5} w={7} d={5} h={17} tone="dark" />
            </g>
          ))}

          {/* Conveyor Chassis Side Rails */}
          {/* Rear continuous rail */}
          <Box x={-160} y={-15} z={20} w={320} d={3} h={5} tone="steel" />
          {/* Front rail section 1 (infeed) */}
          <Box x={-160} y={12} z={20} w={210} d={3} h={5} tone="steel" />
          {/* Front rail section 2 (post-diverter) */}
          <Box x={90} y={12} z={20} w={70} d={3} h={5} tone="steel" />

          {/* Conveyor Moving Belt Surface */}
          <polygon
            points={`${point(-160, -13, 22)} ${point(160, -13, 22)} ${point(160, 13, 22)} ${point(-160, 13, 22)}`}
            fill="#091f2c"
            stroke="#255776"
            strokeWidth="0.85"
          />

          {/* Animated Belt Treads */}
          {beltTreadX.map((x, i) => {
            if (x < -155 || x > 155) return null;
            return (
              <path
                key={i}
                d={`M ${point(x, -12, 22.2)} L ${point(x, 12, 22.2)}`}
                stroke="#1f5271"
                strokeWidth="1.3"
                opacity="0.85"
              />
            );
          })}

          {/* End Rollers */}
          <ellipse
            cx={project(-160, 0, 21)[0]}
            cy={project(-160, 0, 21)[1]}
            rx="6"
            ry="11"
            fill="#12354a"
            stroke="#52aed0"
            strokeWidth="0.75"
          />
          <ellipse
            cx={project(160, 0, 21)[0]}
            cy={project(160, 0, 21)[1]}
            rx="6"
            ry="11"
            fill="#12354a"
            stroke="#52aed0"
            strokeWidth="0.75"
          />

          {/* ======================================================== */}
          {/* Reject Diverter Chute & Collection Tray                  */}
          {/* ======================================================== */}
          {/* Diverter Ramp Bed branching towards +y (down-left) */}
          <polygon
            points={`${point(50, 13, 22)} ${point(88, 13, 22)} ${point(88, 48, 15)} ${point(50, 48, 15)}`}
            fill="#0d283b"
            stroke="#2b7ea3"
            strokeWidth="0.8"
          />
          {/* Chute guide side-walls */}
          <path
            d={`M ${point(50, 13, 23.5)} L ${point(50, 48, 16.5)}`}
            stroke="#7cd7f5"
            strokeWidth="1.3"
          />
          <path
            d={`M ${point(88, 13, 23.5)} L ${point(88, 48, 16.5)}`}
            stroke="#7cd7f5"
            strokeWidth="1.3"
          />

          {/* Reject Buffer Tray */}
          <Box x={48} y={48} z={6} w={42} d={28} h={9} tone="plinth" />
          {/* Previously rejected part resting in tray */}
          <Box x={55} y={54} z={15} w={24} d={18} h={9} tone="dark" />
          <path
            d={`M ${point(60, 60, 24.2)} Q ${point(67, 65, 24.2)} ${point(73, 61, 24.2)}`}
            stroke="#52aed0"
            strokeWidth="1.5"
            opacity="0.75"
          />
          <circle
            cx={project(67, 63, 24.5)[0]}
            cy={project(67, 63, 24.5)[1]}
            r="2"
            fill="#58dcfa"
          />

          {/* ======================================================== */}
          {/* Workpieces on Conveyor Line                              */}
          {/* ======================================================== */}

          {/* Part 1: Clean Nominal Part (Bright Cyan Alloy) */}
          {part1.opacity > 0.01 && (
            <g opacity={part1.opacity}>
              <Box
                x={part1.x - 13}
                y={part1.y - 10}
                z={part1.z}
                w={26}
                d={20}
                h={11}
                tone="cargo"
              />
              {/* Metallic surface grain */}
              <ellipse
                cx={project(part1.x, part1.y, part1.z + 11.2)[0]}
                cy={project(part1.x, part1.y, part1.z + 11.2)[1]}
                rx="6"
                ry="3.5"
                fill="none"
                stroke="#d8f4ff"
                strokeOpacity="0.4"
                strokeWidth="0.7"
              />

              {/* Pass indicator pulse when crossing the scan line */}
              {isPart1DirectlyUnderBeam && (
                <g>
                  <polygon
                    points={`${point(part1.x - 13, part1.y - 10, part1.z + 11.3)} ${point(part1.x + 13, part1.y - 10, part1.z + 11.3)} ${point(part1.x + 13, part1.y + 10, part1.z + 11.3)} ${point(part1.x - 13, part1.y + 10, part1.z + 11.3)}`}
                    fill="#6ee2d2"
                    fillOpacity="0.28"
                    stroke="#8ce4fc"
                    strokeWidth="1"
                  />
                  {/* Pass checkmark on top */}
                  <path
                    d={`M ${point(part1.x - 5, part1.y, part1.z + 11.4)} L ${point(part1.x - 1, part1.y + 4, part1.z + 11.4)} L ${point(part1.x + 6, part1.y - 4, part1.z + 11.4)}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}
            </g>
          )}

          {/* Part 2: Defective Part (Features Realistic Surface Scratch) */}
          {part2.opacity > 0.01 && (
            <g opacity={part2.opacity}>
              <Box
                x={part2.x - 13}
                y={part2.y - 10}
                z={part2.z}
                w={26}
                d={20}
                h={11}
                tone="steel"
              />

              {/* Surface Scratch Geometry on top face (z + 11.2) */}
              {/* Baseline physical scratch */}
              <path
                d={`M ${point(part2.x - 7, part2.y - 4, part2.z + 11.2)} ` +
                   `Q ${point(part2.x - 1, part2.y + 4, part2.z + 11.2)} ${point(part2.x + 4, part2.y - 1, part2.z + 11.2)} ` +
                   `T ${point(part2.x + 8, part2.y + 5, part2.z + 11.2)}`}
                fill="none"
                stroke="#102533"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Dynamic AI Segmentation Mask (Electric Cyan & White - NO RED) */}
              {isPart2Scanned && (
                <g>
                  {/* Outer Fluorescent Cyan AI Halo */}
                  <path
                    d={`M ${point(part2.x - 7, part2.y - 4, part2.z + 11.3)} ` +
                       `Q ${point(part2.x - 1, part2.y + 4, part2.z + 11.3)} ${point(part2.x + 4, part2.y - 1, part2.z + 11.3)} ` +
                       `T ${point(part2.x + 8, part2.y + 5, part2.z + 11.3)}`}
                    fill="none"
                    stroke="#58dcfa"
                    strokeWidth="3.8"
                    strokeOpacity="0.85"
                    filter="url(#orbit-glow)"
                    strokeLinecap="round"
                  />
                  {/* Core Bright Precision Segmentation Path */}
                  <path
                    d={`M ${point(part2.x - 7, part2.y - 4, part2.z + 11.3)} ` +
                       `Q ${point(part2.x - 1, part2.y + 4, part2.z + 11.3)} ${point(part2.x + 4, part2.y - 1, part2.z + 11.3)} ` +
                       `T ${point(part2.x + 8, part2.y + 5, part2.z + 11.3)}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />

                  {/* Corner Reticle Brackets framing the detected scratch */}
                  <g stroke="#8ce4fc" strokeWidth="0.9" fill="none">
                    {/* Top-left corner */}
                    <path
                      d={`M ${point(part2.x - 9, part2.y - 6, part2.z + 11.4)} L ${point(part2.x - 5, part2.y - 6, part2.z + 11.4)} M ${point(part2.x - 9, part2.y - 6, part2.z + 11.4)} L ${point(part2.x - 9, part2.y - 2, part2.z + 11.4)}`}
                    />
                    {/* Top-right corner */}
                    <path
                      d={`M ${point(part2.x + 10, part2.y - 6, part2.z + 11.4)} L ${point(part2.x + 6, part2.y - 6, part2.z + 11.4)} M ${point(part2.x + 10, part2.y - 6, part2.z + 11.4)} L ${point(part2.x + 10, part2.y - 2, part2.z + 11.4)}`}
                    />
                    {/* Bottom-left corner */}
                    <path
                      d={`M ${point(part2.x - 9, part2.y + 7, part2.z + 11.4)} L ${point(part2.x - 5, part2.y + 7, part2.z + 11.4)} M ${point(part2.x - 9, part2.y + 7, part2.z + 11.4)} L ${point(part2.x - 9, part2.y + 3, part2.z + 11.4)}`}
                    />
                    {/* Bottom-right corner */}
                    <path
                      d={`M ${point(part2.x + 10, part2.y + 7, part2.z + 11.4)} L ${point(part2.x + 6, part2.y + 7, part2.z + 11.4)} M ${point(part2.x + 10, part2.y + 7, part2.z + 11.4)} L ${point(part2.x + 10, part2.y + 3, part2.z + 11.4)}`}
                    />
                  </g>
                </g>
              )}
            </g>
          )}

          {/* ======================================================== */}
          {/* High-Speed Pneumatic Diverter Gate Arm                   */}
          {/* ======================================================== */}
          <circle
            cx={project(52, -15, 23.5)[0]}
            cy={project(52, -15, 23.5)[1]}
            r="4"
            fill="#0e364d"
            stroke="#8ce4fc"
            strokeWidth="1.3"
          />
          {/* Swiveling Paddle Arm */}
          <path
            d={`M ${point(52, -15, 23.8)} L ${point(armEndX, armEndY, 23.8)}`}
            stroke="#8ce4fc"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle
            cx={project(armEndX, armEndY, 23.8)[0]}
            cy={project(armEndX, armEndY, 23.8)[1]}
            r="2"
            fill="#ffffff"
          />

          {/* ======================================================== */}
          {/* Overhead Vision Inspection Gantry & Optical Camera       */}
          {/* ======================================================== */}
          {/* Rear Upright Column */}
          <Box x={-18} y={-23} z={0} w={7} d={7} h={76} tone="light" />
          {/* Front Upright Column */}
          <Box x={-18} y={17} z={0} w={7} d={7} h={76} tone="light" />

          {/* Overhead Bridge Beam */}
          <Box x={-20} y={-23} z={76} w={10} d={47} h={7} tone="light" />

          {/* Optical Camera Housing */}
          <Box x={-21} y={-8} z={60} w={12} d={16} h={16} tone="cyan" />
          {/* Lens Barrel Cylinder */}
          <polygon
            points={`${point(-20, -5, 60)} ${point(-10, -5, 60)} ${point(-10, 5, 60)} ${point(-20, 5, 60)}`}
            fill="#10384f"
            stroke="#7cd7f5"
            strokeWidth="0.85"
          />
          <polygon
            points={`${point(-19, -4, 52)} ${point(-11, -4, 52)} ${point(-11, 4, 52)} ${point(-19, 4, 52)}`}
            fill="#081b2a"
            stroke="#8ce4fc"
            strokeWidth="1"
          />

          {/* Camera Status Strobe LED */}
          <circle
            cx={project(-15, 0, 76)[0]}
            cy={project(-15, 0, 76)[1]}
            r="2.5"
            fill="#ffffff"
            filter="url(#orbit-glow)"
          />

          {/* ======================================================== */}
          {/* Volumetric Laser Scanner Curtain                         */}
          {/* ======================================================== */}
          <g className="orbit-scan-curtain">
            {/* Rear side plane */}
            <polygon
              points={`${point(-15, 0, 52)} ${point(-24, -13, 22.4)} ${point(-6, -13, 22.4)}`}
              fill="url(#scan-laser-glow)"
            />
            {/* Front side plane */}
            <polygon
              points={`${point(-15, 0, 52)} ${point(-24, 13, 22.4)} ${point(-6, 13, 22.4)}`}
              fill="url(#scan-laser-glow)"
            />
            {/* Belt intersection surface glow */}
            <polygon
              points={`${point(-24, -13, 22.5)} ${point(-6, -13, 22.5)} ${point(-6, 13, 22.5)} ${point(-24, 13, 22.5)}`}
              fill="#58dcfa"
              fillOpacity={isPart2DirectlyUnderBeam ? '0.38' : '0.15'}
            />
            {/* Sharp Laser Scan Line across the belt */}
            <path
              d={`M ${point(-15, -13, 22.8)} L ${point(-15, 13, 22.8)}`}
              stroke="#ffffff"
              strokeWidth="1.8"
              filter="url(#orbit-laser-bloom)"
            />
            <path
              d={`M ${point(-15, -13, 22.8)} L ${point(-15, 13, 22.8)}`}
              stroke="#8ce4fc"
              strokeWidth="0.95"
            />
          </g>

          {/* ======================================================== */}
          {/* Architectural Callout Badges (FuMind Homepage Style)      */}
          {/* ======================================================== */}

          {/* 1. Camera Callout (Top-Left) */}
          <g className="plant-callout">
            <line
              x1={project(-15, 0, 76)[0]}
              y1={project(-15, 0, 76)[1]}
              x2="-145"
              y2="-105"
              className="plant-callout-line"
            />
            <circle
              cx={project(-15, 0, 76)[0]}
              cy={project(-15, 0, 76)[1]}
              r="2.2"
              className="plant-callout-anchor"
            />
            <rect
              x="-245"
              y="-117"
              width="180"
              height="24"
              rx="12"
              className="plant-callout-bg"
            />
            <circle cx="-233" cy="-105" r="2.5" className="plant-callout-dot" />
            <text x="-147" y="-101.7" textAnchor="middle" className="plant-callout-text">
              High-Res Optical Camera · 240 fps
            </text>
          </g>

          {/* 2. AI Segmentation Callout (Top-Right) */}
          <g className={`plant-callout ${isPart2Scanned ? 'is-selected' : ''}`}>
            <line
              x1={project(-15, 0, 35)[0]}
              y1={project(-15, 0, 35)[1]}
              x2="75"
              y2="-105"
              className="plant-callout-line"
            />
            <circle
              cx={project(-15, 0, 35)[0]}
              cy={project(-15, 0, 35)[1]}
              r="2.2"
              className="plant-callout-anchor"
            />
            <rect
              x="65"
              y="-117"
              width="210"
              height="24"
              rx="12"
              className="plant-callout-bg"
            />
            <circle cx="77" cy="-105" r="2.5" className="plant-callout-dot" />
            <text x="177" y="-101.7" textAnchor="middle" className="plant-callout-text">
              {isPart2Scanned
                ? 'Surface Scratch Detected · 0.18mm'
                : 'Real-Time Defect Segmentation'}
            </text>
          </g>

          {/* 3. Rejection Diverter Gate Callout (Bottom-Right) */}
          <g className="plant-callout">
            <line
              x1={project(65, 0, 23)[0]}
              y1={project(65, 0, 23)[1]}
              x2="95"
              y2="75"
              className="plant-callout-line"
            />
            <circle
              cx={project(65, 0, 23)[0]}
              cy={project(65, 0, 23)[1]}
              r="2.2"
              className="plant-callout-anchor"
            />
            <rect
              x="85"
              y="63"
              width="195"
              height="24"
              rx="12"
              className="plant-callout-bg"
            />
            <circle cx="97" cy="75" r="2.5" className="plant-callout-dot" />
            <text x="189" y="78.3" textAnchor="middle" className="plant-callout-text">
              High-Speed Diverter Gate · Reject
            </text>
          </g>
        </g>
      </svg>

      {/* Interactive Caption Bar matching FuMind Connected Factory */}
      <div className="plant-caption">
        <div>
          <span className="plant-status" />
          <strong>Vision Quality: Inline Optical Inspection</strong>
          <span className="plant-caption-description">
            Continuous optical screening with real-time AI scratch segmentation and automated pneumatic diverter gating.
          </span>
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Resume conveyor inspection' : 'Pause conveyor inspection'}
          disabled={!!reduced || !motionEnabled}
        >
          {paused || reduced ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  );
}
