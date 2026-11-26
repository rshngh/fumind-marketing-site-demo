import React from 'react';
import {motion} from 'motion/react';
import {RefreshCw, Database, UserCheck} from 'lucide-react';

const POINTS = [
  {
    title: 'Stay correct',
    body: 'AI agents identify broken relationships as schemas and sources change—and help repair the pipelines.',
    Icon: RefreshCw,
  },
  {
    title: 'Operational Memory',
    body: 'A real-time representation of machines, orders, process conditions, quality events, and context.',
    Icon: Database,
  },
  {
    title: 'Human judgment',
    body: 'Uncertain or high-impact decisions are reviewed before records are published.',
    Icon: UserCheck,
  },
];

/** Standalone edge-to-edge strip (CTA-banner treatment). */
export default function WorkflowMemoryStory() {
  return (
    <section className="workflow-why" aria-label="Why Fusion matters">
      <div className="wrap workflow-why-inner">
        <div className="workflow-why-top">
          <div className="workflow-why-lead">
            <div className="eyebrow">Why it matters</div>
            <motion.h2
              className="workflow-why-title"
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.35}}
              transition={{duration: 0.55}}
            >
              Not another layer of noise.
              <br />
              <span>A layer of understanding.</span>
            </motion.h2>
          </div>

          <motion.div
            className="workflow-why-aside"
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.35}}
            transition={{duration: 0.55, delay: 0.06}}
          >
            <div className="workflow-why-aside-label">Built for the way manufacturing works</div>
            <p>
              Fusion doesn’t stop at connected systems. It keeps meaning correct as the plant
              changes, builds lasting Operational Memory, and keeps people in the loop on decisions
              that matter—so manufacturing gets a shared understanding of what its data means.
            </p>
          </motion.div>
        </div>

        <div className="workflow-why-grid" role="list">
          {POINTS.map(({title, body, Icon}, i) => (
            <motion.article
              className="workflow-why-col"
              key={title}
              role="listitem"
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.3}}
              transition={{duration: 0.45, delay: 0.05 * i}}
            >
              <span className="workflow-why-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={1.75} />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
