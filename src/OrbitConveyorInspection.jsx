import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { project, point, Box } from './IsometricBox';
import './orbit-conveyor.css';

/**
 * OrbitConveyorInspection
 * 
 * Precision mechanical conveyor optical inspection cell matching EdgeIoT and FuMind's
 * Connected Factory in blueprint accuracy, clean mathematical lines, and unpanelled layout:
 * - Unpanelled: No card borders or heavy box containers; bleeds into the hero canvas
 * - Precision CAD lines: 0.5px - 0.8px stroke hierarchy, true isometric cylinders and circles
 * - Color system: 100% FuMind blueprint cyans, ice-blues, and deep slate/navies (NO red/orange)
 * - Dynamic AI segmentation: Crisp cyan & white scratch contour with reticle brackets
 * - Gating: Automated pneumatic diverter with rotary actuator and precision stainless chute
 * - Direct-drive head motor: Cylindrical stator with cooling fins and terminal box matching EdgeIoT
 */
export default function OrbitConveyorInspection({
  motionEnabled = true,
  showFloor = true,
  showTopline = true,
  showCaption = true,
  showBadges = true,
}) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hoveredPart, setHoveredPart] = useState(null);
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

  // True Isometric Helpers matching EdgeIoT precision
  // Circular path in Y-Z plane at X (e.g., motor stator, pulleys along X)
  const makeIsoCircleYZ = (x, y0, z0, r, segments = 16) => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const th = (i / segments) * 2 * Math.PI;
      const y = y0 + r * Math.cos(th);
      const z = z0 + r * Math.sin(th);
      pts.push(project(x, y, z));
    }
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ' Z';
  };

  // Circular path in X-Z plane at Y (e.g., conveyor rollers spanning Y)
  const makeIsoCircleXZ = (x0, y, z0, r, segments = 16) => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const th = (i / segments) * 2 * Math.PI;
      const x = x0 + r * Math.cos(th);
      const z = z0 + r * Math.sin(th);
      pts.push(project(x, y, z));
    }
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ' Z';
  };

  // Circular path in X-Y plane at Z (horizontal face e.g. machined bore on top of workpiece, camera lens face)
  const makeIsoCircleXY = (x0, y0, z0, r, segments = 16) => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const th = (i / segments) * 2 * Math.PI;
      const x = x0 + r * Math.cos(th);
      const y = y0 + r * Math.sin(th);
      pts.push(project(x, y, z0));
    }
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ' Z';
  };

  // Cylindrical facet renderer along X axis (e.g. drive motor body)
  const renderCylinderX = (x1, x2, y0, z0, r, n = 12) => {
    const facets = [];
    for (let i = 0; i < n; i++) {
      const th1 = (i / n) * 2 * Math.PI;
      const th2 = ((i + 1) / n) * 2 * Math.PI;
      const y1A = y0 + r * Math.cos(th1);
      const z1A = z0 + r * Math.sin(th1);
      const y1B = y0 + r * Math.cos(th2);
      const z1B = z0 + r * Math.sin(th2);

      const p1 = project(x1, y1A, z1A);
      const p2 = project(x2, y1A, z1A);
      const p3 = project(x2, y1B, z1B);
      const p4 = project(x1, y1B, z1B);

      const sinMid = Math.sin((th1 + th2) / 2);
      const cosMid = Math.cos((th1 + th2) / 2);

      let fill = 'var(--iso-cyl-rear, #16435e)';
      let cls = 'iso-cyl-rear';
      if (sinMid > 0.4) {
        fill = 'var(--iso-cyl-top, #2c7399)';
        cls = 'iso-cyl-top';
      } else if (sinMid > -0.2 && cosMid > 0) {
        fill = 'var(--iso-cyl-front, #1d5475)';
        cls = 'iso-cyl-front';
      } else if (sinMid > -0.2 && cosMid <= 0) {
        fill = 'var(--iso-cyl-rear, #16435e)';
        cls = 'iso-cyl-rear';
      } else {
        fill = 'var(--iso-cyl-under, #0d2838)';
        cls = 'iso-cyl-under';
      }

      facets.push(
        <polygon
          key={`cylx-${i}`}
          points={`${p1.join(',')} ${p2.join(',')} ${p3.join(',')} ${p4.join(',')}`}
          fill={fill}
          className={`iso-cyl-facet ${cls}`}
          stroke="var(--iso-cyl-stroke, #52c8f2)"
          strokeOpacity="var(--iso-cyl-stroke-op, 0.22)"
          strokeWidth="0.5"
        />
      );
    }
    return facets;
  };

  // Cylindrical facet renderer along Y axis (e.g. conveyor end rollers)
  const renderRollerCylinderY = (x0, y1, y2, z0, r, n = 12) => {
    const facets = [];
    for (let i = 0; i < n; i++) {
      const th1 = (i / n) * 2 * Math.PI;
      const th2 = ((i + 1) / n) * 2 * Math.PI;
      const xA = x0 + r * Math.cos(th1);
      const zA = z0 + r * Math.sin(th1);
      const xB = x0 + r * Math.cos(th2);
      const zB = z0 + r * Math.sin(th2);

      const p1 = project(xA, y1, zA);
      const p2 = project(xA, y2, zA);
      const p3 = project(xB, y2, zB);
      const p4 = project(xB, y1, zB);

      const sinMid = Math.sin((th1 + th2) / 2);
      let fill = 'var(--iso-cyl-front, #1d5475)';
      let cls = 'iso-cyl-front';
      if (sinMid > 0.4) {
        fill = 'var(--iso-cyl-top, #2c7399)';
        cls = 'iso-cyl-top';
      } else if (sinMid > -0.2) {
        fill = 'var(--iso-cyl-front, #1d5475)';
        cls = 'iso-cyl-front';
      } else {
        fill = 'var(--iso-cyl-under, #0d2838)';
        cls = 'iso-cyl-under';
      }

      facets.push(
        <polygon
          key={`roly-${i}`}
          points={`${p1.join(',')} ${p2.join(',')} ${p3.join(',')} ${p4.join(',')}`}
          fill={fill}
          className={`iso-cyl-facet ${cls}`}
          stroke="var(--iso-cyl-stroke, #52c8f2)"
          strokeOpacity="var(--iso-cyl-stroke-op, 0.22)"
          strokeWidth="0.5"
        />
      );
    }
    return facets;
  };

  // Two evenly spaced workpieces across the line (perfect, rhythmic industrial cadence)
  // Part 1: Clean Nominal Part
  const u1 = progress;
  // Part 2: Defective Part with Surface Scratch (spaced exactly 0.5 apart)
  const u2 = (progress + 0.5) % 1;

  // Calculate coordinates for a part along the isometric conveyor with constant velocity (zero stutter)
  const getPartTransform = (u, isDefect) => {
    // Defect part deflects at diverter (u: 0.65 -> 0.90)
    if (isDefect && u >= 0.65) {
      const v = Math.min(1, (u - 0.65) / 0.22);
      let x, y, z;
      if (v <= 0.40) {
        // Phase 1: Guided diagonally across flat belt surface to front edge (y: 0 -> 16)
        const t = v / 0.40;
        x = 48 + t * 20; // 48 -> 68 (centers inside the 48-90 front gap)
        y = t * 16;      // 0 -> 16 (sliding across belt surface)
        z = 20.5;        // FLAT ON TOP OF BELT, never drops below surface!
      } else {
        // Phase 2: Gliding down the stainless chute ramp into the collection bin (y: 16 -> 48)
        const t = (v - 0.40) / 0.60;
        x = 68 + t * 1;  // 68 -> 69 (centered perfectly on chute axis)
        y = 16 + t * 32; // 16 -> 48 (down the ramp)
        z = 20.5 - t * 7; // 20.5 -> 13.5 (resting on chute ramp bed down to bin floor)
      }
      const opacity = u > 0.85 ? Math.max(0, 1 - (u - 0.85) / 0.08) : 1;
      return { x, y, z, opacity };
    }

    // Straight line movement at constant speed (dx/du = 320 everywhere)
    const x = -160 + u * 320;
    // Smooth fade in at infeed roller, fade out at discharge roller
    let opacity = 1;
    if (u < 0.05) {
      opacity = u / 0.05;
    } else if (u > 0.95) {
      opacity = Math.max(0, 1 - (u - 0.95) / 0.05);
    }
    return { x, y: 0, z: 20.5, opacity };
  };

  const part1 = getPartTransform(u1, false);
  const part2 = getPartTransform(u2, true);

  // Inspection states (beam is at x = -15, which corresponds to u = 145 / 320 ≈ 0.453)
  const isPart2Scanned = u2 >= 0.45 && u2 <= 0.88;
  const isPart2DirectlyUnderBeam = u2 >= 0.42 && u2 <= 0.48;
  const isPart1DirectlyUnderBeam = u1 >= 0.42 && u1 <= 0.48;
  // Divert starts at u = 0.65; until then the defect part shares the belt depth layer
  // so the front gantry pillar correctly occludes it while scanning.
  const isPart2Diverted = u2 >= 0.65;

  // Diverter pneumatic arm angle: swings open smoothly when defective part approaches (u2 in [0.58, 0.82])
  let diverterAngle = 0; // degrees
  if (u2 >= 0.58 && u2 <= 0.82) {
    if (u2 < 0.64) {
      diverterAngle = ((u2 - 0.58) / 0.06) * 32;
    } else if (u2 > 0.76) {
      diverterAngle = (1 - (u2 - 0.76) / 0.06) * 32;
    } else {
      diverterAngle = 32;
    }
  }

  // Calculate diverter arm geometry
  // Pivot at (52, -16, 21.5), arm length 32 units
  const rad = (diverterAngle * Math.PI) / 180;
  const armEndX = 52 + Math.cos(rad) * 32;
  const armEndY = -16 + Math.sin(rad) * 32;

  // Conveyor moving belt tread ticks (16 ticks spaced 20 units, matching exact speed 320 * progress)
  const beltTreadX = Array.from({ length: 16 }, (_, i) => {
    return -160 + ((i * 20 + progress * 320) % 320);
  });

  // Defective workpiece markup — painted in belt depth while on-line, chute depth when diverted
  const renderDefectivePart = () => (
    <g opacity={part2.opacity} className="orbit-defective-part">
      <Box
        x={part2.x - 12}
        y={part2.y - 9}
        z={part2.z}
        w={24}
        d={18}
        h={10}
        tone="steel"
      />

      {/* True Isometric Machined Center Bore */}
      <path
        d={makeIsoCircleXY(part2.x, part2.y, part2.z + 10.2, 4.2, 16)}
        fill="none"
        stroke="#d8f4ff"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      />

      {/* Surface Scratch Geometry on top face */}
      <path
        d={`M ${point(part2.x - 6, part2.y - 3.5, part2.z + 10.3)} ` +
           `Q ${point(part2.x - 1, part2.y + 3.5, part2.z + 10.3)} ${point(part2.x + 3, part2.y - 1, part2.z + 10.3)} ` +
           `T ${point(part2.x + 7, part2.y + 4.5, part2.z + 10.3)}`}
        fill="none"
        stroke="var(--iso-scratch, #0e2330)"
        strokeWidth="1.3"
        strokeLinecap="round"
        className="iso-scratch-line"
      />

      {/* Dynamic AI Segmentation Mask (Electric Cyan & White - NO RED) */}
      {isPart2Scanned && (
        <g>
          {/* Outer Fluorescent Cyan AI Mask */}
          <path
            d={`M ${point(part2.x - 6, part2.y - 3.5, part2.z + 10.4)} ` +
               `Q ${point(part2.x - 1, part2.y + 3.5, part2.z + 10.4)} ${point(part2.x + 3, part2.y - 1, part2.z + 10.4)} ` +
               `T ${point(part2.x + 7, part2.y + 4.5, part2.z + 10.4)}`}
            fill="none"
            stroke="#58dcfa"
            strokeWidth="2.4"
            strokeOpacity="0.85"
            strokeLinecap="round"
          />
          {/* Core Bright Precision Segmentation Path */}
          <path
            d={`M ${point(part2.x - 6, part2.y - 3.5, part2.z + 10.4)} ` +
               `Q ${point(part2.x - 1, part2.y + 3.5, part2.z + 10.4)} ${point(part2.x + 3, part2.y - 1, part2.z + 10.4)} ` +
               `T ${point(part2.x + 7, part2.y + 4.5, part2.z + 10.4)}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          {/* Corner Reticle Brackets framing the detected scratch */}
          <g stroke="#8ce4fc" strokeWidth="0.75" fill="none">
            <path
              d={`M ${point(part2.x - 8, part2.y - 5.5, part2.z + 10.5)} L ${point(part2.x - 4, part2.y - 5.5, part2.z + 10.5)} M ${point(part2.x - 8, part2.y - 5.5, part2.z + 10.5)} L ${point(part2.x - 8, part2.y - 1.5, part2.z + 10.5)}`}
            />
            <path
              d={`M ${point(part2.x + 9, part2.y - 5.5, part2.z + 10.5)} L ${point(part2.x + 5, part2.y - 5.5, part2.z + 10.5)} M ${point(part2.x + 9, part2.y - 5.5, part2.z + 10.5)} L ${point(part2.x + 9, part2.y - 1.5, part2.z + 10.5)}`}
            />
            <path
              d={`M ${point(part2.x - 8, part2.y + 6.5, part2.z + 10.5)} L ${point(part2.x - 4, part2.y + 6.5, part2.z + 10.5)} M ${point(part2.x - 8, part2.y + 6.5, part2.z + 10.5)} L ${point(part2.x - 8, part2.y + 2.5, part2.z + 10.5)}`}
            />
            <path
              d={`M ${point(part2.x + 9, part2.y + 6.5, part2.z + 10.5)} L ${point(part2.x + 5, part2.y + 6.5, part2.z + 10.5)} M ${point(part2.x + 9, part2.y + 6.5, part2.z + 10.5)} L ${point(part2.x + 9, part2.y + 2.5, part2.z + 10.5)}`}
            />
          </g>
        </g>
      )}
    </g>
  );

  return (
    <div className={`factory-scene orbit-hero-scene ${moving ? 'is-running' : 'is-paused'}`}>
      {/* Topline header bar matching FuMind homepage Connected Factory */}
      {showTopline && (
        <div className="plant-topline">
          <span>
            <i /> FUMIND ORBIT // VISION QUALITY INSPECTION CELL
          </span>
          <span>AI OPTICAL SEGMENTATION · 240 FPS · SUB-15MS GATING</span>
        </div>
      )}

      {/* Main Isometric Blueprint SVG Viewport (Larger, unboxed) */}
      <svg
        viewBox={showFloor ? '25 75 680 430' : showBadges ? '35 105 650 315' : '105 160 470 250'}
        className="plant-svg orbit-hero-svg"
        aria-label="Interactive animated conveyor optical inspection with real-time AI defect detection"
      >
        <defs>
          {/* Ambient radial glow under the inspection cell */}
          <radialGradient id="orbit-ambient" cx="50%" cy="50%" r="50%">
            <stop stopColor="#58dcfa" stopOpacity="0.32" />
            <stop offset="46%" stopColor="#1d7ba3" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#081520" stopOpacity="0" />
          </radialGradient>

          {/* Isometric floor slab gradient */}
          <linearGradient id="orbit-floor" x1="0" y1="0" x2="0.7" y2="1">
            <stop stopColor="#14415e" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#091c2b" stopOpacity="0.45" />
          </linearGradient>

          {/* Crisp laser scan curtain gradient matching EdgeIoT camera cone */}
          <linearGradient id="scan-laser-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#58dcfa" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#58dcfa" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Ambient background glow */}
        <ellipse
          cx={showFloor ? 340 : 340}
          cy={showFloor ? 295 : 285}
          rx={showFloor ? 335 : 235}
          ry={showFloor ? 180 : 125}
          fill="url(#orbit-ambient)"
          className="plant-ambient-glow"
        />

        {/* Centered Isometric Stage */}
        <g transform="translate(340 295)">
          {showFloor && (
            <>
              {/* Floor Plinth Bevel Rim */}
              <path
                d="M 0 185 L 300 6 L 300 12 L 0 191 L -300 12 L -300 6 Z"
                className="plant-floor-rim"
              />

              {/* Large Floor Plinth Slab (600px span) */}
              <path
                d="M 0 -185 L 300 -6 Q 312 0 300 6 L 0 185 L -300 6 Q -312 0 -300 -6 Z"
                fill="url(#orbit-floor)"
                stroke="#359bc4"
                strokeOpacity="0.68"
                strokeWidth="0.95"
                className="plant-floor-slab"
              />

              {/* Floor Blueprint Grid */}
              <g opacity="0.25" stroke="#58b8dc" strokeWidth="0.65" className="plant-grid">
                {[-150, -100, -50, 0, 50, 100, 150].map((n, i) => (
                  <g key={i}>
                    <path d={`M ${point(n, -140)} L ${point(n, 140)}`} />
                    <path d={`M ${point(-140, n)} L ${point(140, n)}`} />
                  </g>
                ))}
              </g>
            </>
          )}

          {/* ======================================================== */}
          {/* CONVEYOR BED FOUNDATION & PRECISION T-SLOT RAILS          */}
          {/* ======================================================== */}
          {/* Machine Concrete / Steel Foundation Base (wide enough for outboard gantry feet) */}
          <Box x={-165} y={-34} z={0} w={330} d={68} h={6} tone="plinth" />

          {/* Dual Precision Extruded Aluminum T-Slot Rails (Matching EdgeIoT) */}
          <Box x={-162} y={-22} z={6} w={324} d={8} h={4} tone="steel" />
          <Box x={-162} y={14} z={6} w={324} d={8} h={4} tone="steel" />

          {/* Structural Leg Pillars */}
          {[-130, -50, 35, 120].map((x) => (
            <g key={x}>
              <Box x={x} y={-20} z={6} w={8} d={6} h={10} tone="dark" />
              <Box x={x} y={14} z={6} w={8} d={6} h={10} tone="dark" />
            </g>
          ))}

          {/* Conveyor Bed Slider Plate */}
          <Box x={-160} y={-17} z={16} w={320} d={34} h={4} tone="dark" />

          {/* Conveyor Chassis Rear Guard Flange (Background Layer) */}
          <Box x={-160} y={-19.5} z={20} w={320} d={3} h={4} tone="steel" />

          {/* Conveyor Moving Belt Surface */}
          <polygon
            points={`${point(-160, -16, 20.5)} ${point(160, -16, 20.5)} ${point(160, 16, 20.5)} ${point(-160, 16, 20.5)}`}
            fill="var(--iso-belt-surf, #091f2c)"
            stroke="var(--iso-belt-stroke, #255776)"
            strokeWidth="0.65"
            className="iso-belt-surface"
          />

          {/* High-Precision Micro-Grooved Animated Belt Treads */}
          {beltTreadX.map((x, i) => {
            if (x < -156 || x > 156) return null;
            return (
              <path
                key={i}
                d={`M ${point(x, -15.5, 20.7)} L ${point(x, 15.5, 20.7)}`}
                stroke="var(--iso-belt-tread, #2c7399)"
                strokeWidth="0.55"
                strokeOpacity="0.5"
                className="iso-belt-tread"
              />
            );
          })}

          {/* ======================================================== */}
          {/* MATHEMATICALLY PROJECTED END ROLLERS                     */}
          {/* ======================================================== */}
          {/* Tail Roller at Infeed (x = -160) */}
          {renderRollerCylinderY(-160, -16, 16, 18, 5.5, 14)}
          <path
            d={makeIsoCircleXZ(-160, 16, 18, 5.5, 16)}
            fill="var(--iso-roller-cap, #12384f)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.75"
            className="iso-roller-cap"
          />
          <path
            d={makeIsoCircleXZ(-160, 18, 18, 2, 12)}
            fill="var(--iso-roller-hub, #091d2a)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.6"
            className="iso-roller-hub"
          />

          {/* Head Roller at Discharge (x = 160) */}
          {renderRollerCylinderY(160, -16, 16, 18, 5.5, 14)}
          <path
            d={makeIsoCircleXZ(160, 16, 18, 5.5, 16)}
            fill="var(--iso-roller-cap, #12384f)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.75"
            className="iso-roller-cap"
          />
          <path
            d={makeIsoCircleXZ(160, 18, 18, 2, 12)}
            fill="var(--iso-roller-hub, #091d2a)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.6"
            className="iso-roller-hub"
          />

          {/* ======================================================== */}
          {/* DIRECT-DRIVE GEARMOTOR (Crafted with EdgeIoT Precision)  */}
          {/* ======================================================== */}
          {/* Head Pulley Axle Extension into Gearbox */}
          {renderRollerCylinderY(160, -26, -16, 18, 2.5, 8)}

          {/* Right-Angle Helical Reducer Gearbox */}
          <Box x={152} y={-27} z={10} w={16} d={11} h={16} tone="steel" />
          <ellipse
            cx={project(160, -27, 18)[0]}
            cy={project(160, -27, 18)[1]}
            rx="2.5"
            ry="4.5"
            fill="var(--iso-cap-cowl, #091d2a)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.6"
            className="iso-cap-cowl"
          />

          {/* AC Induction Motor Stator Body along X (Matching EdgeIoT Motor) */}
          {renderCylinderX(136, 164, -36, 18, 8, 14)}

          {/* Longitudinal Cooling Fins */}
          {[142, 148, 154, 160].map((fx) => (
            <path
              key={fx}
              d={makeIsoCircleYZ(fx, -36, 18, 9.2, 16)}
              fill="none"
              stroke="var(--iso-fin-stroke, #52c8f2)"
              strokeWidth="0.8"
              strokeOpacity="0.7"
              className="iso-fin-ring"
            />
          ))}

          {/* Rear Motor Fan Cowl Cap */}
          <path
            d={makeIsoCircleYZ(136, -36, 18, 8, 16)}
            fill="var(--iso-cap-cowl, #091d2a)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.75"
            className="iso-cap-cowl"
          />

          {/* Motor Terminal Junction Box */}
          <Box x={146} y={-39} z={26} w={12} d={8} h={6} tone="cyan" />
          {/* Conduit Gland & Routed Power Cable */}
          <circle cx={project(152, -35, 29)[0]} cy={project(152, -35, 29)[1]} r="1.5" fill="#58dcfa" />
          <path
            d={`M ${project(152, -35, 29)[0]} ${project(152, -35, 29)[1]} Q ${project(152, -26, 20)[0]} ${project(152, -26, 20)[1]} ${project(150, -22, 12)[0]} ${project(150, -22, 12)[1]}`}
            stroke="#52c8f2"
            strokeWidth="0.85"
            strokeDasharray="2 1"
            fill="none"
            opacity="0.75"
          />

          {/* ======================================================== */}
          {/* INFEED REAR GUIDE RAIL & REAR PHOTOELECTRIC SENSOR       */}
          {/* ======================================================== */}
          {/* Rear Adjustable Lateral Guide Rail */}
          <path
            d={`M ${point(-156, -14.5, 23)} L ${point(-70, -14.5, 23)}`}
            stroke="#52c8f2"
            strokeWidth="0.8"
            opacity="0.75"
          />
          {[-140, -95].map((x) => (
            <line
              key={`rg-${x}`}
              x1={project(x, -14.5, 20)[0]}
              y1={project(x, -14.5, 20)[1]}
              x2={project(x, -14.5, 24)[0]}
              y2={project(x, -14.5, 24)[1]}
              stroke="#7cd7f5"
              strokeWidth="1"
            />
          ))}
          {/* Rear Photoelectric Barrel Sensor (x = -75, y = -20) */}
          <Box x={-78} y={-20} z={19} w={6} d={4} h={6} tone="steel" />
          {/* Optical trigger beam crossing the belt */}
          <path
            d={`M ${point(-75, -16, 22)} L ${point(-75, 16, 22)}`}
            stroke="#58dcfa"
            strokeWidth="0.75"
            strokeDasharray="2 2"
            opacity="0.7"
          />
          <circle cx={project(-75, -16, 22)[0]} cy={project(-75, -16, 22)[1]} r="1.3" fill="#ffffff" />

          {/* ======================================================== */}
          {/* OVERHEAD OPTICAL VISION GANTRY (BEHIND-THE-BELT LAYER)   */}
          {/* ======================================================== */}
          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('camera')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            {/* Rear Column Mounting Foot Bracket — on foundation, clear of belt (y = -33.5 to -24.5) */}
            <Box x={-20} y={-33.5} z={6} w={11} d={9} h={4} tone="dark" />

            {/* Rear Vertical Column (y = -32 to -25, rises from z = 10 to 76) */}
            <Box x={-18} y={-32} z={10} w={7} d={7} h={66} tone="steel" />

            {/* Industrial Smart Camera Enclosure (Suspended from beam z = 54 to 76) */}
            <Box x={-20} y={-8} z={54} w={11} d={16} h={22} tone="cyan" />

            {/* Precision Optical Lens Barrel (Facing straight down along Z) */}
            <path
              d={makeIsoCircleXY(-14.5, 0, 54, 5.2, 16)}
              fill="var(--iso-lens-outer, #0d2838)"
              stroke="var(--iso-cyl-stroke, #52c8f2)"
              strokeWidth="0.75"
              className="iso-lens-outer"
            />
            <path
              d={makeIsoCircleXY(-14.5, 0, 46, 3.6, 16)}
              fill="var(--iso-lens-inner, #061824)"
              stroke="var(--iso-cyl-stroke, #8ce4fc)"
              strokeWidth="0.85"
              className="iso-lens-inner"
            />

            {/* Dual Precision Darkfield LED Strobe Bars */}
            <Box x={-19} y={-14} z={50} w={9} d={5} h={4} tone="steel" />
            <Box x={-19} y={9} z={50} w={9} d={5} h={4} tone="steel" />
            <polygon
              points={`${point(-19, -14, 50)} ${point(-10, -14, 50)} ${point(-10, -9, 50)} ${point(-19, -9, 50)}`}
              fill="#c4f6ff"
              opacity="0.75"
            />
            <polygon
              points={`${point(-19, 9, 50)} ${point(-10, 9, 50)} ${point(-10, 14, 50)} ${point(-19, 14, 50)}`}
              fill="#c4f6ff"
              opacity="0.75"
            />
          </g>

          {/* ======================================================== */}
          {/* CRISP LASER SCANNER CURTAIN                              */}
          {/* ======================================================== */}
          <g
            className="interactive-cad-part orbit-scan-curtain"
            onMouseEnter={() => !showBadges && setHoveredPart('scanner')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            {/* Elegant Translucent Laser Sheet Polygon */}
            <polygon
              points={`
                ${project(-14.5, 0, 46).join(',')}
                ${project(-15, -16, 20.8).join(',')}
                ${project(-15, 16, 20.8).join(',')}
              `}
              fill="url(#scan-laser-glow)"
              stroke="#58dcfa"
              strokeWidth="0.5"
              strokeDasharray="3 3"
              strokeOpacity="0.5"
            />

            {/* Belt Intersection Scan Footprint */}
            <polygon
              points={`
                ${point(-17, -16, 20.8)}
                ${point(-13, -16, 20.8)}
                ${point(-13, 16, 20.8)}
                ${point(-17, 16, 20.8)}
              `}
              fill="#58dcfa"
              fillOpacity={isPart2DirectlyUnderBeam ? '0.35' : '0.12'}
            />

            {/* Crisp, Razor-Sharp Laser Scan Line Across Belt */}
            <path
              d={`M ${point(-15, -16, 21)} L ${point(-15, 16, 21)}`}
              stroke="#ffffff"
              strokeWidth="1.1"
            />
            <path
              d={`M ${point(-15, -16, 21)} L ${point(-15, 16, 21)}`}
              stroke="#58dcfa"
              strokeWidth="0.6"
            />
          </g>

          {/* ======================================================== */}
          {/* WORKPIECES ON CONVEYOR LINE (MIDDLE DEPTH LAYER)         */}
          {/* ======================================================== */}

          {/* Part 1: Clean Nominal Part (Bright Cyan Alloy) */}
          {part1.opacity > 0.01 && (
            <g opacity={part1.opacity}>
              <Box
                x={part1.x - 12}
                y={part1.y - 9}
                z={part1.z}
                w={24}
                d={18}
                h={10}
                tone="cargo"
              />
              {/* True Isometric Machined Center Bore */}
              <path
                d={makeIsoCircleXY(part1.x, part1.y, part1.z + 10.2, 4.2, 16)}
                fill="none"
                stroke="#d8f4ff"
                strokeOpacity="0.45"
                strokeWidth="0.6"
              />

              {/* Pass indicator pulse when crossing the scan line */}
              {isPart1DirectlyUnderBeam && (
                <g>
                  <polygon
                    points={`
                      ${point(part1.x - 12, part1.y - 9, part1.z + 10.3)}
                      ${point(part1.x + 12, part1.y - 9, part1.z + 10.3)}
                      ${point(part1.x + 12, part1.y + 9, part1.z + 10.3)}
                      ${point(part1.x - 12, part1.y + 9, part1.z + 10.3)}
                    `}
                    fill="#6ee2d2"
                    fillOpacity="0.25"
                    stroke="#8ce4fc"
                    strokeWidth="0.75"
                  />
                  {/* Clean pass checkmark */}
                  <path
                    d={`M ${point(part1.x - 4, part1.y, part1.z + 10.4)} L ${point(part1.x - 1, part1.y + 3.5, part1.z + 10.4)} L ${point(part1.x + 5, part1.y - 3.5, part1.z + 10.4)}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}
            </g>
          )}

          {/* Part 2 on-belt: same depth as Part 1 so the front gantry pillar occludes it */}
          {part2.opacity > 0.01 && !isPart2Diverted && renderDefectivePart()}

          {/* ======================================================== */}
          {/* FOREGROUND LAYER (OCCLUDES PASSING WORKPIECES PROPERLY)  */}
          {/* ======================================================== */}

          {/* FRONT GANTRY PILLAR & FOOT BRACKET                        */}
          {/* Symmetrically outboard of the front rail / belt (y = 25 to 32) */}
          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('camera')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            {/* Front Column Mounting Foot Bracket — on foundation, clear of belt (y = 24.5 to 33.5) */}
            <Box x={-20} y={24.5} z={6} w={11} d={9} h={4} tone="dark" />
            {/* Front Vertical Column (y = 25 to 32, rises from z = 10 to 76) */}
            <Box x={-18} y={25} z={10} w={7} d={7} h={66} tone="steel" />
          </g>

          {/* OVERHEAD TRANSVERSE BRIDGE CROSSBEAM                      */}
          {/* Caps BOTH outboard pillars at z = 76 to 84 (y = -32 to 32) */}
          <Box x={-19} y={-32} z={76} w={9} d={64} h={8} tone="steel" />

          {/* Linear Top Guide Rail spanning the full beam */}
          <path
            d={`M ${point(-14.5, -30, 84.5)} L ${point(-14.5, 30, 84.5)}`}
            stroke="#7cd7f5"
            strokeWidth="0.75"
            opacity="0.6"
          />

          {/* Status Beacon / Andon Aperture on Top of Beam */}
          <path
            d={`M ${point(-20, -5, 84)} L ${point(-20, 5, 84)}`}
            stroke="#ffffff"
            strokeWidth="1.2"
          />
          <circle
            cx={project(-14.5, 0, 84)[0]}
            cy={project(-14.5, 0, 84)[1]}
            r="2"
            fill="#58dcfa"
          />

          {/* Infeed Front Lateral Guide Rail & Front Photoelectric Sensor */}
          <path
            d={`M ${point(-156, 14.5, 23)} L ${point(-70, 14.5, 23)}`}
            stroke="#52c8f2"
            strokeWidth="0.8"
            opacity="0.75"
          />
          {[-140, -95].map((x) => (
            <line
              key={`fg-${x}`}
              x1={project(x, 14.5, 20)[0]}
              y1={project(x, 14.5, 20)[1]}
              x2={project(x, 14.5, 24)[0]}
              y2={project(x, 14.5, 24)[1]}
              stroke="#7cd7f5"
              strokeWidth="1"
            />
          ))}
          {/* Front Photoelectric Barrel Sensor (x = -75, y = 16) */}
          <Box x={-78} y={16} z={19} w={6} d={4} h={6} tone="steel" />
          <circle cx={project(-75, 16, 22)[0]} cy={project(-75, 16, 22)[1]} r="1.3" fill="#10b981" />

          {/* Conveyor Chassis Front Guard Flanges (In Front of Belt) */}
          <Box x={-160} y={16.5} z={20} w={208} d={3} h={4} tone="steel" />
          <Box x={90} y={16.5} z={20} w={70} d={3} h={4} tone="steel" />

          {/* ======================================================== */}
          {/* PRECISION PNEUMATIC DIVERTER & STAINLESS REJECT CHUTE     */}
          {/* ======================================================== */}
          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('diverter')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            {/* Diverter Rotary Pivot Hub */}
            <path
              d={makeIsoCircleXY(52, -16, 23, 3.2, 14)}
              fill="var(--iso-roller-cap, #12384f)"
              stroke="var(--iso-cyl-stroke, #52c8f2)"
              strokeWidth="0.75"
              className="iso-roller-cap"
            />
            <circle cx={project(52, -16, 24)[0]} cy={project(52, -16, 24)[1]} r="1.4" fill="#ffffff" />

            {/* Compact Pneumatic Actuator Cylinder behind rear rail */}
            <Box x={38} y={-23} z={19} w={12} d={5} h={5} tone="dark" />
            <line
              x1={project(50, -21, 21.5)[0]}
              y1={project(50, -21, 21.5)[1]}
              x2={project(52, -16, 21.5)[0]}
              y2={project(52, -16, 21.5)[1]}
              stroke="#dceef7"
              strokeWidth="1"
            />

            {/* Machined Bevelled Diverter Arm Blade */}
            <polygon
              points={`
                ${point(52, -16, 21.5)}
                ${point(armEndX, armEndY, 21.5)}
                ${point(armEndX, armEndY, 23.5)}
                ${point(52, -16, 23.5)}
              `}
              fill="var(--iso-diverter-arm, #2b7ea3)"
              stroke="var(--iso-diverter-stroke, #8ce4fc)"
              strokeWidth="0.7"
              className="iso-diverter-arm"
            />
            <circle cx={project(armEndX, armEndY, 22.5)[0]} cy={project(armEndX, armEndY, 22.5)[1]} r="1.4" fill="#ffffff" />

            {/* Stainless Steel Reject Ramp Bed */}
            <polygon
              points={`
                ${point(50, 16, 20.5)}
                ${point(88, 16, 20.5)}
                ${point(88, 50, 13)}
                ${point(50, 50, 13)}
              `}
              fill="var(--iso-chute-bed, #0d2838)"
              stroke="var(--iso-cyl-stroke, #52c8f2)"
              strokeOpacity="0.4"
              strokeWidth="0.6"
              className="iso-chute-bed"
            />

            {/* Precision 3D Chute Side Flanges */}
            <polygon
              points={`
                ${point(50, 16, 20.5)}
                ${point(50, 50, 13)}
                ${point(50, 50, 17)}
                ${point(50, 16, 24.5)}
              `}
              fill="var(--iso-chute-flange1, #16435e)"
              stroke="var(--iso-cyl-stroke, #52c8f2)"
              strokeOpacity="0.35"
              strokeWidth="0.55"
              className="iso-chute-flange1"
            />
            <polygon
              points={`
                ${point(88, 16, 20.5)}
                ${point(88, 50, 13)}
                ${point(88, 50, 17)}
                ${point(88, 16, 24.5)}
              `}
              fill="var(--iso-chute-flange2, #12384f)"
              stroke="var(--iso-cyl-stroke, #52c8f2)"
              strokeOpacity="0.35"
              strokeWidth="0.55"
              className="iso-chute-flange2"
            />

            {/* Precision Reject Collection Buffer Bin */}
            <Box x={46} y={50} z={4} w={46} d={26} h={9} tone="plinth" />
            <polygon
              points={`
                ${point(49, 53, 13)}
                ${point(89, 53, 13)}
                ${point(89, 73, 13)}
                ${point(49, 73, 13)}
              `}
              fill="var(--iso-bin-inner, #071722)"
              stroke="var(--iso-belt-tread, #2b7ea3)"
              strokeWidth="0.6"
              className="iso-bin-inner"
            />

            {/* Diverted defective part rides the chute (in front of belt / pillar depth) */}
            {part2.opacity > 0.01 && isPart2Diverted && renderDefectivePart()}
          </g>

          {/* ======================================================== */}
          {/* Technical Hardware & Inspection Badges (Product Page)     */}
          {/* ======================================================== */}
          {showBadges && (
            <>
              {/* Badge 1: High-Res Optical Camera (Top-Left) */}
              <g transform="translate(-235, -135)" className="plant-callout orbit-callout">
                <rect
                  x="0"
                  y="0"
                  width="200"
                  height="26"
                  rx="13"
                  className="plant-callout-bg"
                />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  High-Res Optical Camera
                </text>
                <text x="188" y="16.5" textAnchor="end" className="plant-callout-meta">
                  240 fps
                </text>
                {/* Leader line to Camera Head at (-14.5, 0, 84) */}
                <path
                  d={`M 200 13 L 215 13 L ${project(-14.5, 0, 84)[0] + 235} ${project(-14.5, 0, 84)[1] + 135}`}
                  className="plant-callout-line"
                />
                <circle cx={project(-14.5, 0, 84)[0] + 235} cy={project(-14.5, 0, 84)[1] + 135} r="2" className="plant-callout-anchor" />
              </g>

              {/* Badge 2: AI Defect Segmentation (Top-Right) */}
              <g transform="translate(60, -135)" className={`plant-callout orbit-callout ${isPart2Scanned ? 'is-active is-alert' : 'is-active'}`}>
                <rect
                  x="0"
                  y="0"
                  width="225"
                  height="26"
                  rx="13"
                  className="plant-callout-bg"
                />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  {isPart2Scanned ? 'Surface Scratch Detected' : 'AI Defect Segmentation'}
                </text>
                <text x="213" y="16.5" textAnchor="end" className="plant-callout-meta">
                  {isPart2Scanned ? '0.18mm' : 'Active'}
                </text>
                {/* Leader line to scan line at (-15, 0, 26) */}
                <path
                  d={`M 0 13 L -15 13 L ${project(-15, 0, 26)[0] - 60} ${project(-15, 0, 26)[1] + 135}`}
                  className="plant-callout-line"
                />
                <circle cx={project(-15, 0, 26)[0] - 60} cy={project(-15, 0, 26)[1] + 135} r="2" className="plant-callout-anchor" />
              </g>

              {/* Badge 3: Line-Side REST API (Mid-Right / Outfeed) */}
              <g transform="translate(80, -20)" className="plant-callout orbit-callout">
                <rect
                  x="0"
                  y="0"
                  width="190"
                  height="26"
                  rx="13"
                  className="plant-callout-bg"
                />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  Line-Side REST API
                </text>
                <text x="178" y="16.5" textAnchor="end" className="plant-callout-meta">
                  12.4 ms
                </text>
                {/* Leader line to nominal outfeed track at (135, 0, 21) */}
                <path
                  d={`M 0 13 L -18 13 L ${project(135, 0, 21)[0] - 80} ${project(135, 0, 21)[1] + 20}`}
                  className="plant-callout-line"
                />
                <circle cx={project(135, 0, 21)[0] - 80} cy={project(135, 0, 21)[1] + 20} r="2" className="plant-callout-anchor" />
              </g>

              {/* Badge 4: Defect Isolation Chute (Bottom-Left) */}
              <g transform="translate(-235, 50)" className="plant-callout orbit-callout">
                <rect
                  x="0"
                  y="0"
                  width="200"
                  height="26"
                  rx="13"
                  className="plant-callout-bg"
                />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  Defect Isolation Chute
                </text>
                <text x="188" y="16.5" textAnchor="end" className="plant-callout-meta">
                  0-Stop
                </text>
                {/* Leader line to reject collection tray at (68, 64, 12) */}
                <path
                  d={`M 200 13 L 215 13 L ${project(68, 64, 12)[0] + 235} ${project(68, 64, 12)[1] - 50}`}
                  className="plant-callout-line"
                />
                <circle cx={project(68, 64, 12)[0] + 235} cy={project(68, 64, 12)[1] - 50} r="2" className="plant-callout-anchor" />
              </g>
            </>
          )}
        </g>
      </svg>

      {/* Interactive Caption Bar matching FuMind Connected Factory */}
      {showCaption && (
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
      )}
    </div>
  );
}
