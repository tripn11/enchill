import { useEffect, useRef, useState } from 'react';
import { FaBolt, FaPlay, FaPause, FaArrowRotateLeft, FaArrowRight } from 'react-icons/fa6';
import { ICONS, type IconKey } from './Icons';
import { processPath } from './Geometry';

/**
 * Multi-Bank Battery System — a left-to-right process row (isolated
 * banks, solid-state switch, cross-charge filter, clean DC bus).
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
    id: 'bank-trays',
    label: 'Isolated Bank Trays',
    code: 'INPUT',
    icon: 'battery',
    desc: 'Up to 8 independent battery banks — even of different ages or chemistries — sit electronically isolated from one another.',
  },
  {
    id: 'switch',
    label: 'Solid-State Switch',
    code: 'SWITCH',
    icon: 'switch',
    desc: 'Solid-state IGBT switching connects, balances, or disconnects each bank on demand in under 2 milliseconds.',
  },
  {
    id: 'filter',
    label: 'Cross-Charge Filter',
    code: 'FILTER',
    icon: 'box',
    desc: 'Prevents circulating currents between banks of different ages or states of charge, protecting every cell.',
  },
  {
    id: 'dc-bus',
    label: 'Clean DC Bus',
    code: 'OUTPUT',
    icon: 'bolt',
    desc: 'A single clean, stable DC bus feeds the inverter, regardless of which banks are online.',
  },
];

export default function MbbsHowItWorks() {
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
          <div className="schematic-title">MBBS Controller Process</div>
          <div className="schematic-subtitle">
            Each isolated battery bank is switched and filtered so mixed-age banks never cross-charge, feeding one clean DC bus.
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
                <path id={`mbbs-path-${step.id}`} d={processPath(index, STEPS.length)} className="process-flow-line" />
                {[0, 0.5].map((offset) => (
                  <circle key={offset} r="4" className={`process-flow-particle ${playing ? '' : 'paused'}`}>
                    <animateMotion dur="2.8s" begin={`${offset * -2.8}s`} repeatCount="indefinite">
                      <mpath href={`#mbbs-path-${step.id}`} />
                    </animateMotion>
                  </circle>
                ))}
              </g>
            ))}
          </svg>
          <div className="process-track" aria-label="MBBS process steps">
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
            <span className="status-active">● Fault Isolation &lt; 2ms</span>
          </div>
        </div>

        <div className="schematic-inspector-card">
          <div className="schematic-inspector-header">
            <span className="inspector-label">◆ Inspector</span>
            <span className="node-badge">{activeStep ? activeStep.code : 'ALL'}</span>
          </div>
          <div className="schematic-inspector-body">
            <div className="inspector-node-title">{activeStep ? activeStep.label : 'MBBS Controller'}</div>
            <span className="schematic-inspector-metric">{activeStep ? 'Isolation stage' : `${STEPS.length}-Stage Process`}</span>
            <div className="schematic-inspector-desc">
              {activeStep
                ? activeStep.desc
                : 'Each isolated battery bank is switched and filtered so mixed-age banks never cross-charge, feeding one clean DC bus.'}
            </div>
          </div>
          <div className="schematic-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>Fault Isolation &lt; 2ms</span>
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
            Isolated Bank Trays → MBBS Solid-State Switch → Zero Cross-Charge Filter → Clean Inverter DC Bus
          </span>
        </div>
      </div>
    </div>
  );
}
