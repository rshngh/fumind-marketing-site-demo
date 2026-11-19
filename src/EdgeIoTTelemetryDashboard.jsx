import React, { useState } from 'react';
import {
  Activity,
  Thermometer,
  Camera,
  Radio,
  Sliders,
  CheckCircle,
  AlertTriangle,
  Clock,
  Cpu,
  Layers,
  ArrowRight,
} from 'lucide-react';
import './edge-iot-dashboard.css';

/**
 * EdgeIoTTelemetryDashboard
 * 
 * Verbatim interactive presentation of FuMind Edge's Live Monitoring Dashboard,
 * directly grounded in Figures 4–9 and Parts 02 & 03 of Version 1.0 documentation.
 */
export default function EdgeIoTTelemetryDashboard() {
  const [selectedNode, setSelectedNode] = useState('EDGE-01');
  const [activeChannel, setActiveChannel] = useState('MAGNITUDE');
  const [activeWindow, setActiveWindow] = useState('15m');
  const [activeMode, setActiveMode] = useState('influx'); // 'mock' or 'influx'
  const [filter, setFilter] = useState('all');

  const nodes = [
    {
      id: 'EDGE-01',
      name: 'Structural Monitoring Node 01',
      gateway: 'Raspberry Pi 4B',
      ip: '192.168.1.101',
      firmware: 'v2.4.1-edge',
      sensors: '3 Sensors',
      status: 'Online',
      lastSeen: 'Now',
    },
    {
      id: 'EDGE-02',
      name: 'Structural Monitoring Node 02',
      gateway: 'Raspberry Pi 4B',
      ip: '192.168.1.102',
      firmware: 'v2.4.1-edge',
      sensors: '2 Sensors',
      status: 'Online',
      lastSeen: 'Now',
    },
    {
      id: 'EDGE-03',
      name: 'Conveyor Drive Node 03',
      gateway: 'Raspberry Pi 4B',
      ip: '192.168.1.103',
      firmware: 'v2.4.0-edge',
      sensors: '2 Sensors',
      status: 'Offline',
      lastSeen: '18 min ago',
    },
  ];

  const filteredNodes = nodes.filter((n) => {
    if (filter === 'online') return n.status === 'Online';
    if (filter === 'offline') return n.status === 'Offline';
    return true;
  });

  const currentNode = nodes.find((n) => n.id === selectedNode) || nodes[0];

  return (
    <section className="edge-dash-section" id="live-dashboard">
      <div className="product-grid-heading">
        <div>
          <div className="eyebrow">
            <span className="status" /> LIVE MONITORING DASHBOARD // PARTS 02 &amp; 03
          </div>
          <h3>
            Multi-node registry &amp; live telemetry stream.<br />
            <span>Interactive telemetry evaluation with server-side SARIMA forecasting.</span>
          </h3>
        </div>
        <p>
          A web dashboard that fetches stored telemetry from InfluxDB and presents node status, sensor readings, KPI cards, rolling telemetry waveforms, and predictive health forecasts.
        </p>
      </div>

      <div className="edge-dash-frame">
        {/* Top Control Bar */}
        <div className="edge-dash-header">
          <div className="edge-dash-breadcrumb">
            <span className="edge-dash-tag">EDGEIOT // HARDWARE NODES</span>
            <span>Node monitoring &amp; telemetry</span>
          </div>

          <div className="edge-dash-mode-toggles">
            <button
              type="button"
              className={`edge-dash-mode-btn ${activeMode === 'mock' ? 'active' : ''}`}
              onClick={() => setActiveMode('mock')}
            >
              Mock Mode
            </button>
            <button
              type="button"
              className={`edge-dash-mode-btn ${activeMode === 'influx' ? 'active' : ''}`}
              onClick={() => setActiveMode('influx')}
            >
              <span className="edge-mode-live-dot" />
              Live InfluxDB API
            </button>
          </div>
        </div>

        {/* Dashboard Main Grid: Left Node List, Right Telemetry Pane */}
        <div className="edge-dash-grid">
          {/* Left Sidebar: Node Registry (Figure 4) */}
          <aside className="edge-dash-sidebar">
            <div className="edge-sidebar-title">
              <strong>Edge nodes</strong>
              <small>3 registered hardware nodes</small>
            </div>

            {/* Filter Pills */}
            <div className="edge-filter-row">
              <button
                type="button"
                className={`edge-filter-pill ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All <span>3</span>
              </button>
              <button
                type="button"
                className={`edge-filter-pill ${filter === 'online' ? 'active' : ''}`}
                onClick={() => setFilter('online')}
              >
                Online <span>2</span>
              </button>
              <button
                type="button"
                className={`edge-filter-pill ${filter === 'offline' ? 'active' : ''}`}
                onClick={() => setFilter('offline')}
              >
                Offline <span>1</span>
              </button>
            </div>

            {/* Node Items */}
            <div className="edge-node-list">
              {filteredNodes.map((node) => {
                const isSelected = node.id === selectedNode;
                const isOnline = node.status === 'Online';
                return (
                  <div
                    key={node.id}
                    className={`edge-node-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedNode(node.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setSelectedNode(node.id);
                    }}
                  >
                    <div className="edge-node-icon">
                      <Cpu size={15} />
                    </div>
                    <div className="edge-node-info">
                      <strong>{node.name}</strong>
                      <div className="edge-node-meta">
                        <span className="edge-node-id">{node.id}</span>
                        <span>{node.sensors}</span>
                      </div>
                    </div>
                    <div className="edge-node-status">
                      <span className={`status-dot ${isOnline ? 'online' : 'offline'}`} />
                      <small>{node.status === 'Online' ? 'Online Now' : node.lastSeen}</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right Main Telemetry View (Figures 5, 6, 7, 8) */}
          <main className="edge-dash-main">
            {/* Active Node Banner */}
            <div className="edge-node-banner">
              <div>
                <span className="edge-node-pill">{currentNode.id}</span>
                <h4>{currentNode.name}</h4>
                <div className="edge-node-specs">
                  <span>Gateway: {currentNode.gateway}</span>
                  <span>IP: {currentNode.ip}</span>
                  <span>Firmware: {currentNode.firmware}</span>
                </div>
              </div>
              <div className="edge-banner-badge">
                <span className="status-dot online" />
                <span>{currentNode.status} Updated Now</span>
              </div>
            </div>

            {/* Connected Sensors Row (Figure 6) */}
            <div className="edge-sensor-cards">
              <div className="edge-sensor-card active">
                <div className="sensor-card-top">
                  <span className="sensor-icon">
                    <Activity size={14} />
                  </span>
                  <span className="sensor-badge is-active">Active</span>
                </div>
                <strong>ADXL345</strong>
                <span className="sensor-label">Accelerometer (Magnitude)</span>
                <div className="sensor-val">
                  1.77 <span>m/s²</span>
                </div>
              </div>

              <div className="edge-sensor-card active">
                <div className="sensor-card-top">
                  <span className="sensor-icon">
                    <Thermometer size={14} />
                  </span>
                  <span className="sensor-badge is-active">Active</span>
                </div>
                <strong>DS18B20</strong>
                <span className="sensor-label">Temperature</span>
                <div className="sensor-val">
                  31.40 <span>°C</span>
                </div>
              </div>

              <div className="edge-sensor-card active">
                <div className="sensor-card-top">
                  <span className="sensor-icon">
                    <Camera size={14} />
                  </span>
                  <span className="sensor-badge is-active">Active</span>
                </div>
                <strong>Pi Camera Module v2</strong>
                <span className="sensor-label">Optical Vision</span>
                <div className="sensor-val is-text">
                  1080p @ 30 FPS <span>RTSP ready</span>
                </div>
              </div>
            </div>

            {/* 4 KPI Cards (Figure 6) */}
            <div className="edge-kpi-row">
              <div className="edge-kpi-card">
                <span className="kpi-label">Current reading</span>
                <div className="kpi-main">
                  <strong>1.77</strong>
                  <small>m/s²</small>
                  <span className="kpi-change">+0.3%</span>
                </div>
                <div className="kpi-sparkline" />
              </div>

              <div className="edge-kpi-card">
                <span className="kpi-label">Window average</span>
                <div className="kpi-main">
                  <strong>2.54</strong>
                  <small>m/s²</small>
                </div>
                <span className="kpi-sub">15m Window Mean</span>
              </div>

              <div className="edge-kpi-card">
                <span className="kpi-label">Maximum peak</span>
                <div className="kpi-main">
                  <strong className="is-cyan">10.21</strong>
                  <small>m/s²</small>
                </div>
                <span className="kpi-sub">Highest in window</span>
              </div>

              <div className="edge-kpi-card">
                <span className="kpi-label">Condition state</span>
                <div className="kpi-main">
                  <strong className="is-green">Normal</strong>
                </div>
                <div className="kpi-status-bar">
                  <div className="kpi-bar-fill" />
                  <span>Safe Operating Range (Limit: 3.5 m/s²)</span>
                </div>
              </div>
            </div>

            {/* Live Telemetry Stream with SARIMA Forecast (Figure 7) */}
            <div className="edge-stream-container">
              <div className="edge-stream-controls">
                <div>
                  <span className="stream-title">LIVE TELEMETRY STREAM</span>
                  <strong>ADXL345 Telemetry</strong>
                  <span className="stream-channel-badge">{activeChannel}</span>
                </div>

                <div className="stream-btn-group">
                  {['15m', '1h', '6h', '24h'].map((w) => (
                    <button
                      key={w}
                      type="button"
                      className={`stream-window-btn ${activeWindow === w ? 'active' : ''}`}
                      onClick={() => setActiveWindow(w)}
                    >
                      {w}
                    </button>
                  ))}
                  <div className="stream-threshold-indicator">
                    <Sliders size={12} />
                    <span>Set Threshold: Warning 3.5 · Critical 4.0 m/s²</span>
                  </div>
                </div>
              </div>

              {/* Channel Selector Row */}
              <div className="edge-channel-pills">
                <span className="channel-lead">Channel:</span>
                {['X', 'Y', 'Z', 'MAGNITUDE', 'RMS'].map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    className={`edge-ch-btn ${activeChannel === ch ? 'active' : ''}`}
                    onClick={() => setActiveChannel(ch)}
                  >
                    {ch}
                  </button>
                ))}
                <span className="channel-note">Displaying one channel to keep stream clear</span>
              </div>

              {/* Stream Visual Waveform with SARIMA projection */}
              <div className="edge-waveform-wrap">
                <svg viewBox="0 0 760 160" className="edge-stream-svg" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="streamBand" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="rgba(167, 139, 250, 0.28)" />
                      <stop offset="100%" stopColor="rgba(167, 139, 250, 0.05)" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Threshold Lines (Doc Figure 7) */}
                  <line x1="0" y1="75" x2="760" y2="75" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
                  <line x1="0" y1="52" x2="760" y2="52" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />

                  <text x="660" y="71" fill="#f59e0b" fontSize="9" fontFamily="monospace">
                    Warning: 3.5 m/s²
                  </text>
                  <text x="660" y="48" fill="#ef4444" fontSize="9" fontFamily="monospace">
                    Critical: 4.0 m/s²
                  </text>

                  {/* Vertical "Now" Marker */}
                  <line x1="560" y1="10" x2="560" y2="145" stroke="#52c8f2" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />
                  <text x="540" y="152" fill="#8da4b4" fontSize="9" fontFamily="monospace">-15m</text>
                  <text x="548" y="24" fill="#52c8f2" fontSize="10" fontFamily="monospace" fontWeight="700">Now</text>
                  <text x="545" y="24" fill="#a78bfa" fontSize="10" fontFamily="monospace" fontWeight="700">Predictive Horizon</text>

                  {/* Telemetry Stream Waveform */}
                  <path
                    d="M 0 115 Q 40 118 70 112 T 140 108 T 210 116 T 280 110 T 350 114 T 420 108 T 490 115 T 560 110"
                    fill="none"
                    stroke="#52c8f2"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Shaded Confidence Band for SARIMA (89% Confidence) */}
                  <polygon
                    points="560,110 600,102 640,96 680,100 720,105 760,108 760,126 720,123 680,120 640,118 600,120 560,110"
                    fill="url(#streamBand)"
                  />

                  {/* Purple Dashed SARIMA Forecast Line */}
                  <path
                    d="M 560 110 Q 610 100 660 102 T 760 112"
                    fill="none"
                    stroke="#a78bfa"
                    strokeWidth="2.2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Stream Legend */}
                <div className="stream-legend-bar">
                  <div className="legend-item">
                    <span className="legend-dot cyan" />
                    <span>Sensor Telemetry ({activeChannel})</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot amber" />
                    <span>Warning: 3.5 m/s²</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot red" />
                    <span>Critical: 4 m/s²</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot purple" />
                    <strong>Predictive Forecast (Early-Warning Horizon)</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Forecast & Edge Activity Log Row (Figures 8 & 9) */}
            <div className="edge-bottom-insights">
              {/* Predictive Insight Card (Figure 8) */}
              <div className="edge-insight-card">
                <div className="insight-card-header">
                  <CheckCircle size={14} className="is-green" />
                  <span>PREDICTIVE INSIGHT // HEALTH FORECAST</span>
                </div>

                <div className="insight-ring-wrap">
                  <div className="insight-score-circle">
                    <strong>94</strong>
                    <small>/100</small>
                  </div>
                  <div className="insight-score-text">
                    <span className="service-health-tag">Optimal Operation</span>
                    <p>ADXL345 (MAGNITUDE) telemetry is operating well within configured nominal thresholds.</p>
                  </div>
                </div>

                <div className="insight-confidence-bar">
                  <div className="conf-label">
                    <span>Model confidence</span>
                    <strong>89%</strong>
                  </div>
                  <div className="conf-track">
                    <div className="conf-fill" style={{ width: '89%' }} />
                  </div>
                </div>
              </div>

              {/* Recent Node Activity Log (Figure 9) */}
              <div className="edge-activity-log">
                <div className="activity-log-header">
                  <span>EDGE STREAM // RECENT NODE ACTIVITY</span>
                  <div className="packet-cadence-badge">
                    <Radio size={12} />
                    <span>1 packet / 1.4 sec</span>
                  </div>
                </div>

                <div className="activity-table">
                  <div className="activity-row header">
                    <span>TIME</span>
                    <span>EVENT</span>
                    <span>DETAIL</span>
                    <span>VALUE</span>
                  </div>
                  <div className="activity-row">
                    <span className="time">00:45:11</span>
                    <span className="event amber">● Threshold</span>
                    <span className="detail">CRITICAL: ADXL345 crossed limit (4 m/s²)</span>
                    <strong className="val">9.83 m/s²</strong>
                  </div>
                  <div className="activity-row">
                    <span className="time">00:45:10</span>
                    <span className="event amber">● Threshold</span>
                    <span className="detail">CRITICAL: ADXL345 crossed limit (4 m/s²)</span>
                    <strong className="val">10.21 m/s²</strong>
                  </div>
                  <div className="activity-row">
                    <span className="time">00:45:09</span>
                    <span className="event amber">● Threshold</span>
                    <span className="detail">CRITICAL: ADXL345 crossed limit (4 m/s²)</span>
                    <strong className="val">10.20 m/s²</strong>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
