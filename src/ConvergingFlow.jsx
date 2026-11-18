import React from 'react';
import './converging-flow.css';

// Deterministic curves: scattered factory signals resolving into a single stream.
const strands = Array.from({ length: 48 }, (_, i) => {
  const n = i / 47;
  const start = -240 + n * 1000;
  const wave = Math.sin(i * 2.399) * 165;
  const middle = 260 + Math.sin(i * 1.73) * 105;
  const end = 260 + (n - .5) * 54;
  return {
    d: `M -80 ${start} C 150 ${start + wave}, 190 ${middle + wave}, 380 ${middle} S 655 ${260 + (260 - middle) * .45}, 820 ${end + Math.sin(i * .81) * 32} S 1110 ${end}, 1500 ${end}`,
    width: i % 8 === 0 ? 1.4 : .65,
    opacity: .12 + (i % 7) * .075,
  };
});
export default function ConvergingFlow() {
  return <div className="converging-flow" aria-hidden="true">
    <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="cta-thread" x1="0" x2="1"><stop stopColor="#295e6b"/><stop offset=".43" stopColor="#398fa1"/><stop offset=".68" stopColor="#82fff0"/><stop offset="1" stopColor="#287b8e"/></linearGradient>
        <radialGradient id="cta-radiance"><stop stopColor="#45f4df" stopOpacity=".3"/><stop offset=".35" stopColor="#25b5b9" stopOpacity=".12"/><stop offset="1" stopColor="#10222c" stopOpacity="0"/></radialGradient>
        <filter id="cta-soft-glow" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>
      </defs>
      <ellipse className="flow-radiance" cx="1020" cy="260" rx="390" ry="155" fill="url(#cta-radiance)"/>
      <g className="strand-field" fill="none" stroke="url(#cta-thread)">
        {strands.map((s,i)=><path key={i} d={s.d} strokeWidth={s.width} opacity={s.opacity}/>)}
      </g>
      <g className="strand-field" fill="none" stroke="#6ffff0" filter="url(#cta-soft-glow)" opacity=".28">{strands.filter((_,i)=>i%12===0).map((s,i)=><path key={i} d={s.d} strokeWidth="3"/>)}</g>
      <g fill="none" stroke="#b8fff7" strokeWidth="1.1" className="flow-tracers strand-field">{strands.filter((_,i)=>[9,24,39].includes(i)).map((s,i)=><path key={i} d={s.d} pathLength="1000" style={{animationDelay:`${-i*5}s`,animationDuration:`18s`}}/>)}</g>
    </svg>
  </div>;
}
