import React from 'react';
import WorkflowScene from './WorkflowScene';
import './engineering-section.css';
export default function EngineeringGraphic(){return <div className="engineering-graphic"><div className="engineering-caption">GROUNDED IN THE OPERATION <span>01 — 03</span></div><div className="engineering-stages">{[[0,'Physical operations','Machines & processes'],[1,'Engineering context','Relationships & meaning'],[3,'Informed decisions','Evidence & expertise']].map(([type,title,detail],i)=><div className="engineering-stage" key={title}><WorkflowScene type={type}/><span className="engineering-stage-number">0{i+1}</span><h4>{title}</h4><p>{detail}</p></div>)}</div><div className="engineering-note"><span/>Manufacturing knowledge connects every stage.</div></div>}
