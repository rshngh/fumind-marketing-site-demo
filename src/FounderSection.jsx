import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CALENDLY_URL, openCalendlyPopup } from './calendly';
import './founder-refined.css';

const EXPERIENCE = [
  {
    num: '01',
    title: 'Production research',
    org: 'RWTH Aachen · WZL',
    body: 'Doctoral research at RWTH Aachen’s Machine Tool Laboratory (WZL).',
  },
  {
    num: '02',
    title: 'Industrial AI delivery',
    org: 'ZEISS · Hexagon',
    body: 'Manufacturing AI transformation initiatives at Zeiss and IconPro (now part of Hexagon).',
  },
  {
    num: '03',
    title: 'Engineering foundations',
    org: 'RWTH Aachen · IIT Delhi',
    body: 'M.Sc. in Simulation Sciences, RWTH Aachen; alumnus of IIT Delhi.',
  },
];

export default function FounderSection() {
  return (
    <div className="fd-card">
      {/* Left pane: clean executive identity plate */}
      <article className="fd-left">
        <div className="fd-watermark" aria-hidden="true">
          AP<span>.</span>
        </div>

        <div className="fd-identity">
          <div className="fd-seal" aria-hidden="true">
            AP<span>.</span>
          </div>
          <div className="fd-identity-copy">
            <div className="fd-kicker">FOUNDER / FUMIND</div>
            <h3>Akshay Paranjape</h3>
            <div className="fd-credential">Ph.D. · RWTH Aachen University</div>
          </div>
        </div>

        <p className="fd-bio">
          Akshay’s background combines production-engineering research at RWTH Aachen with
          hands-on industrial AI transformation at Zeiss and IconPro (now part of Hexagon).
        </p>

        <div className="fd-left-foot">
          <div className="fd-pedigree" aria-label="Institutional background">
            <span>RWTH WZL</span>
            <i aria-hidden="true" />
            <span>ZEISS</span>
            <i aria-hidden="true" />
            <span>Hexagon</span>
            <i aria-hidden="true" />
            <span>IIT Delhi</span>
          </div>

          <a className="fd-cta" href={CALENDLY_URL} onClick={openCalendlyPopup}>
            Start a conversation <ArrowUpRight size={14} />
          </a>
        </div>
      </article>

      {/* Right pane: open architectural credential ledger (zero nested box clutter) */}
      <article className="fd-right">
        <div className="fd-right-head">
          <div className="fd-kicker">EXPERIENCE &amp; RESEARCH</div>
          <h4 className="fd-track-title">Research. Industry. Engineering.</h4>
        </div>

        <div className="fd-ledger">
          {EXPERIENCE.map((row) => (
            <div className="fd-ledger-row" key={row.num}>
              <span className="fd-ledger-num">{row.num}</span>
              <div className="fd-ledger-body">
                <div className="fd-ledger-top">
                  <strong>{row.title}</strong>
                  <span className="fd-ledger-org">{row.org}</span>
                </div>
                <p>{row.body}</p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
