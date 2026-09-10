import { useEffect, useRef, useState } from 'react';
import { FaBolt, FaPlay, FaPause, FaArrowRotateLeft, FaArrowRight } from 'react-icons/fa6';
import { ICONS, type IconKey } from './icons';
import { processPath } from './geometry';

/**
 * ALMS — a left-to-right process row (sense voltage, monitor, rank
 * priority, shed loads, protect essentials). Content lives only here.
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
    id: 'battery-voltage',
    label: 'Battery Voltage',
    code: 'SENSE',
    icon: 'battery',
    desc: 'ALMS continuously reads battery voltage to understand how much backup energy remains.',
  },
  {
    id: 'monitor',
    label: 'ALMS Monitor',
    code: 'MONITOR',
    icon: 'bolt',
    desc: 'The controller compares the live battery level with configured protection and priority thresholds.',
  },
  {
    id: 'priority',
    label: 'Priority Decision',
    code: 'RANK',
    icon: 'box',
    desc: 'Loads are ranked so essential circuits can stay powered while less important loads are shed first.',
  },
  {
    id: 'switch-off',
    label: 'Switch Off Loads',
    code: 'SHED',
    icon: 'switch',
    desc: 'As voltage drops, ALMS gradually disconnects lower-priority AC and DC loads to protect the battery.',
  },
  {
    id: 'essential',
    label: 'Essential Loads',
    code: 'PROTECT',
    icon: 'bolt',
    desc: 'Available battery energy is reserved for critical appliances and systems for longer runtime.',
  },
];

export default function AlmsHowItWorks() {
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
          <div className="schematic-title">ALMS Controller Process</div>
          <div className="schematic-subtitle">
            ALMS monitors battery voltage and gradually switches off lower-priority loads as voltage drops.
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
                <path id={`alms-path-${step.id}`} d={processPath(index, STEPS.length)} className="process-flow-line" />
                {[0, 0.5].map((offset) => (
                  <circle key={offset} r="4" className={`process-flow-particle ${playing ? '' : 'paused'}`}>
                    <animateMotion dur="2.8s" begin={`${offset * -2.8}s`} repeatCount="indefinite">
                      <mpath href={`#alms-path-${step.id}`} />
                    </animateMotion>
                  </circle>
                ))}
              </g>
            ))}
          </svg>
          <div className="process-track" aria-label="ALMS process steps">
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
            <span className="status-active">● Priority Control Active</span>
          </div>
        </div>

        <div className="schematic-inspector-card">
          <div className="schematic-inspector-header">
            <span className="inspector-label">◆ Inspector</span>
            <span className="node-badge">{activeStep ? activeStep.code : 'ALL'}</span>
          </div>
          <div className="schematic-inspector-body">
            <div className="inspector-node-title">{activeStep ? activeStep.label : 'ALMS Controller'}</div>
            <span className="schematic-inspector-metric">{activeStep ? 'Load-control stage' : `${STEPS.length}-Stage Process`}</span>
            <div className="schematic-inspector-desc">
              {activeStep
                ? activeStep.desc
                : 'ALMS monitors battery voltage and gradually switches off lower-priority loads as voltage drops.'}
            </div>
          </div>
          <div className="schematic-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>Priority Control Active</span>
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
            Battery Voltage → ALMS Monitoring → Priority Decision → Low-Priority Loads Off → Essential Power Preserved
          </span>
        </div>
      </div>
    </div>
  );
}
