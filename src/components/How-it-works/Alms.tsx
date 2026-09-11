import { useEffect, useRef, useState } from 'react';
import {
  FaMicrochip,
  FaFan,
  FaDroplet,
  FaGears,
  FaLightbulb,
  FaWifi,
  FaPlug,
  FaPlay,
  FaPause,
  FaArrowRotateLeft,
} from 'react-icons/fa6';

/**
 * Automated Load Management System — battery level is continuously
 * monitored; as it falls, a priority controller automatically sheds
 * heavy/non-essential loads while keeping critical loads powered.
 *
 * Fully self-contained: no shared geometry/icon helpers, no shared
 * styling. Partial: _how-it-works-alms.scss
 *
 * The battery-drain / load-shed cycle is driven entirely by synced CSS
 * animation timing (same duration across elements, phase-shifted with
 * animation-delay) rather than JS state, so it loops smoothly on its own.
 */

type NodeId = 'battery' | 'controller' | 'heavy' | 'critical';

const CONTENT: Record<NodeId, { label: string; desc: string }> = {
  battery: {
    label: 'Battery Level Monitor',
    desc: 'ALMS continuously monitors available battery capacity in real time, watching for the moment it drops toward a critical point.',
  },
  controller: {
    label: 'Priority Controller',
    desc: 'Based on the current battery level and predefined priority settings, the controller decides which loads should stay powered and which should be switched off.',
  },
  heavy: {
    label: 'Non-Essential / Heavy Loads',
    desc: 'Heavy or lower-priority appliances — like air conditioners, water heaters and pumps — are automatically switched off as battery levels fall, before they can drain the battery further.',
  },
  critical: {
    label: 'Critical Loads',
    desc: 'Essential appliances stay powered throughout, protected from being cut off so the things that matter most keep running during an outage.',
  },
};

const SPEC_BADGES = [
  { label: 'Battery Life Benefit', value: 'Up to 20%' },
  { label: 'System Types', value: 'AC & DC' },
  { label: 'Control Method', value: 'Battery-Level Based' },
];

const PROCESS_STEPS = [
  {
    code: '01',
    title: 'Monitor',
    desc: 'Continuously tracks available battery capacity in real time.',
  },
  {
    code: '02',
    title: 'Decide',
    desc: 'Compares the current battery level against predefined load priorities to determine what should stay on.',
  },
  {
    code: '03',
    title: 'Shed & Protect',
    desc: 'Automatically switches off heavy, non-essential loads while keeping critical loads powered.',
  },
];

const HEAVY_LOADS = [
  { id: 'ac', label: 'Air Conditioner', icon: FaFan },
  { id: 'heater', label: 'Water Heater', icon: FaDroplet },
  { id: 'pump', label: 'Pump', icon: FaGears },
];

const CRITICAL_LOADS = [
  { id: 'lights', label: 'Lighting', icon: FaLightbulb },
  { id: 'comms', label: 'Comms / Security', icon: FaWifi },
  { id: 'essentials', label: 'Essential Electronics', icon: FaPlug },
];

export default function AlmsHowItWorks() {
  const [activeNode, setActiveNode] = useState<NodeId | null>(null);
  const [playing, setPlaying] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    try {
      if (playing) svg.unpauseAnimations();
      else svg.pauseAnimations();
    } catch {
      /* SMIL animation control unsupported in this browser; visuals still render */
    }
  }, [playing]);

  return (
    <div className={`alms-how-it-works ${playing ? '' : 'is-paused'}`}>
      <div className="alms-bg-grid" />

      <div className="alms-header">
        <div className="alms-title-group">
          <div className="alms-eyebrow">
            <span className="alms-live-dot" />
            Live Apparatus
          </div>
          <div className="alms-title">Priority-Based Load Control</div>
          <div className="alms-subtitle">
            As battery level falls, the controller automatically sheds heavy, non-essential loads first — protecting critical loads and extending battery life.
          </div>
        </div>
        <div className="alms-controls">
          <button
            type="button"
            className={`alms-toggle-btn ${playing ? 'active' : 'paused'}`}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
            {playing ? 'Live' : 'Paused'}
          </button>
          <button
            type="button"
            className="alms-reset-btn"
            onClick={() => setActiveNode(null)}
            aria-label="Show overview"
            title="Show overview"
          >
            <FaArrowRotateLeft size={12} />
          </button>
        </div>
      </div>

      <div className="alms-badge-row">
        {SPEC_BADGES.map((b) => (
          <div key={b.label} className="alms-badge">
            <span className="alms-badge-value">{b.value}</span>
            <span className="alms-badge-label">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="alms-stage-grid">
        <div className="alms-canvas">
          <svg ref={svgRef} className="alms-svg" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">
            {/* ---- Signal lines: battery → controller → loads ---- */}
            <path id="almsReadPath" d="M140,200 C 190,200 210,200 260,200" className="alms-signal-line" />
            {[0, 0.5].map((offset) => (
              <circle key={offset} r="3" className="alms-signal-particle">
                <animateMotion dur="2.2s" begin={`${offset * -2.2}s`} repeatCount="indefinite">
                  <mpath href="#almsReadPath" />
                </animateMotion>
              </circle>
            ))}

            <path id="almsHeavyCtrlPath" d="M380,180 C 420,140 440,120 480,120" className="alms-signal-line" />
            {[0, 0.5].map((offset) => (
              <circle key={offset} r="3" className="alms-signal-particle heavy">
                <animateMotion dur="2.4s" begin={`${offset * -2.4}s`} repeatCount="indefinite">
                  <mpath href="#almsHeavyCtrlPath" />
                </animateMotion>
              </circle>
            ))}

            <path id="almsCriticalCtrlPath" d="M380,220 C 420,260 440,280 480,280" className="alms-signal-line" />
            {[0, 0.5].map((offset) => (
              <circle key={offset} r="3" className="alms-signal-particle critical">
                <animateMotion dur="2.4s" begin={`${offset * -2.4}s`} repeatCount="indefinite">
                  <mpath href="#almsCriticalCtrlPath" />
                </animateMotion>
              </circle>
            ))}
          </svg>

          {/* ---- Battery ---- */}
          <div className="alms-battery">
            <span className="alms-battery-nub" />
            <div className="alms-battery-shell">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`alms-batt-segment seg-${i}`} />
              ))}
            </div>
          </div>

          {/* ---- Controller ---- */}
          <div className="alms-controller">
            <span className="alms-controller-ring" />
            <span className="alms-controller-icon">
              <FaMicrochip size={22} />
            </span>
          </div>

          {/* ---- Heavy / non-essential loads ---- */}
          <div className="alms-load-cluster heavy">
            {HEAVY_LOADS.map((l) => {
              const Icon = l.icon;
              return (
                <span key={l.id} className="alms-load-icon heavy" title={l.label}>
                  <Icon size={14} />
                </span>
              );
            })}
          </div>

          {/* ---- Critical loads ---- */}
          <div className="alms-load-cluster critical">
            {CRITICAL_LOADS.map((l) => {
              const Icon = l.icon;
              return (
                <span key={l.id} className="alms-load-icon critical" title={l.label}>
                  <Icon size={14} />
                </span>
              );
            })}
          </div>

          <button
            type="button"
            className={`alms-hit battery ${activeNode === 'battery' ? 'selected' : ''}`}
            style={{ left: '6%', top: '30%', width: '12%', height: '40%' }}
            onClick={() => setActiveNode(activeNode === 'battery' ? null : 'battery')}
            aria-label={CONTENT.battery.label}
          />
          <button
            type="button"
            className={`alms-hit controller ${activeNode === 'controller' ? 'selected' : ''}`}
            style={{ left: '41.4%', top: '36%', width: '14.3%', height: '28%' }}
            onClick={() => setActiveNode(activeNode === 'controller' ? null : 'controller')}
            aria-label={CONTENT.controller.label}
          />
          <button
            type="button"
            className={`alms-hit heavy ${activeNode === 'heavy' ? 'selected' : ''}`}
            style={{ left: '68.6%', top: '18%', width: '25.7%', height: '20%' }}
            onClick={() => setActiveNode(activeNode === 'heavy' ? null : 'heavy')}
            aria-label={CONTENT.heavy.label}
          />
          <button
            type="button"
            className={`alms-hit critical ${activeNode === 'critical' ? 'selected' : ''}`}
            style={{ left: '68.6%', top: '62%', width: '25.7%', height: '20%' }}
            onClick={() => setActiveNode(activeNode === 'critical' ? null : 'critical')}
            aria-label={CONTENT.critical.label}
          />

          <div className="alms-canvas-labels">
            <span className="alms-label battery-label">Battery</span>
            <span className="alms-label controller-label">Priority Controller</span>
            <span className="alms-label heavy-label">Heavy Loads</span>
            <span className="alms-label critical-label">Critical Loads</span>
          </div>

          <div className="alms-canvas-footer">
            <span>Automatic, no manual switching</span>
            <span className="status-active">● Battery-Protective Operation</span>
          </div>
        </div>

        <div className="alms-inspector">
          <div className="alms-inspector-header">
            <span className="alms-inspector-tag">◆ Inspector</span>
            <span className="alms-node-badge">{activeNode ? activeNode.toUpperCase() : 'ALL'}</span>
          </div>
          <div className="alms-inspector-body">
            <div className="alms-inspector-title">
              {activeNode ? CONTENT[activeNode].label : 'Priority-Based Load Control'}
            </div>
            <span className="alms-inspector-metric">4-Stage Apparatus</span>
            <div className="alms-inspector-desc">
              {activeNode
                ? CONTENT[activeNode].desc
                : 'As battery level falls, the priority controller automatically sheds heavy, non-essential loads first — protecting critical loads and extending battery life by up to 20%.'}
            </div>
          </div>
          <div className="alms-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>AC & DC Compatible</span>
          </div>
        </div>
      </div>

      <div className="alms-steps-row">
        {PROCESS_STEPS.map((step) => (
          <div key={step.code} className="alms-step-card">
            <span className="alms-step-code">{step.code}</span>
            <h4 className="alms-step-title">{step.title}</h4>
            <p className="alms-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="alms-flow-banner">
        <div className="alms-flow-icon-box">
          <FaMicrochip size={14} />
        </div>
        <div className="alms-flow-text-group">
          <span className="alms-flow-title">Control Sequence</span>
          <span className="alms-flow-sequence">
            Battery Level Monitored → Priority Controller Evaluates → Heavy Loads Shed First → Critical Loads Protected → Battery Life Extended
          </span>
        </div>
      </div>
    </div>
  );
}
