import { useEffect, useRef, useState } from 'react';
import { FaBolt, FaPlay, FaPause, FaArrowRotateLeft, FaArrowRight } from 'react-icons/fa6';
import { ICONS, type IconKey } from './Icons';
import { processPath } from './Geometry';

/**
 * Energy Efficiency Systems — a left-to-right process row (forecast,
 * central hub AI, excess-solar dispatch, home automation).
 */

interface Step {
  id: string;
  label: string;
  code: string;
  icon: IconKey;
  desc: string;
}

const STEPS: Step[] = [
  {
    id: 'forecast',
    label: 'Weather Forecast',
    code: 'INPUT',
    icon: 'sun',
    desc: 'Automated weather forecasting predicts solar generation and household consumption ahead of time.',
  },
  {
    id: 'hub-ai',
    label: 'Central Hub AI',
    code: 'AI',
    icon: 'switch',
    desc: 'Edge-AI sensors and smart relays decide how to allocate expected solar output across the home.',
  },
  {
    id: 'dispatch',
    label: 'Excess Solar Dispatch',
    code: 'DISPATCH',
    icon: 'bolt',
    desc: 'Surplus solar power is routed to high-load tasks and thermal storage instead of being exported at low feed-in rates.',
  },
  {
    id: 'automation',
    label: 'Pre-Cooling & Automation',
    code: 'OUTPUT',
    icon: 'snowflake',
    desc: 'Spaces are pre-cooled and non-critical loads dimmed automatically, keeping the home optimized and zero-grid.',
  },
];

export default function EnergyEfficiencyHowItWorks() {
  const [activeId, setActiveId] = useState<string | null>(null);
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

  const activeStep = STEPS.find((s) => s.id === activeId) || null;

  return (
    <div className="schematic-wrapper process-schematic-wrapper">
      <div className="schematic-bg-grid" />
      <div className="schematic-header">
        <div className="schematic-title-group">
          <div className="schematic-eyebrow">
            <span className="schematic-live-dot" />
            Live Process
          </div>
          <div className="schematic-title">Smart Energy Hub Process</div>
          <div className="schematic-subtitle">
            The hub forecasts weather and solar output, then automatically dispatches excess energy into pre-cooling and home automation.
          </div>
        </div>
        <div className="schematic-controls">
          <button
            type="button"
            className={`schematic-toggle-btn ${playing ? 'active' : 'paused'}`}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
            {playing ? 'Live' : 'Paused'}
          </button>
          <button
            type="button"
            className="schematic-reset-btn"
            onClick={() => setActiveId(null)}
            aria-label="Show complete process"
            title="Show complete process"
          >
            <FaArrowRotateLeft size={12} />
          </button>
        </div>
      </div>

      <div className="process-stage-grid">
        <div className="process-canvas-box">
          <svg ref={svgRef} className="process-svg-lines" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">
            {STEPS.slice(0, -1).map((step, index) => (
              <g key={step.id}>
                <path id={`energy-eff-path-${step.id}`} d={processPath(index, STEPS.length)} className="process-flow-line" />
                {[0, 0.5].map((offset) => (
                  <circle key={offset} r="4" className={`process-flow-particle ${playing ? '' : 'paused'}`}>
                    <animateMotion dur="2.8s" begin={`${offset * -2.8}s`} repeatCount="indefinite">
                      <mpath href={`#energy-eff-path-${step.id}`} />
                    </animateMotion>
                  </circle>
                ))}
              </g>
            ))}
          </svg>
          <div className="process-track" aria-label="Energy efficiency process steps">
            {STEPS.map((step, index) => {
              const Icon = ICONS[step.icon];
              const selected = activeId === step.id;
              return (
                <div className="process-step-group" key={step.id}>
                  <button
                    type="button"
                    className={`process-step ${selected ? 'selected' : ''} ${index === 1 ? 'process-step-focus' : ''}`}
                    onClick={() => setActiveId(selected ? null : step.id)}
                  >
                    <span className="process-step-icon">
                      <Icon size={20} />
                    </span>
                    <span className="process-step-code">{step.code}</span>
                    <span className="process-step-label">{step.label}</span>
                  </button>
                  {index < STEPS.length - 1 && (
                    <span className={`process-arrow ${playing ? 'flowing' : ''}`}>
                      <FaArrowRight size={13} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="process-canvas-footer">
            <span>{STEPS.length} process stages</span>
            <span className="status-active">● Predictive Automation Active</span>
          </div>
        </div>

        <div className="schematic-inspector-card">
          <div className="schematic-inspector-header">
            <span className="inspector-label">◆ Inspector</span>
            <span className="node-badge">{activeStep ? activeStep.code : 'ALL'}</span>
          </div>
          <div className="schematic-inspector-body">
            <div className="inspector-node-title">{activeStep ? activeStep.label : 'Smart Energy Hub'}</div>
            <span className="schematic-inspector-metric">{activeStep ? 'Automation stage' : `${STEPS.length}-Stage Process`}</span>
            <div className="schematic-inspector-desc">
              {activeStep
                ? activeStep.desc
                : 'The hub forecasts weather and solar output, then automatically dispatches excess energy into pre-cooling and home automation.'}
            </div>
          </div>
          <div className="schematic-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>Predictive Automation Active</span>
          </div>
        </div>
      </div>
      <div className="schematic-flow-banner">
        <div className="flow-icon-box">
          <FaBolt size={14} />
        </div>
        <div className="flow-text-group">
          <span className="flow-title">Process Sequence</span>
          <span className="flow-sequence">
            Weather Forecast → Central Hub AI → Excess Solar Dispatch → Thermal Pre-Cooling & Smart Home Automation
          </span>
        </div>
      </div>
    </div>
  );
}
