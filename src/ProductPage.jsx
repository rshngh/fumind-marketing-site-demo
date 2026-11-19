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
import EdgeIoTSystemGraphic from './EdgeIoTSystemGraphic';
import fumindLogo from './assets/fumind-logo.png';
import './product-page.css';

const productDetails = {
  orbit: {
    category: 'IMAGE SEGMENTATION // NO-CODE AI',
    headline: 'Automated visual defect inspection.',
    subheadline: 'No-Code Industrial Image Segmentation.',
    description:
      'FuMind Orbit enables manufacturing and quality teams to automatically identify and isolate defects from industrial images—reducing manual inspection effort by up to 80% without specialized programming.',
    highlights: [],
    capabilitiesHeading: {
      eyebrow: 'CORE PLATFORM MODULE',
      title: 'Industrial Image Segmentation.',
      subtitle: 'Automated defect detection at line speed.',
      desc: 'Identify and isolate objects, regions, and defects from industrial images to assist quality inspection and visual analysis while reducing dependence on manual inspection.',
    },
    capabilities: [
      {
        icon: Eye,
        title: 'Pixel-Level Image Segmentation',
        desc: 'Automatically identifies and isolates small, low-contrast surface scratches, inclusions, and patches with pixel-level precision, reducing manual inspection effort by up to 80%.',
      },
      {
        icon: Layers,
        title: 'Existing Line Camera Ingestion',
        desc: 'Ingests raw surface images directly from existing factory line cameras with zero hardware changes, eliminating costly camera replacements.',
      },
      {
        icon: Sparkles,
        title: 'Few-Shot Annotation & Training',
        desc: 'Upload a few images, follow simple annotation steps, and generate a personalized AI vision model deployed directly to the MLOps registry.',
      },
      {
        icon: Zap,
        title: 'Line-Side API Integration',
        desc: 'Immediately deploys trained vision models to return structured results via API for real-time line-side pass/fail decisions and QA reporting dashboards.',
      },
    ],
  },
  edgeiot: {
    category: 'IOT & PREDICTIVE MAINTENANCE',
    headline: 'Continuous condition monitoring.',
    subheadline: 'IoT Predictive Maintenance.',
    description:
      'FuMind Edge is an IoT condition-monitoring stack for industrial equipment. Raspberry Pi sensing nodes measure vibration and temperature, streaming via MQTT to InfluxDB with real-time alerting and 3-minute SARIMA forecasts.',
    highlights: [],
    capabilitiesHeading: {
      eyebrow: 'CORE PLATFORM MODULES',
      title: 'End-to-end condition monitoring.',
      subtitle: 'From physical vibration sensing to predictive forecast.',
      desc: 'Low-cost sensing nodes, open telemetry pipelines, and server-side statistical forecasting delivering continuous machine health visibility without manual clipboard inspections.',
    },
    capabilities: [
      {
        icon: Activity,
        title: 'Continuous Multi-Channel Telemetry',
        desc: 'Raspberry Pi Zero W nodes sample 3-axis acceleration (X, Y, Z, Magnitude, RMS in m/s²) and contact temperature (°C) alongside 1080p Pi Camera vision to replace periodic manual inspections with continuous telemetry.',
      },
      {
        icon: Network,
        title: 'MQTT Aggregator & InfluxDB Pipeline',
        desc: 'Raspberry Pi 4B gateway collects node telemetry over MQTT and writes into InfluxDB (edge_iot_data bucket) with 0.22s query latency and strict dual-token security isolation.',
      },
      {
        icon: Clock,
        title: 'User-Adjustable Threshold Alerting',
        desc: 'Configure Warning and Critical thresholds per sensor channel directly from the dashboard (default 3.5 & 4.0 m/s²), triggering attention badges, condition bars, and timestamped event logs.',
      },
      {
        icon: LineChart,
        title: '3-Minute Predictive Forecasting with SARIMA',
        desc: 'Server-side Seasonal Auto-Regressive Integrated Moving Average model projecting vibration and temperature 3 minutes ahead (89% confidence) to spot threshold crossings before limits are reached.',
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
      <section className={`product-hero ${baseProduct.id === 'orbit' || baseProduct.id === 'edgeiot' ? 'is-orbit' : ''}`}>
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

          {info.highlights && info.highlights.length > 0 && (
            <ul className="product-hero-highlights">
              {info.highlights.map((item) => (
                <li key={item}>
                  <Check size={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="product-hero-actions">
            <a className="button primary" href="#contact" onClick={handleContactClick}>
              Schedule {baseProduct.name} Demo <ArrowUpRight size={15} />
            </a>
            {baseProduct.id === 'orbit' ? (
              <a
                className="button"
                href="#case-study"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('case-study')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Steel Case Study <ArrowRight size={15} />
              </a>
            ) : baseProduct.id === 'edgeiot' ? (
              <a
                className="button"
                href="#architecture"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore System Architecture <ArrowRight size={15} />
              </a>
            ) : (
              <a className="button" href="#fusion" onClick={handleFusionClick}>
                Explore FuMind Fusion <ArrowUpRight size={15} />
              </a>
            )}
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
          ) : baseProduct.id === 'edgeiot' ? (
            <EdgeIoTSystemGraphic motionEnabled={motionEnabled} />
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

      {/* Case Study #1: Steel Manufacturing (Directly from Orbit Documentation) */}
      {baseProduct.id === 'orbit' && (
        <section className="product-case-study-section" id="case-study">
          <div className="product-grid-heading">
            <div>
              <div className="eyebrow">
                <span className="status" /> CASE STUDY 01 // STEEL MANUFACTURING
              </div>
              <h3>
                Inline scratch detection on hot-rolled steel strip.<br />
                <span>Reducing manual inspection effort with Orbit Image Segmentation.</span>
              </h3>
            </div>
            <p>
              A leading mid-sized steel manufacturer deployed FuMind Orbit across three 24/7 rolling lines
              to catch subtle surface defects at line speed using existing line cameras without new hardware.
            </p>
          </div>

          <div className="orbit-doc-case-grid">
            {/* Box 1: Client Snapshot & Challenge */}
            <div className="orbit-doc-card">
              <div className="orbit-doc-card-badge">CLIENT SNAPSHOT &amp; CHALLENGE</div>
              <h4>Hot-Rolled Steel Strip Manufacturing</h4>
              <p className="orbit-doc-lead">
                A leading mid-sized steel manufacturer produces hot-rolled steel strip for automotive and construction customers,
                running three rolling lines around the clock with a quality team covering surface-defect screening across all shifts.
              </p>
              <div className="orbit-doc-list">
                <div className="orbit-doc-item">
                  <span className="orbit-doc-bullet" />
                  <div>
                    <strong>Subtle low-contrast defects:</strong> Hairline scratches, inclusions, and surface patches were visually similar to benign surface texture and easily missed during manual inspection.
                  </div>
                </div>
                <div className="orbit-doc-item">
                  <span className="orbit-doc-bullet" />
                  <div>
                    <strong>Line speed &amp; fatigue variance:</strong> Manual inspection could not keep pace with line speed, while over-cautious inspectors drove up scrap and rework from false rejects.
                  </div>
                </div>
              </div>
            </div>

            {/* Box 2: Requirements & Orbit Solution */}
            <div className="orbit-doc-card">
              <div className="orbit-doc-card-badge">THE FUMIND ORBIT SOLUTION</div>
              <h4>Four-Step Implementation Flow</h4>
              <p className="orbit-doc-lead">
                By uploading a few steel surface images and following guided annotation, a personalized AI vision model was generated and deployed directly to return an API endpoint:
              </p>
              <div className="orbit-doc-steps">
                <div className="orbit-doc-step">
                  <span className="orbit-step-index">1</span>
                  <span><strong>Ingest raw surface images</strong> directly from existing line cameras, no hardware changes.</span>
                </div>
                <div className="orbit-doc-step">
                  <span className="orbit-step-index">2</span>
                  <span><strong>Localize candidate defect regions</strong> and generate pixel-level segmentation masks.</span>
                </div>
                <div className="orbit-doc-step">
                  <span className="orbit-step-index">3</span>
                  <span><strong>Classify defect types</strong> (scratch / inclusion / patch) and score severity.</span>
                </div>
                <div className="orbit-doc-step">
                  <span className="orbit-step-index">4</span>
                  <span><strong>Return structured results via API</strong> for line-side pass/fail decisions and QA dashboards.</span>
                </div>
              </div>
            </div>

            {/* Box 3: Validated Industry Results */}
            <div className="orbit-doc-card highlight">
              <div className="orbit-doc-card-badge is-cyan">VALIDATED RESULTS</div>
              <h4>80% Reduction in Manual Effort</h4>
              <p className="orbit-doc-lead">
                The initial rollout successfully validated the solution's effectiveness, deploying directly into the plant's operational workflow:
              </p>
              <div className="orbit-doc-kpis">
                <div className="orbit-doc-kpi">
                  <strong>~80%</strong>
                  <span>Anticipated reduction in manual inspection effort</span>
                </div>
                <div className="orbit-doc-kpi">
                  <strong>Zero</strong>
                  <span>Hardware replacements (uses existing line cameras)</span>
                </div>
                <div className="orbit-doc-kpi">
                  <strong>Line-Side</strong>
                  <span>Automated inspection integrated via REST API</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FuMind Edge: Four-Stage Architecture & Verification (Directly from Edge Documentation Version 1.0) */}
      {baseProduct.id === 'edgeiot' && (
        <>
          {/* Section 1: End-to-End System Architecture (Part 01, Pages 3-5) */}
          <section className="product-case-study-section" id="architecture">
            <div className="product-grid-heading">
              <div>
                <div className="eyebrow">
                  <span className="status" /> SYSTEM ARCHITECTURE // FOUR-STAGE DATA PIPELINE
                </div>
                <h3>
                  Data moves in one direction through four stages.<br />
                  <span>Physical vibration sensing to predictive web dashboard.</span>
                </h3>
              </div>
              <p>
                FuMind Edge implements a unidirectional 4-stage data pipeline with dual-token least-privilege security isolation—ensuring write paths (gateway) and read paths (dashboard) remain completely segregated.
              </p>
            </div>

            <div className="orbit-doc-case-grid">
              {/* Box 1: Stage 1 — Sensing Nodes */}
              <div className="orbit-doc-card">
                <div className="orbit-doc-card-badge">STAGE 01 // SENSE</div>
                <h4>Raspberry Pi Zero W Sensing Units</h4>
                <p className="orbit-doc-lead">
                  Low-cost commodity sensing units mounted directly on equipment bearing housings and drive assemblies to sample telemetry:
                </p>
                <div className="orbit-doc-list">
                  <div className="orbit-doc-item">
                    <span className="orbit-doc-bullet" />
                    <div>
                      <strong>ADXL345 3-Axis Accelerometer:</strong> Continuous vibration measurement stored as fields x, y, z with Magnitude and RMS channels in m/s².
                    </div>
                  </div>
                  <div className="orbit-doc-item">
                    <span className="orbit-doc-bullet" />
                    <div>
                      <strong>DS18B20 Temperature Sensor:</strong> High-precision contact thermal probe stored as field value in °C.
                    </div>
                  </div>
                  <div className="orbit-doc-item">
                    <span className="orbit-doc-bullet" />
                    <div>
                      <strong>Pi Camera Module v2:</strong> Optical inspection feed on EDGE-01 (1080p @ 30 FPS, RTSP ready).
                    </div>
                  </div>
                  <div className="orbit-doc-item">
                    <span className="orbit-doc-bullet" />
                    <div>
                      <strong>Headless &amp; Auto-Boot:</strong> Configured to auto-start on boot with remote virtual desktop maintenance.
                    </div>
                  </div>
                </div>
              </div>

              {/* Box 2: Stage 2 & 3 — Gateway Aggregation & InfluxDB Storage */}
              <div className="orbit-doc-card">
                <div className="orbit-doc-card-badge">STAGE 02 &amp; 03 // AGGREGATE &amp; STORE</div>
                <h4>Pi 4B Gateway &amp; InfluxDB Pipeline</h4>
                <p className="orbit-doc-lead">
                  Central aggregation and secure time-series storage using write-only credentials to guarantee data integrity:
                </p>
                <div className="orbit-doc-steps">
                  <div className="orbit-doc-step">
                    <span className="orbit-step-index">1</span>
                    <span><strong>MQTT Ingestion:</strong> Sensing nodes publish readings over MQTT to the Raspberry Pi 4B gateway.</span>
                  </div>
                  <div className="orbit-doc-step">
                    <span className="orbit-step-index">2</span>
                    <span><strong>Isolated Write Token:</strong> Gateway commits readings to InfluxDB using a write-only credential (cannot read or delete).</span>
                  </div>
                  <div className="orbit-doc-step">
                    <span className="orbit-step-index">3</span>
                    <span><strong>edge_iot_data Bucket:</strong> Tagged by measurement (EDGE-01, EDGE-02), sensor, and sensor_id.</span>
                  </div>
                  <div className="orbit-doc-step">
                    <span className="orbit-step-index">4</span>
                    <span><strong>0.22s Query Latency:</strong> Verified mean query response time across 1-minute time windows.</span>
                  </div>
                </div>
              </div>

              {/* Box 3: Stage 4 — Live Monitoring & SARIMA Forecast */}
              <div className="orbit-doc-card highlight">
                <div className="orbit-doc-card-badge is-cyan">STAGE 04 // PREDICT &amp; VISUALISE</div>
                <h4>SARIMA Predictive Forecasting</h4>
                <p className="orbit-doc-lead">
                  The web dashboard queries InfluxDB via an isolated read-only token and renders live telemetry alongside statistical forecasts:
                </p>
                <div className="orbit-doc-kpis">
                  <div className="orbit-doc-kpi">
                    <strong>Now + 3m</strong>
                    <span>Server-side SARIMA predictive forecast horizon</span>
                  </div>
                  <div className="orbit-doc-kpi">
                    <strong>89%</strong>
                    <span>Model confidence score in live production verification</span>
                  </div>
                  <div className="orbit-doc-kpi">
                    <strong>1.4s</strong>
                    <span>Continuous stream packet cadence (1 packet / 1.4s)</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Alert Model, Configurable Thresholds & Verification (Part 03 & 04) */}
          <section className="product-edge-specs-section" id="hardware-specs">
            <div className="product-grid-heading">
              <div>
                <div className="eyebrow">
                  <span className="status" /> VERIFIED HARDWARE &amp; ALERT MODEL
                </div>
                <h3>
                  Adjustable alert thresholds &amp; verified hardware.<br />
                  <span>Empirical testing with zero spreadsheet exports.</span>
                </h3>
              </div>
              <p>
                Readings are continuously evaluated against user-adjustable Warning and Critical limits. Tested end-to-end using both simulated edge data (Mock Mode) and live InfluxDB telemetry streams.
              </p>
            </div>

            <div className="edge-doc-dual-grid">
              {/* Alert Model Card */}
              <div className="orbit-doc-card">
                <div className="orbit-doc-card-badge">PART 03 // 3-TIER ALERT MODEL</div>
                <h4>Dynamic Multi-State Threshold Logic</h4>
                <p className="orbit-doc-lead">
                  Configuring thresholds directly from the dashboard updates the condition card and alarm lines in real time:
                </p>
                <div className="edge-alert-table">
                  <div className="edge-alert-row is-normal">
                    <div className="edge-alert-state">Normal</div>
                    <div className="edge-alert-desc">
                      Reading below Warning threshold. Sensor card Active; condition state reads <strong>Normal</strong> with green "Safe Operating Range" bar; Health State: <strong>Optimal Operation (94/100)</strong>.
                    </div>
                  </div>
                  <div className="edge-alert-row is-warning">
                    <div className="edge-alert-state">Warning</div>
                    <div className="edge-alert-desc">
                      Reading crosses Warning limit (Default: 3.5 m/s² Mag, 25 °C Temp). Amber attention badge appears; Health State: <strong>Attention Recommended (68/100)</strong>.
                    </div>
                  </div>
                  <div className="edge-alert-row is-critical">
                    <div className="edge-alert-state">Critical</div>
                    <div className="edge-alert-desc">
                      Reading crosses Critical limit (Default: 4.0 m/s² Mag, 40 °C Temp). Sensor card turns red; condition state reads <strong>Critical Limit Exceeded</strong>; written to Activity Log as CRITICAL event.
                    </div>
                  </div>
                </div>
                <div className="edge-threshold-test-note">
                  <strong>Empirical Threshold Test (Figure 11):</strong> Thresholds were raised to Warning 7 m/s² and Critical 10 m/s². The graph lines, legend, and condition card immediately updated, and the oscillating signal (~10 m/s²) crossed the new Critical line.
                </div>
              </div>

              {/* Hardware Registry & End-to-End Verification Table */}
              <div className="orbit-doc-card highlight">
                <div className="orbit-doc-card-badge is-cyan">PART 04 // EMPIRICAL VERIFICATION</div>
                <h4>Component Registry &amp; Test Matrix</h4>
                <p className="orbit-doc-lead">
                  Fully verified hardware bill of materials and end-to-end data flow validation from the FuMind Edge lab testing:
                </p>
                <div className="edge-hw-table">
                  <div className="edge-hw-row header">
                    <span>Component</span>
                    <span>Role</span>
                    <span>Verified System Details</span>
                  </div>
                  <div className="edge-hw-row">
                    <strong>Raspberry Pi Zero W</strong>
                    <span>Sensing Node</span>
                    <span>EDGE-01 (3 devices), EDGE-02 (2 sensors). MQTT publisher.</span>
                  </div>
                  <div className="edge-hw-row">
                    <strong>ADXL345</strong>
                    <span>Accelerometer</span>
                    <span>3-axis vibration (x, y, z fields; Magnitude &amp; RMS in m/s²).</span>
                  </div>
                  <div className="edge-hw-row">
                    <strong>DS18B20</strong>
                    <span>Thermal Sensor</span>
                    <span>Digital temperature probe stored as field value in °C.</span>
                  </div>
                  <div className="edge-hw-row">
                    <strong>Pi Camera Module v2</strong>
                    <span>Optical Vision</span>
                    <span>1080p @ 30 FPS, RTSP ready on EDGE-01 node.</span>
                  </div>
                  <div className="edge-hw-row">
                    <strong>Raspberry Pi 4B</strong>
                    <span>Edge Gateway</span>
                    <span>Main broker aggregating node streams; InfluxDB Write Token.</span>
                  </div>
                  <div className="edge-hw-row">
                    <strong>InfluxDB Bucket</strong>
                    <span>Time-Series Store</span>
                    <span>edge_iot_data bucket; verified 0.22s query latency.</span>
                  </div>
                </div>

                <div className="edge-check-list">
                  <div className="edge-check-item">
                    <Check size={13} className="edge-check-icon" />
                    <span>Accelerometer &amp; temperature reach InfluxDB without packet loss (0.22s return)</span>
                  </div>
                  <div className="edge-check-item">
                    <Check size={13} className="edge-check-icon" />
                    <span>Dashboard queries InfluxDB with read-only token (dual-token least-privilege security)</span>
                  </div>
                  <div className="edge-check-item">
                    <Check size={13} className="edge-check-icon" />
                    <span>SARIMA forecast projects 3 minutes ahead with 89% model confidence</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Fusion Integration Callout (Omitted for Orbit and EdgeIoT as Fusion is not part of their documented specification) */}
      {baseProduct.id !== 'orbit' && baseProduct.id !== 'edgeiot' && (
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
      )}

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
