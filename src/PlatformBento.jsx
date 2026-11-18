import React from 'react';
import { Check } from 'lucide-react';
import HarmonizerDemo from './HarmonizerDemo';
import { VisualizerDemo, InsightsDemo } from './CapabilityDemos';

export default function PlatformBento({ capabilities }) {
  const [harmonizer, visualizer, insights] = capabilities;

  return (
    <div className="platform-bento">
      {/* Row 1: Wide Foundation Layer — Data Harmonizer */}
      <article className="pb-card pb-wide">
        <div className="pb-copy">
          <div className="pb-meta">
            <span>01</span>
            <small>FOUNDATION LAYER</small>
          </div>
          <h3>{harmonizer.title}</h3>
          <p>{harmonizer.description}</p>
          <ul>
            {harmonizer.points.map((pt) => (
              <li key={pt}>
                <Check size={14} />
                {pt}
              </li>
            ))}
          </ul>
        </div>
        <div className="pb-stage capability">
          <div className="pb-window">
            <div className="window-bar">
              <span>
                <i />
                <i />
                <i />
              </span>
              <span>FUSION / DATA HARMONIZER</span>
              <small>
                <b className="status" /> CONCEPT VIEW
              </small>
            </div>
            <HarmonizerDemo />
          </div>
        </div>
      </article>

      {/* Architectural flow divider */}
      <div className="pb-flow-divider" aria-hidden="true">
        <span />
        <small>GOVERNED CANONICAL FOUNDATION FEEDS BOTH MODULES</small>
        <span />
      </div>

      {/* Row 2 Left: Data Visualizer */}
      <article className="pb-card pb-half">
        <div className="pb-half-head">
          <div className="pb-meta">
            <span>02</span>
            <small>{visualizer.name.toUpperCase()}</small>
          </div>
          <h3>{visualizer.title}</h3>
          <p>{visualizer.description}</p>
        </div>
        <div className="pb-stage capability">
          <div className="pb-window">
            <div className="window-bar">
              <span>
                <i />
                <i />
                <i />
              </span>
              <span>FUSION / DATA VISUALIZER</span>
              <small>
                <b className="status" /> INTERACTIVE
              </small>
            </div>
            <VisualizerDemo />
          </div>
        </div>
      </article>

      {/* Row 2 Right: AI Insights */}
      <article className="pb-card pb-half">
        <div className="pb-half-head">
          <div className="pb-meta">
            <span>03</span>
            <small>{insights.name.toUpperCase()}</small>
          </div>
          <h3>{insights.title}</h3>
          <p>{insights.description}</p>
        </div>
        <div className="pb-stage capability">
          <div className="pb-window">
            <div className="window-bar">
              <span>
                <i />
                <i />
                <i />
              </span>
              <span>FUSION / AI INSIGHTS</span>
              <small>
                <b className="status" /> INTERACTIVE
              </small>
            </div>
            <InsightsDemo />
          </div>
        </div>
      </article>
    </div>
  );
}
