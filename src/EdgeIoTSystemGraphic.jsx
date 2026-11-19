import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { project, point, Box } from './IsometricBox';
import './factory.css';
import './orbit-conveyor.css';

/**
 * EdgeIoTSystemGraphic
 *
 * Fully unpanelled, precision mechanical condition-monitoring installation for FuMind Edge.
 * Faithfully depicts:
 * - Real AC induction motor with ribbed cylindrical stator, cooling fins, fan cowl, and terminal box
 * - Rotating shaft with flexible jaw coupling and 1,480 RPM rotational indicator
 * - Monitored pillow-block bearing (the critical asset under test)
 * - Sensing Node 01 (EDGE-01 · Raspberry Pi Zero W) mounted on bearing bracket
 * - ADXL345 3-axis accelerometer contact probe with harmonic vibration ripples (1.77 m/s²)
 * - DS18B20 stainless steel contact thermowell probe (31.40 °C)
 * - Pi Camera Module v2 on overhead articulated arm (1080p @ 30 FPS, RTSP ready)
 * - Raspberry Pi 4B Gateway unit with animated MQTT telemetry packets
 * - NO surrounding card panel or container borders
 * - Perfectly aligned callout badges with generous width (no text overlap)
 */
export default function EdgeIoTSystemGraphic({
  motionEnabled = true,
  showFloor = true,
  showTopline = true,
  showFootnote = false,
  showCaption = false,
  showBadges = true,
}) {
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredPart, setHoveredPart] = useState(null);

  const moving = motionEnabled && !paused && !reduced;
  const animRef = useRef(null);
  const lastTimeRef = useRef(null);

  // 60FPS Continuous Time Loop
  useEffect(() => {
    if (!moving) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      lastTimeRef.current = null;
      return;
    }

    const animate = (time) => {
      if (lastTimeRef.current != null) {
        const delta = time - lastTimeRef.current;
        setTick((prev) => prev + delta * 0.001);
      }
      lastTimeRef.current = time;
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [moving]);

  // Dynamic animation phases
  const packetPhase1 = (tick * 0.65) % 1;
  const packetPhase2 = (tick * 0.65 + 0.5) % 1;
  const ripplePhase = (tick * 1.6) % 1;
  const rippleR1 = 4 + ripplePhase * 20;
  const rippleOp1 = Math.max(0, 1 - ripplePhase);
  const rippleR2 = 4 + (((ripplePhase + 0.5) % 1) * 20);
  const rippleOp2 = Math.max(0, 1 - ((ripplePhase + 0.5) % 1));
  const rotAngle = (tick * 120) % 360;

  // Telemetry packet path from Sensing Node to Gateway
  const nodePt = [24, 12, 68];
  const midPt = [65, 18, 55];
  const gatePt = [110, -32, 28];

  const getPacketPos = (phase) => {
    if (phase < 0.5) {
      const u = phase / 0.5;
      const x = nodePt[0] + (midPt[0] - nodePt[0]) * u;
      const y = nodePt[1] + (midPt[1] - nodePt[1]) * u;
      const z = nodePt[2] + (midPt[2] - nodePt[2]) * u;
      return project(x, y, z);
    } else {
      const u = (phase - 0.5) / 0.5;
      const x = midPt[0] + (gatePt[0] - midPt[0]) * u;
      const y = midPt[1] + (gatePt[1] - midPt[1]) * u;
      const z = midPt[2] + (gatePt[2] - midPt[2]) * u;
      return project(x, y, z);
    }
  };

  const pkt1 = getPacketPos(packetPhase1);
  const pkt2 = getPacketPos(packetPhase2);

  // Helper: generates an SVG path for an isometric circle in the Y-Z plane at X
  const makeIsoCirclePath = (x, y0, z0, r, segments = 16) => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const th = (i / segments) * 2 * Math.PI;
      const y = y0 + r * Math.cos(th);
      const z = z0 + r * Math.sin(th);
      pts.push(project(x, y, z));
    }
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ' Z';
  };

  // Cylinder facet generator along X axis
  const renderCylinderFacets = (x1, x2, y0, z0, r, n = 12, finR = null) => {
    const facets = [];
    for (let i = 0; i < n; i++) {
      const th1 = (i / n) * 2 * Math.PI;
      const th2 = ((i + 1) / n) * 2 * Math.PI;

      // Current radius (allow fins on specific segments)
      const curR = (finR && (i % 2 === 0)) ? finR : r;

      const y1A = y0 + curR * Math.cos(th1);
      const z1A = z0 + curR * Math.sin(th1);
      const y1B = y0 + curR * Math.cos(th2);
      const z1B = z0 + curR * Math.sin(th2);

      const p1 = project(x1, y1A, z1A);
      const p2 = project(x2, y1A, z1A);
      const p3 = project(x2, y1B, z1B);
      const p4 = project(x1, y1B, z1B);

      // Facet lighting based on angle (top facets are brighter)
      const sinMid = Math.sin((th1 + th2) / 2);
      const cosMid = Math.cos((th1 + th2) / 2);

      let fill = 'var(--iso-cyl-rear, #16435e)';
      let cls = 'iso-cyl-rear';
      if (sinMid > 0.4) {
        fill = 'var(--iso-cyl-top, #2c7399)'; // top
        cls = 'iso-cyl-top';
      } else if (sinMid > -0.2 && cosMid > 0) {
        fill = 'var(--iso-cyl-front, #1d5475)'; // upper front
        cls = 'iso-cyl-front';
      } else if (sinMid > -0.2 && cosMid <= 0) {
        fill = 'var(--iso-cyl-rear, #16435e)'; // upper rear
        cls = 'iso-cyl-rear';
      } else {
        fill = 'var(--iso-cyl-under, #0d2838)'; // underside
        cls = 'iso-cyl-under';
      }

      facets.push(
        <polygon
          key={`cyl-${i}`}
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

  return (
    <div className={`factory-scene orbit-hero-scene ${moving ? 'is-running' : 'is-paused'}`}>
      {/* Topline header bar matching FuMind Connected Factory */}
      {showTopline && (
        <div className="plant-topline">
          <span>
            <i /> FUMIND EDGE // SENSING NODE &amp; GATEWAY INFRASTRUCTURE
          </span>
          <span>ADXL345: 1.77 M/S² · DS18B20: 31.40 °C · 1.4S CADENCE</span>
        </div>
      )}

      {/* Main Isometric Blueprint SVG Viewport (Unpanelled, generous scale) */}
      <svg
        viewBox={showFloor ? '22 55 680 435' : '155 145 375 210'}
        className="plant-svg orbit-hero-svg"
        aria-label="Interactive animated condition-monitoring installation with Raspberry Pi sensing nodes and edge gateway"
      >
        <defs>
          {/* Ambient radial glow under the machine */}
          <radialGradient id="edge-ambient" cx="50%" cy="50%" r="50%">
            <stop stopColor="#58dcfa" stopOpacity="0.32" />
            <stop offset="46%" stopColor="#1d7ba3" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#081520" stopOpacity="0" />
          </radialGradient>

          {/* Isometric floor slab gradient */}
          <linearGradient id="edge-floor" x1="0" y1="0" x2="0.7" y2="1">
            <stop stopColor="#14415e" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#091c2b" stopOpacity="0.45" />
          </linearGradient>

          {/* Camera optical cone gradient */}
          <linearGradient id="edge-cam-cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#58dcfa" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#58dcfa" stopOpacity="0.01" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="edge-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>

        {/* Ambient background glow */}
        <ellipse
          cx={showFloor ? 340 : 345}
          cy={showFloor ? 285 : 255}
          rx={showFloor ? 330 : 190}
          ry={showFloor ? 175 : 105}
          fill="url(#edge-ambient)"
          className="plant-ambient-glow"
        />

        {/* Centered Isometric Stage */}
        <g transform="translate(340 275)">
          {showFloor && (
            <>
              {/* Floor Plinth Bevel Rim */}
              <path
                d="M 0 185 L 300 6 L 300 12 L 0 191 L -300 12 L -300 6 Z"
                className="plant-floor-rim"
              />

              {/* Floor Plinth Slab */}
              <path
                d="M 0 -185 L 300 -6 Q 312 0 300 6 L 0 185 L -300 6 Q -312 0 -300 -6 Z"
                fill="url(#edge-floor)"
                stroke="#359bc4"
                strokeOpacity="0.68"
                strokeWidth="0.95"
                className="plant-floor-slab"
              />

              {/* Blueprint Grid Lines */}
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
          {/* PRECISION MACHINE BEDPLATE / RAILS                       */}
          {/* ======================================================== */}

          {/* Concrete / Steel Vibration Isolator Pad */}
          <Box x={-110} y={-30} z={0} w={195} d={60} h={6} tone="plinth" />

          {/* Dual Precision T-Slot Rails */}
          <Box x={-105} y={-26} z={6} w={185} d={12} h={4} tone="steel" />
          <Box x={-105} y={14} z={6} w={185} d={12} h={4} tone="steel" />

          {/* ======================================================== */}
          {/* AC INDUCTION MOTOR (Authentic Ribbed Cylindrical Machine) */}
          {/* ======================================================== */}

          {/* Motor Cast Mounting Feet */}
          <Box x={-86} y={-25} z={10} w={18} d={10} h={6} tone="dark" />
          <Box x={-86} y={15} z={10} w={18} d={10} h={6} tone="dark" />
          <Box x={-40} y={-25} z={10} w={18} d={10} h={6} tone="dark" />
          <Box x={-40} y={15} z={10} w={18} d={10} h={6} tone="dark" />

          {/* Rear Fan Cowl (Perforated Sheet Cover) */}
          {renderCylinderFacets(-94, -84, 0, 35, 17, 12)}
          <path
            d={makeIsoCirclePath(-94, 0, 35, 17, 16)}
            fill="var(--iso-cap-cowl, #091d2a)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.8"
            className="iso-cap-cowl"
          />
          {/* Rear fan intake grille slots */}
          {[-8, -4, 0, 4, 8].map((off) => (
            <line
              key={off}
              x1={project(-94, off, 30)[0]}
              y1={project(-94, off, 30)[1]}
              x2={project(-94, off, 40)[0]}
              y2={project(-94, off, 40)[1]}
              stroke="var(--iso-cyl-stroke, #52c8f2)"
              strokeWidth="0.8"
              opacity="0.6"
            />
          ))}

          {/* Stator Body (Ribbed Cylindrical Stator Core) */}
          {renderCylinderFacets(-84, -28, 0, 35, 19, 14)}

          {/* Longitudinal Cooling Fins (External Heat Dissipation Ribs) */}
          {[-78, -68, -58, -48, -38].map((fx) => (
            <path
              key={fx}
              d={makeIsoCirclePath(fx, 0, 35, 20.8, 16)}
              fill="none"
              stroke="var(--iso-fin-stroke, #52c8f2)"
              strokeWidth="1.1"
              strokeOpacity="var(--iso-fin-op, 0.75)"
              className="iso-fin-ring"
            />
          ))}

          {/* Top Terminal Junction Box (Compact Conduit Box) */}
          <Box x={-64} y={-7} z={54} w={18} d={14} h={8} tone="cyan" />
          {/* Cable Gland Fitting */}
          <ellipse
            cx={project(-55, -7, 58)[0]}
            cy={project(-55, -7, 58)[1]}
            rx="2.5"
            ry="4"
            fill="#d4af37"
            stroke="#f5d77f"
            strokeWidth="0.6"
          />

          {/* Front Bearing End-Bell (Cast Iron Face Shield) */}
          {renderCylinderFacets(-28, -22, 0, 35, 18.5, 12)}
          <path
            d={makeIsoCirclePath(-22, 0, 35, 18.5, 16)}
            fill="var(--iso-cap-bell, #12384f)"
            stroke="var(--iso-cyl-stroke, #7cd7f5)"
            strokeWidth="0.9"
            className="iso-cap-bell"
          />

          {/* End-Bell Bolt Circle */}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const pt = project(-22, 13 * Math.cos(rad), 35 + 13 * Math.sin(rad));
            return <circle key={deg} cx={pt[0]} cy={pt[1]} r="1" fill="var(--iso-cyl-stroke, #7cd7f5)" opacity="0.9" />;
          })}

          {/* ======================================================== */}
          {/* DRIVE SHAFT & FLEXIBLE JAW COUPLING                      */}
          {/* ======================================================== */}

          {/* Drive Shaft (Motor side) */}
          {renderCylinderFacets(-22, -10, 0, 35, 4.5, 8)}

          {/* Flexible Coupling Hub - Motor Half */}
          {renderCylinderFacets(-10, -3, 0, 35, 9.5, 12)}
          <path
            d={makeIsoCirclePath(-3, 0, 35, 9.5, 16)}
            fill="var(--iso-cap-coupling, #2c7399)"
            stroke="var(--iso-cyl-stroke, #7cd7f5)"
            strokeWidth="0.8"
            className="iso-cap-coupling"
          />

          {/* Elastomeric Spider Insert (Polyurethane Vibration Damper) */}
          {renderCylinderFacets(-3, 0, 0, 35, 9, 12)}
          <path
            d={makeIsoCirclePath(0, 0, 35, 9, 16)}
            fill="var(--iso-cap-spider, #092230)"
            stroke="var(--iso-spider-stroke, #10b981)"
            strokeWidth="1.2"
            className="iso-cap-spider"
          />

          {/* Flexible Coupling Hub - Driven Half */}
          {renderCylinderFacets(0, 7, 0, 35, 9.5, 12)}
          <path
            d={makeIsoCirclePath(7, 0, 35, 9.5, 16)}
            fill="var(--iso-cap-coupling, #2c7399)"
            stroke="var(--iso-cyl-stroke, #7cd7f5)"
            strokeWidth="0.8"
            className="iso-cap-coupling"
          />

          {/* Intermediate Shaft leading to Bearing */}
          {renderCylinderFacets(7, 18, 0, 35, 4.5, 8)}

          {/* Rotational Indicator (1,480 RPM) */}
          <g opacity={moving ? 0.95 : 0.45}>
            <path
              d={`M ${project(3, 14, 35)[0]} ${project(3, 14, 35)[1]} A 15 15 0 0 1 ${project(3, -13, 39)[0]} ${project(3, -13, 39)[1]}`}
              stroke="#58dcfa"
              strokeWidth="1"
              strokeDasharray="3 2"
              fill="none"
            />
            <polygon
              points={`${project(3, -13, 39)[0]},${project(3, -13, 39)[1]} ${project(3, -10, 42)[0]},${project(3, -10, 42)[1]} ${project(3, -9, 36)[0]},${project(3, -9, 36)[1]}`}
              fill="#58dcfa"
            />
          </g>

          {/* ======================================================== */}
          {/* CRITICAL ASSET: MONITORED PILLOW BLOCK BEARING           */}
          {/* ======================================================== */}

          {/* Bearing Cast Foot Base */}
          <Box x={18} y={-22} z={10} w={26} d={44} h={7} tone="plinth" />

          {/* Hold-down mounting bolts */}
          <circle cx={project(22, -14, 17)[0]} cy={project(22, -14, 17)[1]} r="1.8" fill="#52c8f2" />
          <circle cx={project(40, -14, 17)[0]} cy={project(40, -14, 17)[1]} r="1.8" fill="#52c8f2" />
          <circle cx={project(22, 14, 17)[0]} cy={project(22, 14, 17)[1]} r="1.8" fill="#52c8f2" />
          <circle cx={project(40, 14, 17)[0]} cy={project(40, 14, 17)[1]} r="1.8" fill="#52c8f2" />

          {/* Pillow Block Arch Housing (Curved Bearing Saddle) */}
          {renderCylinderFacets(22, 40, 0, 35, 16, 12)}
          <path
            d={makeIsoCirclePath(40, 0, 35, 16, 16)}
            fill="var(--iso-cap-bell, #12384f)"
            stroke="var(--iso-cyl-stroke, #7cd7f5)"
            strokeWidth="0.9"
            className="iso-cap-bell"
          />

          {/* Bearing Split Cap Seam */}
          <path
            d={`M ${project(22, -16, 35)[0]} ${project(22, -16, 35)[1]} L ${project(40, -16, 35)[0]} ${project(40, -16, 35)[1]}`}
            stroke="var(--iso-seam-stroke, #0a2130)"
            strokeWidth="1.2"
          />
          <path
            d={`M ${project(22, 16, 35)[0]} ${project(22, 16, 35)[1]} L ${project(40, 16, 35)[0]} ${project(40, 16, 35)[1]}`}
            stroke="var(--iso-seam-stroke, #0a2130)"
            strokeWidth="1.2"
          />

          {/* Bearing Cap Retaining Bolts */}
          <circle cx={project(26, -11, 48)[0]} cy={project(26, -11, 48)[1]} r="1.5" fill="var(--iso-cyl-stroke, #7cd7f5)" />
          <circle cx={project(36, -11, 48)[0]} cy={project(36, -11, 48)[1]} r="1.5" fill="var(--iso-cyl-stroke, #7cd7f5)" />

          {/* Brass Lubrication Fitting (Grease Zerk) */}
          <line
            x1={project(31, -4, 51)[0]}
            y1={project(31, -4, 51)[1]}
            x2={project(31, -4, 55)[0]}
            y2={project(31, -4, 55)[1]}
            stroke="#d4af37"
            strokeWidth="2.2"
          />
          <circle cx={project(31, -4, 56)[0]} cy={project(31, -4, 56)[1]} r="1.5" fill="#f5d77f" />

          {/* Bearing Bore Inner Raceway */}
          <path
            d={makeIsoCirclePath(40, 0, 35, 10, 16)}
            fill="var(--iso-cap-bore, #081824)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.75"
            className="iso-cap-bore"
          />

          {/* Output Shaft exiting bearing */}
          {renderCylinderFacets(40, 72, 0, 35, 4.5, 8)}

          {/* Load Disc / Dynamometer Rotor at Shaft End */}
          {renderCylinderFacets(68, 74, 0, 35, 14, 12)}
          <path
            d={makeIsoCirclePath(74, 0, 35, 14, 16)}
            fill="var(--iso-cap-rotor, #12384f)"
            stroke="var(--iso-cyl-stroke, #52c8f2)"
            strokeWidth="0.8"
            className="iso-cap-rotor"
          />
          <circle cx={project(74, 0, 35)[0]} cy={project(74, 0, 35)[1]} r="3" fill="var(--iso-cap-center, #091c28)" className="iso-cap-center" />

          {/* ======================================================== */}
          {/* HARDWARE SENSING SUITE (Document Verified)               */}
          {/* ======================================================== */}

          {/* Sensor 1: ADXL345 Accelerometer Stud on Bearing Crown */}
          {/* Contact stud directly tapped into housing at (31, 0, 51) */}
          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('accelerometer')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            <Box x={27} y={-4} z={51} w={8} d={8} h={4} tone="cyan" />
            <circle cx={project(31, 0, 55)[0]} cy={project(31, 0, 55)[1]} r="2" fill="#58dcfa" />

            {/* Animated Harmonic Vibration Ripples from ADXL345 (1.77 m/s²) */}
            {moving && (
              <>
                <ellipse
                  cx={project(31, 0, 55)[0]}
                  cy={project(31, 0, 55)[1]}
                  rx={rippleR1 * 0.86}
                  ry={rippleR1 * 0.45}
                  fill="none"
                  stroke="#58dcfa"
                  strokeWidth="1.2"
                  opacity={rippleOp1}
                />
                <ellipse
                  cx={project(31, 0, 55)[0]}
                  cy={project(31, 0, 55)[1]}
                  rx={rippleR2 * 0.86}
                  ry={rippleR2 * 0.45}
                  fill="none"
                  stroke="#8ce6ff"
                  strokeWidth="0.85"
                  opacity={rippleOp2}
                />
              </>
            )}
          </g>

          {/* Sensor 2: DS18B20 Contact Temperature Sensor in Thermowell */}
          {/* Stainless steel probe entering bearing side tap at (31, -16, 35) */}
          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('temp')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            <circle
              cx={project(31, -16, 35)[0]}
              cy={project(31, -16, 35)[1]}
              r="3.5"
              fill="var(--iso-cap-bell, #12384f)"
              stroke="var(--iso-cyl-stroke, #8ecde6)"
              strokeWidth="1.2"
              className="iso-cap-bell"
            />
            <circle
              cx={project(31, -16, 35)[0]}
              cy={project(31, -16, 35)[1]}
              r="1.8"
              fill="#dceef7"
            />
            {/* Sensor Cable from DS18B20 to Node */}
            <path
              d={`M ${project(31, -16, 35)[0]} ${project(31, -16, 35)[1]} Q ${project(20, -10, 48)[0]} ${project(20, -10, 48)[1]} ${project(24, 12, 63)[0]} ${project(24, 12, 63)[1]}`}
              stroke="#8ecde6"
              strokeWidth="1"
              strokeDasharray="2 1"
              fill="none"
              opacity="0.8"
            />
          </g>

          {/* Sensing Node 01 (EDGE-01 · Raspberry Pi Zero W) */}
          {/* Custom isolated vibration bracket mounted above bearing at (20, 8, 62) */}
          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('node')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            <Box x={20} y={6} z={62} w={18} d={16} h={8} tone="cyan" />
            {/* Pulsing Green Heartbeat LED */}
            <circle
              cx={project(29, 14, 70)[0]}
              cy={project(29, 14, 70)[1]}
              r="2.8"
              fill="#10b981"
              filter="url(#edge-glow)"
            />
            <circle
              cx={project(29, 14, 70)[0]}
              cy={project(29, 14, 70)[1]}
              r="1.5"
              fill="#ffffff"
            />
          </g>

          {/* Sensor 3: Pi Camera Module v2 Overhead Mount & Optical Cone */}
          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('camera')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            {/* Structural Articulated Stanchion */}
            <path
              d={`M ${project(-15, -30, 8)[0]} ${project(-15, -30, 8)[1]} L ${project(-10, -30, 75)[0]} ${project(-10, -30, 75)[1]} L ${project(5, -24, 96)[0]} ${project(5, -24, 96)[1]}`}
              stroke="var(--iso-stanchion, #2b7ea3)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              className="iso-stanchion"
            />
            {/* Camera Enclosure Box */}
            <Box x={2} y={-26} z={94} w={8} d={8} h={7} tone="cyan" />
            {/* Optical Lens */}
            <circle
              cx={project(6, -22, 94)[0]}
              cy={project(6, -22, 94)[1]}
              r="2.4"
              fill="var(--iso-lens-outer, #091d2a)"
              stroke="var(--iso-cyl-stroke, #58dcfa)"
              strokeWidth="0.8"
              className="iso-lens-outer"
            />

            {/* Semi-translucent Optical Vision Cone aiming at the bearing */}
            <polygon
              points={`
                ${project(6, -22, 94).join(',')}
                ${project(20, -18, 35).join(',')}
                ${project(42, 6, 35).join(',')}
                ${project(18, 12, 35).join(',')}
              `}
              fill="url(#edge-cam-cone)"
              stroke="#58dcfa"
              strokeWidth="0.5"
              strokeDasharray="3 3"
              strokeOpacity="0.45"
            />
          </g>

          {/* ======================================================== */}
          {/* RASPBERRY PI 4B EDGE GATEWAY & MQTT BROKER               */}
          {/* ======================================================== */}

          <g
            className="interactive-cad-part"
            onMouseEnter={() => !showBadges && setHoveredPart('gateway')}
            onMouseLeave={() => !showBadges && setHoveredPart(null)}
          >
            {/* Industrial DIN-Rail Pedestal */}
            <Box x={98} y={-42} z={0} w={24} d={20} h={12} tone="plinth" />
            {/* Gateway Appliance Enclosure */}
            <Box x={102} y={-38} z={12} w={16} d={12} h={14} tone="cyan" />
            {/* Gateway Dipole WiFi / MQTT Antenna */}
            <line
              x1={project(114, -36, 26)[0]}
              y1={project(114, -36, 26)[1]}
              x2={project(114, -36, 44)[0]}
              y2={project(114, -36, 44)[1]}
              stroke="#52c8f2"
              strokeWidth="1.6"
            />
            <circle cx={project(114, -36, 44)[0]} cy={project(114, -36, 44)[1]} r="1.8" fill="#10b981" />
          </g>

          {/* Telemetry Conduit / Virtual Bus Line */}
          <path
            d={`M ${project(nodePt[0], nodePt[1], nodePt[2])[0]} ${project(nodePt[0], nodePt[1], nodePt[2])[1]} Q ${project(midPt[0], midPt[1], midPt[2])[0]} ${project(midPt[0], midPt[1], midPt[2])[1]} ${project(gatePt[0], gatePt[1], gatePt[2])[0]} ${project(gatePt[0], gatePt[1], gatePt[2])[1]}`}
            stroke="#52c8f2"
            strokeWidth="1.1"
            strokeDasharray="3 3"
            fill="none"
            opacity="0.6"
          />

          {/* Animated Telemetry MQTT Packets Traveling Along Conduit */}
          {moving && (
            <>
              <circle
                cx={pkt1[0]}
                cy={pkt1[1]}
                r="3"
                fill="#10b981"
                filter="url(#edge-glow)"
              />
              <circle cx={pkt1[0]} cy={pkt1[1]} r="1.5" fill="#ffffff" />
              <circle
                cx={pkt2[0]}
                cy={pkt2[1]}
                r="2.5"
                fill="#8ce6ff"
                filter="url(#edge-glow)"
              />
            </>
          )}

          {/* ======================================================== */}
          {/* FLOATING CALLOUT BADGES (Generous width, NO text overlap) */}
          {/* ======================================================== */}
          {showBadges && (
            <>
              {/* Badge 1: ADXL345 Accelerometer */}
              <g transform="translate(-235, -75)" className="plant-callout orbit-callout">
                <rect x="0" y="0" width="195" height="26" rx="13" className="plant-callout-bg" />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  ADXL345 Accelerometer
                </text>
                <text x="146" y="16.5" className="plant-callout-meta">
                  1.77 m/s²
                </text>
                {/* Leader Line to Probe at (31, 0, 55) */}
                <path
                  d={`M 195 13 L 225 13 L ${project(31, 0, 55)[0] + 235} ${project(31, 0, 55)[1] + 75}`}
                  className="plant-callout-line"
                />
                <circle cx={project(31, 0, 55)[0] + 235} cy={project(31, 0, 55)[1] + 75} r="2" className="plant-callout-anchor" />
              </g>

              {/* Badge 2: Pi Camera Module v2 */}
              <g transform="translate(-180, -165)" className="plant-callout orbit-callout">
                <rect x="0" y="0" width="200" height="26" rx="13" className="plant-callout-bg" />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  Pi Camera Module v2
                </text>
                <text x="138" y="16.5" className="plant-callout-meta">
                  1080p · RTSP
                </text>
                {/* Leader Line to Camera at (6, -22, 94) */}
                <path
                  d={`M 200 13 L 225 13 L ${project(6, -22, 94)[0] + 180} ${project(6, -22, 94)[1] + 165}`}
                  className="plant-callout-line"
                />
                <circle cx={project(6, -22, 94)[0] + 180} cy={project(6, -22, 94)[1] + 165} r="2" className="plant-callout-anchor" />
              </g>

              {/* Badge 3: DS18B20 Sensor */}
              <g transform="translate(-230, 20)" className="plant-callout orbit-callout">
                <rect x="0" y="0" width="180" height="26" rx="13" className="plant-callout-bg" />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  DS18B20 Sensor
                </text>
                <text x="124" y="16.5" className="plant-callout-meta">
                  31.40 °C
                </text>
                {/* Leader Line to Thermowell at (31, -16, 35) */}
                <path
                  d={`M 180 13 L 210 13 L ${project(31, -16, 35)[0] + 230} ${project(31, -16, 35)[1] - 20}`}
                  className="plant-callout-line"
                />
                <circle cx={project(31, -16, 35)[0] + 230} cy={project(31, -16, 35)[1] - 20} r="2" className="plant-callout-anchor" />
              </g>

              {/* Badge 4: Sensing Node 01 (EDGE-01) */}
              <g transform="translate(65, -145)" className="plant-callout orbit-callout is-active">
                <rect x="0" y="0" width="185" height="26" rx="13" className="plant-callout-bg" />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  Sensing Node 01 (EDGE-01)
                </text>
                {/* Leader Line to Node Box at (29, 14, 70) */}
                <path
                  d={`M 0 13 L -25 13 L ${project(29, 14, 70)[0] - 65} ${project(29, 14, 70)[1] + 145}`}
                  className="plant-callout-line"
                />
                <circle cx={project(29, 14, 70)[0] - 65} cy={project(29, 14, 70)[1] + 145} r="2" className="plant-callout-anchor" />
              </g>

              {/* Badge 5: Raspberry Pi 4B Gateway */}
              <g transform="translate(90, 35)" className="plant-callout orbit-callout">
                <rect x="0" y="0" width="195" height="26" rx="13" className="plant-callout-bg" />
                <circle cx="13" cy="13" r="2.8" className="plant-callout-dot" />
                <text x="22" y="16.5" className="plant-callout-text">
                  Raspberry Pi 4B Gateway
                </text>
                <text x="156" y="16.5" className="plant-callout-meta">
                  MQTT
                </text>
                {/* Leader Line to Gateway at (110, -32, 28) */}
                <path
                  d={`M 0 13 L -20 13 L ${project(110, -32, 28)[0] - 90} ${project(110, -32, 28)[1] - 35}`}
                  className="plant-callout-line"
                />
                <circle cx={project(110, -32, 28)[0] - 90} cy={project(110, -32, 28)[1] - 35} r="2" className="plant-callout-anchor" />
              </g>
            </>
          )}
        </g>
      </svg>

      {/* Interactive Caption Bar matching FuMind Connected Factory & Orbit */}
      {showCaption && (
        <div className="plant-caption">
          <div>
            <span className="plant-status" />
            <strong>Condition Monitoring: IoT Predictive Maintenance</strong>
            <span className="plant-caption-description">
              Continuous 3-axis vibration and thermal condition monitoring on critical assets with SARIMA predictive forecasting.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Resume telemetry simulation' : 'Pause telemetry simulation'}
            disabled={!!reduced || !motionEnabled}
          >
            {paused || reduced ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      )}

      {/* Clean Unboxed Footer Metrics */}
      {showFootnote && (
        <div className="plant-footnote">
          <span>• 1.4S CONTINUOUS TELEMETRY CADENCE</span>
          <span>• PRE-FAILURE PREDICTIVE FORECASTING</span>
          <span>• DUAL-TOKEN SECURE INFLUXDB WRITES</span>
        </div>
      )}
    </div>
  );
}
