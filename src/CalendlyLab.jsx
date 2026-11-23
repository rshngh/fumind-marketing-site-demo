import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  CALENDLY_URL,
  calendlyEmbedUrl,
  loadCalendly,
  removeCalendlyBadge,
} from './calendly';
import './calendly-lab.css';

const OPTIONS = [
  {
    id: 'inline',
    number: '01',
    title: 'Inline embed',
    summary: 'Scheduling page sits directly in the layout. Best for a dedicated booking section.',
  },
  {
    id: 'popup-text',
    number: '02',
    title: 'Pop-up text',
    summary: 'Any link or text opens Calendly in a modal. Closest to “Request a Demo” CTAs.',
  },
  {
    id: 'popup-widget',
    number: '03',
    title: 'Pop-up widget',
    summary: 'Floating corner button stays on the page and opens the same modal when clicked.',
  },
];

export default function CalendlyLab({ onNavigate }) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);
  const [badgeOn, setBadgeOn] = useState(true);
  const inlineRef = useRef(null);
  const inlineInited = useRef(false);

  useEffect(() => {
    let cancelled = false;
    loadCalendly()
      .then((Calendly) => {
        if (cancelled) return;
        setReady(true);
        if (inlineRef.current && !inlineInited.current) {
          inlineRef.current.innerHTML = '';
          Calendly.initInlineWidget({
            url: calendlyEmbedUrl(),
            parentElement: inlineRef.current,
          });
          inlineInited.current = true;
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Could not load Calendly');
      });
    return () => {
      cancelled = true;
      removeCalendlyBadge();
    };
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    removeCalendlyBadge();
    if (!badgeOn) return undefined;

    let cancelled = false;
    loadCalendly().then((Calendly) => {
      if (cancelled) return;
      Calendly.initBadgeWidget({
        url: calendlyEmbedUrl(),
        text: 'Book a demo',
        color: '#52c8f2',
        textColor: '#081520',
        branding: false,
      });
    });

    return () => {
      cancelled = true;
      removeCalendlyBadge();
    };
  }, [ready, badgeOn]);

  const openPopup = (e) => {
    e.preventDefault();
    if (!window.Calendly) return;
    window.Calendly.initPopupWidget({ url: calendlyEmbedUrl() });
  };

  return (
    <div className="calendly-lab wrap">
      <div className="calendly-lab-intro">
        <button
          type="button"
          className="calendly-lab-back"
          onClick={() => onNavigate && onNavigate('home')}
        >
          <ArrowLeft size={15} /> Back to site
        </button>
        <div className="eyebrow">
          <span className="status" /> SANDBOX · CALENDLY EMBEDS
        </div>
        <h1 className="calendly-lab-title">
          Try all three
          <br />
          <span>Calendly widget styles.</span>
        </h1>
        <p className="calendly-lab-lead">
          Temporary comparison page. Event:{' '}
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            {CALENDLY_URL.replace('https://', '')}
          </a>
          . Pick a style, then we wire it into real CTAs.
        </p>
      </div>

      {error && (
        <p className="calendly-lab-error" role="alert">
          {error}
        </p>
      )}

      <div className="calendly-lab-grid">
        {OPTIONS.map((opt) => (
          <article key={opt.id} className="calendly-lab-card" id={`calendly-${opt.id}`}>
            <div className="calendly-lab-card-meta">
              <span className="calendly-lab-num">{opt.number}</span>
              <h2>{opt.title}</h2>
              <p>{opt.summary}</p>
            </div>

            {opt.id === 'inline' && (
              <div className="calendly-lab-stage calendly-lab-stage-inline">
                {!ready && !error && <p className="calendly-lab-loading">Loading Calendly…</p>}
                <div ref={inlineRef} className="calendly-lab-inline" />
              </div>
            )}

            {opt.id === 'popup-text' && (
              <div className="calendly-lab-stage">
                <p className="calendly-lab-stage-note">
                  Uses the site’s text-link pattern. Click to open the modal.
                </p>
                <a
                  className="text-link calendly-lab-popup-text"
                  href={CALENDLY_URL}
                  onClick={openPopup}
                >
                  Schedule a 30-minute demo <ArrowUpRight size={14} />
                </a>
                <div className="calendly-lab-cta-row">
                  <a
                    className="button primary"
                    href={CALENDLY_URL}
                    onClick={openPopup}
                  >
                    Request a Demo <ArrowUpRight size={15} />
                  </a>
                  <span className="calendly-lab-stage-note">Same popup, primary button look</span>
                </div>
              </div>
            )}

            {opt.id === 'popup-widget' && (
              <div className="calendly-lab-stage">
                <p className="calendly-lab-stage-note">
                  Calendly’s floating badge appears at the bottom-right of this sandbox page.
                  Toggle it if it overlaps other UI while you compare.
                </p>
                <label className="calendly-lab-toggle">
                  <input
                    type="checkbox"
                    checked={badgeOn}
                    onChange={(e) => setBadgeOn(e.target.checked)}
                    disabled={!ready}
                  />
                  <span>Show floating “Book a demo” badge</span>
                </label>
                {!badgeOn && (
                  <p className="calendly-lab-stage-note">Badge hidden. Re-enable to try it again.</p>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
