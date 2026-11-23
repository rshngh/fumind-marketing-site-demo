import React, { useId } from 'react';
import { point } from './IsometricBox';
import './isometric-floor.css';

/** Shared Orbit / EdgeIoT product-page floor half-width (Orbit reference). */
export const PRODUCT_FLOOR_SIZE = 290;

/** Homepage Connected Factory campus pad half-width. */
export const HERO_FLOOR_SIZE = 324;

/**
 * Shared isometric stage floor for FuMind graphics.
 *
 * variant="hero"    — open campus pad (homepage Connected Factory)
 * variant="product" — Orbit / EdgeIoT product pad (same design + size)
 *
 * Pass `size` only when a scene truly needs a different footprint.
 */
export default function IsometricFloor({
  variant = 'product',
  size,
  showRim,
  idPrefix,
}) {
  const reactId = useId().replace(/:/g, '');
  const prefix = idPrefix || `iso-floor-${reactId}`;
  const isHero = variant === 'hero';

  const halfW = size ?? (isHero ? HERO_FLOOR_SIZE : PRODUCT_FLOOR_SIZE);
  const halfH = halfW * (isHero ? 0.605 : 0.617);
  const tip = Math.max(5, halfW * 0.022);
  const control = halfW + (isHero ? 12 : 12);
  const rim = showRim ?? !isHero;
  const rimDepth = isHero ? 5 : 6;

  // Hero: larger open cells. Product: denser local blueprint grid.
  const gridSpan = Math.round(halfW * (isHero ? 0.556 : 0.5));
  const gridStep = isHero ? Math.round(gridSpan / 5) : Math.round(gridSpan / 3.5);
  const gridLines = [];
  for (let n = -gridSpan; n <= gridSpan + 0.1; n += gridStep) {
    gridLines.push(Math.round(n));
  }

  const slabPath = [
    `M 0 ${(-halfH).toFixed(1)}`,
    `L ${halfW.toFixed(1)} ${(-tip).toFixed(1)}`,
    `Q ${control.toFixed(1)} 0 ${halfW.toFixed(1)} ${tip.toFixed(1)}`,
    `L 0 ${halfH.toFixed(1)}`,
    `L ${(-halfW).toFixed(1)} ${tip.toFixed(1)}`,
    `Q ${(-control).toFixed(1)} 0 ${(-halfW).toFixed(1)} ${(-tip).toFixed(1)} Z`,
  ].join(' ');

  const rimPath = [
    `M 0 ${halfH.toFixed(1)}`,
    `L ${halfW.toFixed(1)} ${tip.toFixed(1)}`,
    `L ${halfW.toFixed(1)} ${(tip + rimDepth).toFixed(1)}`,
    `L 0 ${(halfH + rimDepth).toFixed(1)}`,
    `L ${(-halfW).toFixed(1)} ${(tip + rimDepth).toFixed(1)}`,
    `L ${(-halfW).toFixed(1)} ${tip.toFixed(1)} Z`,
  ].join(' ');

  return (
    <g className={`iso-floor iso-floor--${variant}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${prefix}-fill`} x1="0" y1="0" x2="0.7" y2="1">
          {isHero ? (
            <>
              <stop stopColor="#12394f" stopOpacity="0.72" />
              <stop offset="1" stopColor="#081520" stopOpacity="0.24" />
            </>
          ) : (
            <>
              <stop stopColor="#14415e" stopOpacity="0.82" />
              <stop offset="1" stopColor="#091c2b" stopOpacity="0.45" />
            </>
          )}
        </linearGradient>
      </defs>

      {rim && <path d={rimPath} className="plant-floor-rim iso-floor-rim" />}

      <path
        d={slabPath}
        fill={`url(#${prefix}-fill)`}
        className="plant-floor-slab iso-floor-slab"
      />

      <g className="plant-grid iso-floor-grid">
        {gridLines.map((n) => (
          <g key={n}>
            <path d={`M ${point(n, -gridSpan)} L ${point(n, gridSpan)}`} />
            <path d={`M ${point(-gridSpan, n)} L ${point(gridSpan, n)}`} />
          </g>
        ))}
      </g>
    </g>
  );
}
