import React, { useState, useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import './factory.css';

import {Box,project,point} from './IsometricBox';
import FusionStack from './FusionStack';
const stations = {
  fusion:['FuMind Fusion','Factory signals become connected operational context.'],
  machining:['Machine telemetry','Equipment signals flow from the shop floor.'],
  production:['Production systems','Orders and operations connect to the wider factory.'],
  robotics:['Automation cell','Machine activity becomes part of the same picture.'],
  quality:['Quality inspection','Inspection events stay connected to production context.'],
  systems:['AI & Analytics','Connected views and insights make relationships visible.'],
  process:['Process equipment','Process signals retain their engineering context.'],
};
const tourOrder = ['fusion','machining','production','systems','process','quality','robotics'];
const callouts = [
  { id:'fusion', label:'FuMind Fusion', x:86, y:-176, w:110, lx:56, ly:-164, tx:10, ty:-86, core:true },
  { id:'machining', label:'Machines · OPC UA', x:-178, y:-182, w:122, lx:-117, ly:-182, tx:-72, ty:-148 },
  { id:'production', label:'MES & ERP', x:228, y:-156, w:88, lx:210, ly:-144, tx:182, ty:-108 },
  { id:'robotics', label:'Automation', x:-258, y:-94, w:90, lx:-213, ly:-94, tx:-176, ty:-82 },
  { id:'quality', label:'Quality inspection', x:-226, y:126, w:120, lx:-166, ly:126, tx:-142, ty:88 },
  { id:'process', label:'Process', x:116, y:174, w:76, lx:78, ly:174, tx:34, ty:132 },
  { id:'systems', label:'AI & Analytics', x:266, y:98, w:104, lx:214, ly:98, tx:166, ty:44 },
];
function Pulse({ path, duration=4, delay=0, enabled }) {return <g className="plant-pulse-group"><path d={path} fill="none" stroke="#2b7ea3" strokeWidth="1.3" opacity=".7" className="plant-trace"/>{enabled&&<><circle r="3" fill="#e6fbff" filter="url(#factory-glow)" className="plant-pulse-head"><animateMotion dur={`${duration}s`} begin={`${-delay}s`} repeatCount="indefinite" path={path}/></circle><circle r="1.7" fill="#6be4ff" className="plant-pulse-tail"><animateMotion dur={`${duration}s`} begin={`${-delay-duration/2}s`} repeatCount="indefinite" path={path}/></circle></>}</g>}
export default function FactoryScene({motionEnabled=true}){
 const reduced=useReducedMotion(),[paused,setPaused]=useState(false),[selected,setSelected]=useState('fusion'),[interacted,setInteracted]=useState(false);
 const moving=motionEnabled&&!paused&&!reduced;
 useEffect(()=>{if(!moving||interacted)return;const id=window.setInterval(()=>{setSelected(curr=>tourOrder[(tourOrder.indexOf(curr)+1)%tourOrder.length])},4200);return ()=>window.clearInterval(id)},[moving,interacted]);
 const choose=(id)=>{setInteracted(true);setSelected(id)};
 const station=(id,x,y,children)=> <g transform={`translate(${project(x,y).join(' ')})`} className={'factory-station '+(selected===id?'selected':'')} tabIndex="0" role="button" aria-label={`Explore ${stations[id][0]}`} onMouseEnter={()=>choose(id)} onFocus={()=>choose(id)} onClick={()=>choose(id)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(id)}}}><title>{stations[id][0]}</title>{children}</g>;
 const activeIndex = tourOrder.indexOf(selected) + 1;
 return <div className={'factory-scene '+(moving?'is-running':'is-paused')}>
 <div className="plant-topline"><span><i/> CONNECTED FACTORY</span><span>SELECT ANY STATION</span></div>
 <svg viewBox="0 84 680 426" className="plant-svg" aria-label="Interactive animated factory with connected machines, a conveyor, process tanks, and a central FuMind Fusion hub">
 <defs>
  <radialGradient id="plant-ambient"><stop stopColor="#58dcfa" stopOpacity=".2"/><stop offset=".52" stopColor="#1d7ba3" stopOpacity=".07"/><stop offset="1" stopColor="#081520" stopOpacity="0"/></radialGradient>
  <linearGradient id="plant-floor" x2="0.7" y2="1"><stop stopColor="#12394f" stopOpacity=".72"/><stop offset="1" stopColor="#081520" stopOpacity=".24"/></linearGradient>
  <linearGradient id="tank-metal"><stop stopColor="#16445e"/><stop offset=".42" stopColor="#8ce4fc"/><stop offset=".72" stopColor="#2b7ea3"/><stop offset="1" stopColor="#0e364d"/></linearGradient>
  <linearGradient id="hub-column" x2="0" y2="1"><stop stopColor="#58dcfa" stopOpacity="0"/><stop offset="1" stopColor="#58dcfa" stopOpacity=".24"/></linearGradient>
  <filter id="factory-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="floor-shadow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
 </defs>
 <ellipse cx="340" cy="320" rx="325" ry="230" fill="url(#plant-ambient)" className="plant-ambient-glow"/>
 <g transform="translate(340 300)">
 <path d="M 0 -196 L 324 -7 Q 336 0 324 7 L 0 196 L -324 7 Q -336 0 -324 -7 Z" fill="url(#plant-floor)" stroke="#2b7ea3" strokeOpacity=".55" strokeWidth=".85" className="plant-floor-slab"/>
 <g opacity=".2" stroke="#58b8dc" strokeWidth=".6" className="plant-grid">{Array.from({length:11},(_,i)=>{let n=-180+i*36;return <g key={i}><path d={`M ${point(n,-180)} L ${point(n,180)}`}/><path d={`M ${point(-180,n)} L ${point(180,n)}`}/></g>})}</g>
 <g>{[[-110,-98],[55,-136],[-145,35],[-45,136],[122,-20],[105,100]].map(([x,y],i)=><Pulse key={i} path={`M ${point(x,y)} L ${point(x*.5,y*.5)} L 0 0`} enabled={moving} delay={i*.7} duration={3.5+i*.3}/>)}</g>
 {/* Rear machining center */}
 {station('machining',-140,-95,<>
 <Box x={-9} y={-9} w={76} d={64} h={6} tone="plinth"/>
 <Box w={58} d={43} h={51}/><Box x={6} y={-1} z={10} w={36} d={3} h={33} tone="dark"/>
 <Box x={8} y={5} z={51} w={22} d={25} h={7} tone="light"/>
 <path className="plant-window" d={`M ${point(14,44,39)} L ${point(44,44,39)} L ${point(44,44,12)} L ${point(14,44,12)} Z`} fill="#081b2a" stroke="#52aed0"/>
 <g className="mill-head"><path className="plant-spindle" d={`M ${point(29,45,35)} L ${point(29,45,21)}`} stroke="#8ce4fc" strokeWidth="5"/><circle className="plant-spindle-tip" cx={project(29,45,18)[0]} cy={project(29,45,18)[1]} r="2" fill="#e6fbff"/></g>
 <Box x={47} y={44} z={22} w={9} d={3} h={14} tone="cyan"/>
 <circle cx="24" cy="-42" r="2.5" fill="#8ce6ff" className="machine-light"/>
 </>)}
 {/* Factory building and service chimney */}
 {station('production',35,-148,<>
 <Box x={-8} y={-8} w={91} d={72} h={6} tone="plinth"/>
 <Box x={0} y={0} w={70} d={49} h={54}/>
 <Box x={6} y={5} z={54} w={20} d={19} h={8} tone="light"/><Box x={37} y={5} z={54} w={20} d={19} h={8} tone="light"/>
 {[10,29,48].map(x=><g key={x}><path className="plant-window" d={`M ${point(x,49,39)} L ${point(x+12,49,39)} L ${point(x+12,49,26)} L ${point(x,49,26)} Z`} fill="#0e364d" stroke="#7cd7f5" strokeWidth=".65"/><path className="plant-window-mullion" d={`M ${point(x+6,49,39)} L ${point(x+6,49,26)}`} stroke="#52aed0" strokeWidth=".6"/></g>)}
 <Box x={7} y={49} w={26} d={2} h={21} tone="dark"/>
 <Box x={65} y={4} z={54} w={9} d={9} h={47} tone="light"/>
 <Box x={65} y={4} z={87} w={9} d={9} h={5} tone="cyan"/>
 <path d={`M ${point(36,50,12)} L ${point(61,50,12)}`} stroke="#6be4ff" strokeWidth="2" className="machine-light"/>
 </>)}
 {/* Robotic work cell */}
 {station('robotics',-145,35,<>
 <Box x={-20} y={-20} w={73} d={70} h={6} tone="plinth"/>
 <Box x={0} y={0} w={26} d={26} h={12} tone="dark"/>
 <ellipse cx="0" cy="3" rx="14" ry="7" fill="#276c8e" stroke="#8ce4fc"/>
 <g className="robot-arm"><path className="plant-robot-outer" d="M 0 0 L -9 -31 L 16 -53 L 34 -34" fill="none" stroke="#16445e" strokeWidth="13" strokeLinejoin="round"/><path className="plant-robot-inner" d="M 0 0 L -9 -31 L 16 -53 L 34 -34" fill="none" stroke="#8ce4fc" strokeWidth="8" strokeLinejoin="round"/>{[[0,0],[-9,-31],[16,-53]].map(([x,y])=><circle className="plant-robot-joint" key={x} cx={x} cy={y} r="5.5" fill="#0e364d" stroke="#c4f6ff" strokeWidth="1.5"/>)}<path className="plant-robot-claw" d="M 34 -34 l -1 12 m 1 -12 l 10 2" stroke="#b4f2ff" strokeWidth="3"/></g>
 <Box x={29} y={13} w={17} d={20} h={15} tone="cyan"/>
 </>)}
 {/* Central intelligence hub */}
 {station('fusion',0,0,<FusionStack/>)}
 {/* Floating operations screens */}
 {station('systems',122,-45,<>
 <Box x={-5} y={-5} w={57} d={51} h={5} tone="plinth"/>
 <path className="plant-stand" d="M 0 10 L 0 -44 M -12 17 L 12 4" stroke="#2b7ea3" strokeWidth="4"/>
 <g transform="matrix(.86 .5 0 1 -22 -104)"><rect className="plant-screen-bezel" width="74" height="52" rx="4" fill="#0e364d" stroke="#7cd7f5" strokeWidth="1.2"/><rect className="plant-screen-glass" x="5" y="5" width="64" height="42" rx="2" fill="#081b2a"/><path d="M 10 34 L 20 29 L 29 32 L 40 18 L 50 24 L 62 12" stroke="#8ce6ff" fill="none" strokeWidth="1.8" className="screen-line"/><path className="plant-screen-grid" d="M 10 40 H 63" stroke="#276c8e"/>{[12,24,36,48,60].map((x,i)=><rect className="plant-screen-bar" key={x} x={x} y={34-i*3} width="4" height={8+i*3} fill="#52aed0" opacity=".62"/>)}</g>
 <g transform="matrix(.86 .5 0 1 10 -35)"><rect className="plant-screen-bezel" width="54" height="36" rx="3" fill="#0e364d" stroke="#52aed0"/><circle className="plant-gauge-track" cx="14" cy="18" r="8" fill="none" stroke="#16445e" strokeWidth="3"/><circle cx="14" cy="18" r="8" fill="none" stroke="#8ce6ff" strokeWidth="3" strokeDasharray="34 17" className="gauge-ring"/><path className="plant-screen-grid" d="M 29 12 H 45 M 29 18 H 41 M 29 24 H 46" stroke="#7cd7f5" strokeWidth="2"/></g>
 </>)}
 {/* Conveyor and inspection arch */}
 {station('quality',-35,128,<>
 <Box x={-62} y={-15} w={133} d={42} h={5} tone="plinth"/>
 {[-50,45].map(x=><g key={x}><Box x={x} y={-3} w={5} d={4} h={22} tone="dark"/><Box x={x} y={17} w={5} d={4} h={22} tone="dark"/></g>)}
 <Box x={-60} y={-7} z={21} w={128} d={31} h={5} tone="steel"/>
 {Array.from({length:17},(_,i)=><path key={i} d={`M ${point(-55+i*7,-5,27)} L ${point(-55+i*7,22,27)}`} stroke="#16445e" strokeWidth="2"/>)}
 {[0,1,2,3].map(i=><g key={i}>{moving&&<animateTransform attributeName="transform" type="translate" from={project(-50,0).join(' ')} to={project(49,0).join(' ')} dur="5s" begin={`${-i*1.25}s`} repeatCount="indefinite"/>}<g transform={!moving?`translate(${project(-50+i*26,0).join(' ')})`:undefined}><Box x={0} y={0} z={27} w={14} d={14} h={10} tone="cargo"/></g></g>)}
 <Box x={22} y={-12} z={24} w={5} d={4} h={40} tone="light"/><Box x={22} y={26} z={24} w={5} d={4} h={40} tone="light"/><Box x={22} y={-12} z={60} w={5} d={42} h={5} tone="light"/>
 <path d={`M ${point(24,-7,58)} L ${point(24,24,58)} L ${point(24,24,28)} L ${point(24,-7,28)} Z`} fill="#58dcfa" opacity=".16" className="scan-plane"/>
 </>)}
 {/* Process tanks */}
 {station('process',110,96,<>
 <Box x={-23} y={-22} w={74} d={65} h={6} tone="plinth"/>
 {[[-15,-12,45],[21,6,59],[0,24,34]].map(([x,y,h],i)=><g key={i}><path d={`M ${x-12} ${y-h} v ${h} a 12 6 0 0 0 24 0 v ${-h} Z`} fill="url(#tank-metal)" stroke="#7cd7f5" strokeOpacity=".6" strokeWidth=".65"/><ellipse cx={x} cy={y-h} rx="12" ry="6" fill="#8ce4fc" stroke="#c4f6ff" strokeWidth=".7"/><path d={`M ${x-12} ${y-10} a 12 6 0 0 0 24 0`} fill="none" stroke="#16445e" strokeWidth="2"/><path d={`M ${x} ${y-h-4} v -6`} stroke="#52aed0" strokeWidth="4"/><rect x={x+3} y={y-h+11} width="3" height={h*.4} rx="1.5" fill="#b4f2ff" className="tank-level"/></g>)}
 <path d="M -25 0 L -39 8 L -39 24 L -14 37 L 7 25" fill="none" stroke="#276c8e" strokeWidth="5"/><path d="M -25 0 L -39 8 L -39 24 L -14 37 L 7 25" fill="none" stroke="#8ce6ff" strokeWidth="1.1" strokeDasharray="4 8" className="pipe-flow"/>
 </>)}
 {/* Floating interactive station callouts */}
 <g className="plant-callouts">
 {callouts.map(c=>{const isSel=selected===c.id;return <g key={c.id} className={'plant-callout'+(c.core?' is-core':'')+(isSel?' is-selected':'')} onMouseEnter={()=>choose(c.id)} onClick={()=>choose(c.id)}>
  <line x1={c.lx} y1={c.ly} x2={c.tx} y2={c.ty} className="plant-callout-line"/>
  <circle cx={c.tx} cy={c.ty} r="2.2" className="plant-callout-anchor"/>
  <rect x={c.x-c.w/2} y={c.y-12} width={c.w} height="24" rx="12" className="plant-callout-bg"/>
  <circle cx={c.x-c.w/2+12} cy={c.y} r="2.5" className="plant-callout-dot"/>
  <text x={c.x+5} y={c.y+3.3} textAnchor="middle" className="plant-callout-text">{c.label}</text>
 </g>})}
 </g>
 </g>
 </svg>
 <div className="plant-caption"><div><span className="plant-status"/><strong>{stations[selected][0]}</strong><span className="plant-caption-description">{stations[selected][1]}</span></div><span className="plant-step-count" aria-hidden="true">0{activeIndex} / 0{tourOrder.length}</span><button type="button" onClick={()=>setPaused(!paused)} aria-label={!motionEnabled?'Factory animation paused globally':paused?'Play factory animation':'Pause factory animation'} disabled={!!reduced||!motionEnabled}>{paused||reduced?<Play size={13}/>:<Pause size={13}/>}</button></div>
 </div>;
}
