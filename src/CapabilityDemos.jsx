import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import './capability-demos.css';

const values = [68, 74, 71, 82, 87, 92, 88, 79, 86, 94, 97, 91];

export function VisualizerDemo({ onSendContext }) {
  const [selected, setSelected] = useState(7);
  const startHour = String(selected + 6).padStart(2, '0');
  const endHour = String(selected + 7).padStart(2, '0');
  const windowLabel = `${startHour}:00 — ${endHour}:00`;
  const units = values[selected];
  const delta = units - 90;

  return (
    <div className="viz-demo">
      <div className="demo-heading">
        <div>
          <small>LINE 05 / HOURLY PRODUCTION</small>
          <h4>Output against plan</h4>
        </div>
        <span className="demo-badge">ILLUSTRATIVE DATA</span>
      </div>
      <div className="viz-legend">
        <span><i />Actual output</span>
        <span><b />Target · 90 units/hour</span>
      </div>
      <div className="viz-chart">
        <div className="viz-axis">
          <span>120</span><span>90</span><span>60</span><span>30</span><span>0</span>
        </div>
        <div className="viz-plot">
          <div className="viz-target" />
          <div className="viz-columns">
            {values.map((n, i) => (
              <button
                key={i}
                type="button"
                className={selected === i ? 'selected' : ''}
                style={{ height: `${(n / 120) * 100}%` }}
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                onClick={() => setSelected(i)}
                aria-label={`${i + 6}:00, ${n} units, target 90 units`}
                aria-pressed={selected === i}
              >
                <span className="viz-bar" style={{ animationDelay: `${i * 0.05}s` }} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="viz-times">
        <span>06:00</span><span>12:00</span><span>17:00</span>
      </div>
      <div className="viz-detail" role="status">
        <div>
          <small>{windowLabel}</small>
          <strong>{units} <span>units produced</span></strong>
        </div>
        <div>
          <small>AGAINST HOURLY TARGET</small>
          <strong className={delta >= 0 ? 'positive' : ''}>
            {delta > 0 ? '+' : ''}{delta} <span>units</span>
          </strong>
        </div>
        {onSendContext ? (
          <button
            type="button"
            className="viz-handoff-btn"
            onClick={() => onSendContext({ windowLabel, units, delta })}
          >
            <span>Send to AI Insights</span>
            <ArrowRight size={12} />
          </button>
        ) : (
          <p>Select a bar to explore its production context.</p>
        )}
      </div>
    </div>
  );
}

export function InsightsDemo({ receivedContext }) {
  const [evidence, setEvidence] = useState(0);
  const records = [
    ['Quality records', 'Illustrative inspection records show more rejected parts in the afternoon batch.'],
    ['Process context', 'The example timeline includes a parameter adjustment before that batch.'],
    ['Batch history', 'Compare material and product variants to check alternative explanations.'],
  ];

  const question = receivedContext
    ? `Why did Line 5 output shift at ${receivedContext.windowLabel.replace(' — ', '–')} (${receivedContext.delta > 0 ? '+' : ''}${receivedContext.delta} units vs target)?`
    : 'Why has scrap increased on Line 5?';

  return (
    <div className="ai-demo">
      <div className="demo-heading">
        <span className="demo-badge">ILLUSTRATIVE INVESTIGATION</span>
        <span className="evidence-status"><i /> EVIDENCE LINKED</span>
      </div>
      {receivedContext && (
        <div className="ai-context-chip" role="status">
          <span className="ai-context-dot" />
          <span>Context from Visualizer · Line 5 · {receivedContext.windowLabel.replace(' — ', '–')}</span>
        </div>
      )}
      <div className="ai-question">{question}</div>
      <div className="ai-observation">
        <div className="ai-spark"><Sparkles size={20} /></div>
        <div>
          <small>01 / OBSERVATION</small>
          <h4>The change is concentrated in one batch.</h4>
          <p>In this example, rejects rise in the afternoon batch after a process adjustment. The timing suggests a lead to investigate.</p>
          <span className="hypothesis-label">Hypothesis · cause not confirmed</span>
        </div>
      </div>
      <div className="ai-evidence">
        <div className="ai-evidence-label">
          <small>02 / SUPPORTING EVIDENCE</small>
          <span className="evidence-trail"><i /><i /><i /><ArrowRight size={12} /></span>
        </div>
        <div className="evidence-buttons" role="group" aria-label="Explore illustrative evidence">
          {records.map(([name], i) => (
            <button key={name} type="button" aria-pressed={evidence === i} onClick={() => setEvidence(i)}>
              <span className="evidence-dot" style={{ animationDelay: `${i * 1.3}s` }} />
              {name}
            </button>
          ))}
        </div>
        <p className="evidence-excerpt" aria-live="polite">{records[evidence][1]}</p>
      </div>
      <div className="ai-next">
        <Check size={16} />
        <div>
          <small>03 / NEXT CHECK</small>
          <p>Compare settings, material, and inspection conditions with the previous batch before concluding cause.</p>
        </div>
      </div>
    </div>
  );
}
