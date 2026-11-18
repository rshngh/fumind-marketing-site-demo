import React from 'react';
import {Box,point} from './IsometricBox';
import FusionStack from './FusionStack';
import './workflow-scene.css';

function Link({a,b,delay=0}){const d=`M ${point(...a)} L ${point(...b)}`;return <g><path d={d} className="workflow-wire"/><path d={d} className="workflow-pulse" style={{animationDelay:`${delay}s`}}/></g>}
function Module({x,y,h=22,delay=0}){return <g><Box x={x} y={y} w={25} d={25} h={h} tone="hub"/><path className="workflow-pane" d={`M ${point(x+5,y+25,6)} L ${point(x+19,y+25,6)} L ${point(x+19,y+25,h-6)} L ${point(x+5,y+25,h-6)} Z`} fill="#0b3248" stroke="#8ce4fc" strokeWidth=".65"/><circle cx={(x-y)*.86} cy={(x+y)/2+12.5-h} r="2" className="workflow-light" style={{animationDelay:`${delay}s`}}/></g>}
function Display({investigate=false}){return <g>
  <Box x={-43} y={-26} w={86} d={52} h={5} tone="hub"/>
  <Box x={-7} y={-2} z={5} w={14} d={10} h={25} tone="hub"/>
  <g transform="matrix(.86 .5 0 1 -43 -94)">
    <path className="workflow-screen-bezel" d="M 0 0 L 6 -4 H 106 V 65 L 100 69 Z" fill="var(--wf-screen-edge, #16445e)" stroke="#52aed0" strokeWidth=".8"/>
    <rect className="workflow-screen" width="100" height="69" rx="3" fill="var(--wf-screen, #0b3248)" stroke="#7cd7f5" strokeWidth=".95"/>
    <path className="workflow-screen-rule" d="M 9 13 H 90 M 9 58 H 90" stroke="#7cd7f5" strokeOpacity=".28"/>
    <circle className="workflow-screen-dot" cx="9" cy="7" r="1.5" fill="#c4f6ff"/>
    {investigate?<g>
      <path d="M 18 34 H 39 L 58 25 H 81 M 39 34 L 58 48 H 81" className="workflow-wire"/>
      {[[18,34],[39,34],[58,25],[58,48]].map(([x,y],i)=><g key={i}><rect className="workflow-record" x={x-4} y={y-4} width="8" height="8" rx="1.5" fill="var(--wf-record, #276c8e)" stroke="#8ce4fc" strokeWidth=".75"/><circle cx={x} cy={y} r="1.4" className="workflow-light" style={{animationDelay:`${i*.65}s`}}/></g>)}
      <rect x="74" y="18" width="15" height="15" rx="3" fill="var(--wf-finding, #16445e)" stroke="#c4f6ff" className="workflow-finding"/>
      <path className="workflow-check" d="m78 25 3 3 5 -6" fill="none" stroke="#e6fbff" strokeWidth="1.25"/>
    </g>:<g>{[20,31,26,40,35].map((h,i)=><g key={i} transform={`translate(${14+i*15} 56)`}><g className="workflow-bar" style={{animationDelay:`${-i*.7}s`, ...(i%2?{'--wf-bar-face':'#52aed0','--wf-bar-top':'#c4f6ff'}:{})}}><path d={`M 0 0 V ${-h} L 4 ${-h-3} L 11 ${-h-3} V -3 L 7 0 Z`} fill="var(--wf-bar-side, #16445e)" stroke="#8ce4fc" strokeWidth=".5"/><path d={`M 0 ${-h} H 7 V 0 H 0 Z`} fill="var(--wf-bar-face, #2b7ea3)"/><path d={`M 0 ${-h} L 4 ${-h-3} H 11 L 7 ${-h} Z`} fill="var(--wf-bar-top, #8ce4fc)"/></g></g>)}</g>}
  </g>
</g>}
export default function WorkflowScene({type}){return <svg viewBox="0 0 180 150" className={`mini-scene workflow-scene workflow-scene-${type}`} aria-hidden="true"><g transform="translate(90 104)"><g className="workflow-object">
{type===0&&<><Link a={[-29,-19,0]} b={[24,-19,0]}/><Link a={[-29,-19,0]} b={[0,33,0]} delay={-2}/><Module x={-42} y={-32} h={33}/><Module x={12} y={-32} h={25} delay={-.7}/><Module x={-12} y={20} h={20} delay={-1.4}/></>}
{type===1&&<><Link a={[-32,-32,0]} b={[0,0,0]}/><Link a={[32,-32,0]} b={[0,0,0]} delay={-1}/><Link a={[0,0,0]} b={[32,32,0]} delay={-2}/><Link a={[0,0,0]} b={[-32,32,0]} delay={-3}/>{[[-41,-41],[-41,23],[23,-41],[23,23]].map(([x,y],i)=><Box key={i} x={x} y={y} w={18} d={18} h={13} tone="hub"/>)}<Module x={-13} y={-13} h={35}/></>}
{type===2&&<g transform="scale(.71)"><FusionStack/></g>}
{type===3&&<Display/>}{type===4&&<Display investigate/>}
</g></g></svg>}
