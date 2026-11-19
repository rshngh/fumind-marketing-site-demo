import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Compass,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  Zap,
  Activity,
  Workflow,
  Database,
  LineChart,
  HardDrive,
  Network,
  Bot,
  FileCheck,
  Eye,
  Sliders,
  Radio,
  Clock,
} from 'lucide-react';
import { products, ProductVisual } from './ProductSuite';
import OrbitConveyorInspection from './OrbitConveyorInspection';
import fumindLogo from './assets/fumind-logo.png';
import './product-page.css';

const productDetails = {
  orbit: {
    category: 'IMAGE QUALITY // NO-CODE AI',
    headline: 'Automated visual defect inspection.',
    subheadline: 'Inline AI Image Segmentation.',
    description:
      'FuMind Orbit integrates directly with existing line cameras to detect hairline scratches, inclusions, and surface blemishes with pixel-level segmentation masks—cutting manual inspection effort by up to 80% without line stoppages.',
    highlights: [
      'Non-invasive deployment with existing line cameras (zero new hardware required)',
      'Sub-millimeter pixel segmentation for low-contrast scratches and blemishes',
      'Sub-15ms REST API integration for automated pneumatic diverter gating',
      'Up to 80% reduction in manual visual inspection overhead across shifts',
    ],
    capabilitiesHeading: {
      eyebrow: 'ORBIT IMAGE QUALITY CAPABILITIES',
      title: 'Precision Vision. Line-Speed Inspection.',
      subtitle: 'Built for industrial quality teams and rolling lines.',
      desc: 'FuMind Orbit transforms existing shop-floor camera feeds into real-time optical screening cells—isolating microscopic flaws before parts leave the station.',
    },
    fusionCopy: {
      title: 'Connected by FuMind Fusion.',
      subtitle: 'End-to-End Visual Quality Traceability.',
      desc: 'While Orbit performs sub-15ms optical screening at the line, coupling it with FuMind Fusion ties flagged defects and defect images directly to ERP work orders, upstream supplier lots, and shift maintenance logs.',
    },
    capabilities: [
      {
        icon: Eye,
        title: 'Pixel-Level Defect Segmentation',
        desc: 'Detects small, low-contrast surface scratches, inclusions, and patches from line cameras with precise segmentation masks—reducing manual inspection effort by up to 80%.',
      },
      {
        icon: Layers,
        title: 'Existing Line-Camera Ingestion',
        desc: 'Ingests raw surface images directly from existing factory line cameras with zero hardware changes, eliminating costly camera retrofits.',
      },
      {
        icon: Sparkles,
        title: 'Defect Severity & Classification',
        desc: 'Automatically categorizes defect types (scratches, inclusions, patches) and scores severity to distinguish critical defects from benign surface texture.',
      },
      {
        icon: Zap,
        title: 'Line-Side API & Diverter Gating',
        desc: 'Deploys trained vision models directly to line-side REST API endpoints with sub-15ms latency for automated pneumatic diverter gating and MES sync.',
      },
    ],
  },
  edgeiot: {
    category: 'IOT & EDGE COMPUTING',
    headline: 'Continuous condition-monitoring & predictive maintenance at the edge.',
    description:
      'FuMind Edge provides a complete hardware-to-cloud condition-monitoring stack: distributed sensing nodes measure vibration and temperature directly at the asset, streaming via MQTT to InfluxDB with real-time alerting and SARIMA forecasting.',
    highlights: [
      'ADXL345 3-axis vibration (m/s²) & DS18B20 temperature (°C) telemetry',
      'Raspberry Pi 4B gateway with dual-token least-privilege security',
      'SARIMA predictive forecasting with 0–100 health scoring & live alerts',
      'Non-invasive brownfield deployment on legacy motors, drives & CNCs',
    ],
    capabilities: [
      {
        icon: Activity,
        title: 'Continuous Vibration & Thermal Sensing',
        desc: 'ADXL345 3-axis accelerometer (X, Y, Z, Magnitude, RMS) and DS18B20 temperature probes replacing periodic manual inspections with continuous telemetry.',
      },
      {
        icon: Network,
        title: 'MQTT Gateway & InfluxDB Pipeline',
        desc: 'Raspberry Pi 4B gateway aggregates readings across nodes and streams into InfluxDB using write-only credentials for strict security isolation.',
      },
      {
        icon: Clock,
        title: 'Live Telemetry & Threshold Alerting',
        desc: 'Rolling multi-window dashboard (15m, 1h, 6h, 24h) with user-configurable Warning and Critical thresholds, live condition badges, and event logs.',
      },
      {
        icon: LineChart,
        title: 'SARIMA Predictive Forecasting',
        desc: 'Server-side Seasonal Auto-Regressive Integrated Moving Average model projecting vibration & temperature 3 minutes ahead to spot threshold crossings early.',
      },
    ],
  },
  genmes: {
    category: 'PRODUCTION EXECUTION',
    headline: 'Streamline shift execution and digital production tracking.',
    description:
      'GenMES brings production orders, operations, and shop-floor workflows together in an adaptable execution layer designed around real factory teams.',
    highlights: [
      'Order, shift, and operation tracking in one workflow',
      'Real-time production visibility across lines & work centers',
      'Structured execution context for downstream analysis',
      'Digital work instructions and station sign-offs',
    ],
    capabilities: [
      {
        icon: Workflow,
        title: 'Adaptive Shift & Order Scheduling',
        desc: 'Dispatch production runs dynamically to available lines, automatically updating work orders as priority demands change.',
      },
      {
        icon: Layers,
        title: 'Station-Level Digital Work Instructions',
        desc: 'Interactive, operator-friendly screens delivering step-by-step guidance, torque specs, and verification checklists at every station.',
      },
      {
        icon: Activity,
        title: 'Real-Time WIP & Scrap Accounting',
        desc: 'Immediate visibility into in-progress assemblies, batch cycle times, and scrap tagging with cause codes.',
      },
      {
        icon: FileCheck,
        title: 'End-to-End Component Traceability',
        desc: 'Complete digital traveler tracking raw material lots, serial numbers, tool calibrations, and operator sign-offs.',
      },
    ],
  },
  mentor: {
    category: 'GUIDED INTELLIGENCE',
    headline: 'Put operational knowledge within reach of every factory team.',
    description:
      'Mentor supports shop-floor and engineering teams with guided industrial AI assistance—helping people navigate procedures, operational context, and everyday decisions with confidence.',
    highlights: [
      'Context-aware guidance for factory and engineering teams',
      'Faster access to operational and process knowledge',
      'Designed around human-in-the-loop workflows',
      'Grounded in approved operational context & technical SOPs',
    ],
    capabilities: [
      {
        icon: Bot,
        title: 'Context-Aware Operator Assistance',
        desc: 'Dynamically surfaces relevant machine procedures, safety steps, and setup sheets based on the current station, recipe, and fault code.',
      },
      {
        icon: Sparkles,
        title: 'Rapid Fault Diagnosis & Troubleshooting',
        desc: 'Guides technicians through structured elimination steps when an unfamiliar machine alarm or quality anomaly occurs.',
      },
      {
        icon: Database,
        title: 'SOP & Technical Manual Search',
        desc: 'Semantic neural search that queries thousands of pages of equipment manuals, engineering change notices, and safety guidelines.',
      },
      {
        icon: ShieldCheck,
        title: 'Human-in-the-Loop Governance',
        desc: 'All recommendations require engineer approval before becoming canonical operational advice.',
      },
    ],
  },
};

export default function ProductPage({
  productId = 'orbit',
  onNavigate,
  motionEnabled = true,
}) {
  const productIndex = products.findIndex((p) => p.id === productId);
  const baseProduct = products[productIndex >= 0 ? productIndex : 0];
  const info = productDetails[baseProduct.id] || productDetails.orbit;
  const ProductIcon = baseProduct.icon;
  const siblings = products.filter((p) => p.id !== baseProduct.id);

  const handleContactClick = (e) => {
    e.preventDefault();
    onNavigate('home', 'contact');
  };

  const handleFusionClick = (e) => {
    e.preventDefault();
    onNavigate('home', 'fusion');
  };

  return (
    <div className="product-page wrap">
      {/* Breadcrumb nav */}
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          FuMind
        </a>
        <span className="sep">/</span>
        <a
          href="#products"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home', 'products');
          }}
        >
          Solution
        </a>
        <span className="sep">/</span>
        <span className="current" aria-current="page">
          {baseProduct.name}
        </span>
        <div className="product-pill">
          <span className="status" />
          <span>PRODUCT SPECIFICATION</span>
        </div>
      </nav>

      {/* Product Hero */}
      <section className={`product-hero ${baseProduct.id === 'orbit' ? 'is-orbit' : ''}`}>
        <motion.div
          className="product-hero-copy"
          initial={motionEnabled ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="product-hero-badge">
            <ProductIcon size={14} />
            <span>
              0{productIndex + 1} · FUMIND {baseProduct.name.toUpperCase()} · {info.category}
            </span>
          </div>

          <h1 className="product-hero-title">
            {info.headline.split('.')[0]}.
            <br />
            <span>{info.subheadline || 'Industrial Intelligence.'}</span>
          </h1>

          <p className="product-hero-lead">{info.description}</p>

          <ul className="product-hero-highlights">
            {info.highlights.map((item) => (
              <li key={item}>
                <Check size={14} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="product-hero-actions">
            <a className="button primary" href="#contact" onClick={handleContactClick}>
              Schedule {baseProduct.name} Demo <ArrowUpRight size={15} />
            </a>
            <a className="button" href="#fusion" onClick={handleFusionClick}>
              Explore FuMind Fusion <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        {/* Hero Visual Mockup */}
        <motion.div
          className="product-hero-visual"
          initial={motionEnabled ? { opacity: 0, scale: 0.98 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {baseProduct.id === 'orbit' ? (
            <OrbitConveyorInspection motionEnabled={motionEnabled} />
          ) : (
            <>
              <ProductVisual id={baseProduct.id} />
              <div className="product-visual-footer">
                <span className="status" />
                <span>{baseProduct.fusionLink}</span>
              </div>
            </>
          )}
        </motion.div>
      </section>

      {/* Capabilities Section */}
      <section className="product-capabilities-section">
        <div className="product-grid-heading">
          <div>
            <div className="eyebrow">
              <span className="status" /> {info.capabilitiesHeading?.eyebrow || 'CORE CAPABILITIES'}
            </div>
            <h3>
              {info.capabilitiesHeading?.title || 'Engineered for precision.'}<br />
              <span>{info.capabilitiesHeading?.subtitle || 'Built for industrial operations.'}</span>
            </h3>
          </div>
          <p>
            {info.capabilitiesHeading?.desc ||
              `${baseProduct.name} is built to address specific manufacturing operational challenges while unifying seamlessly with the rest of your factory data stack.`}
          </p>
        </div>

        <div className="product-cap-grid">
          {info.capabilities.map((cap, i) => {
            const CapIcon = cap.icon;
            return (
              <div className="product-cap-card" key={cap.title}>
                <div className="product-cap-top">
                  <span className="product-cap-icon">
                    <CapIcon size={18} />
                  </span>
                  <span className="product-cap-num">0{i + 1}</span>
                </div>
                <h4>{cap.title}</h4>
                <p>{cap.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fusion Integration Callout */}
      <section className="product-fusion-integration">
        <div className="product-fi-copy">
          <div className="eyebrow">
            <span className="status" /> FUMIND FUSION INTEGRATION
          </div>
          <h3>
            {info.fusionCopy?.title || 'Connected by FuMind Fusion.'}<br />
            <span>{info.fusionCopy?.subtitle || 'Better together.'}</span>
          </h3>
          <p>
            {info.fusionCopy?.desc ||
              `While ${baseProduct.name} provides immediate standalone value to operations teams, it achieves peak impact when coupled with the FuMind Fusion intelligence layer. Machine records, production orders, and engineering context flow continuously.`}
          </p>
          <div className="product-fi-actions">
            <a className="button primary" href="#contact" onClick={handleContactClick}>
              Discuss Integration <ArrowUpRight size={15} />
            </a>
            <a className="text-link" href="#fusion" onClick={handleFusionClick}>
              Learn how Fusion unifies factory data <ArrowRight size={14} />
            </a>
          </div>
        </div>

        <div className="product-fi-features">
          <div className="product-fi-feature">
            <Check size={14} />
            <span>Canonical semantic schema mapping</span>
          </div>
          <div className="product-fi-feature">
            <Check size={14} />
            <span>Continuous telemetry synchronization</span>
          </div>
          <div className="product-fi-feature">
            <Check size={14} />
            <span>Evidence-linked investigation trails</span>
          </div>
          <div className="product-fi-feature">
            <Check size={14} />
            <span>Brownfield compatibility guarantee</span>
          </div>
        </div>
      </section>

      {/* Explore Other Products in the Suite */}
      <section className="product-siblings-section">
        <div className="eyebrow">
          <span className="status" /> MORE FROM THE FUMIND SUITE
        </div>
        <div className="section-heading">
          <h2>
            Complementary solutions.<br />
            <span>One manufacturing foundation.</span>
          </h2>
          <div className="heading-description">
            <p>
              Explore how other products in the FuMind suite work together to connect shop-floor
              realities with enterprise-grade operational intelligence.
            </p>
          </div>
        </div>

        <div className="product-siblings-grid">
          {siblings.map((sib) => {
            const SibIcon = sib.icon;
            const sibInfo = productDetails[sib.id] || {};
            return (
              <div
                key={sib.id}
                className="product-sibling-card"
                onClick={() => onNavigate(`solution-${sib.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onNavigate(`solution-${sib.id}`);
                  }
                }}
              >
                <div className="product-sibling-top">
                  <span className="product-sibling-icon">
                    <SibIcon size={15} />
                  </span>
                  <ArrowUpRight size={14} style={{ color: 'var(--cyan)' }} />
                </div>
                <strong>{sib.name}</strong>
                <p>{sibInfo.description || sib.shortDesc}</p>
                <span className="product-sibling-link">
                  Explore {sib.name} <ArrowRight size={12} />
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
