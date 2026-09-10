import { useEffect, useRef, useState } from 'react';
import { FaBolt, FaPlay, FaPause, FaArrowRotateLeft } from 'react-icons/fa6';
import { ICONS, type IconKey } from './Icons';
import { CANVAS_W, CANVAS_H, sourcePosition, sourcePath, outputPath, toPercent } from './Geometry';

/**
 * Water Heater — "sources feeding a central appliance, appliance feeding
 * an output tank" layout. This is Water Heater's own design: it isn't
 * driven by generic product data, so its content can change freely
 * without touching any other product's component.
 */

const APPLIANCE = { x: 350, y: 200 };
const OUTPUT = { x: 616, y: 200 };

interface HeatSource {
  id: string;
  label: string;
  code: string;
  icon: IconKey;
  desc: string;
}

const SOURCES: HeatSource[] = [
  {
    id: 'gen',
    label: 'Generator',
    code: 'GEN',
    icon: 'bolt',
    desc: 'Captures exhaust and engine-block heat that a running generator normally wastes, and redirects it into the water circuit.',
  },
  {
    id: 'ac',
    label: 'Air Conditioner',
    code: 'A/C',
    icon: 'wind',
    desc: 'Recovers the heat an A/C unit rejects while cooling a room — heat that would otherwise vent outside.',
  },
  {
    id: 'solar',
    label: 'Solar',
    code: 'SOLAR',
    icon: 'sun',
    desc: 'Direct solar thermal collection — free heat straight from the sun, no electricity required.',
  },
  {
    id: 'biomass',
    label: 'Biomass',
    code: 'BIOMASS',
    icon: 'fire',
    desc: 'Burns combustible matter (wood waste, husks, trash) as a controllable, on-demand heat source.',
  },
];

export default function WaterHeaterHowItWorks() {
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

  const activeSource = SOURCES.find((s) => s.id === activeId) || null;
  const ApplianceIcon = ICONS.filament;
  const OutputIcon = ICONS.tank;

  return (
    <div className="schematic-wrapper">
      <div className="schematic-bg-grid" />

      <div className="schematic-header">
        <div className="schematic-title-group">
          <div className="schematic-eyebrow">
            <span className="schematic-live-dot" />
            Live Schematic
          </div>
          <div className="schematic-title">Heat Exchanger Flow</div>
          <div className="schematic-subtitle">
            Appliance taps into sources of waste heat to generate hot water, stored in an insulated tank.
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
            aria-label="Show all sources"
            title="Show all sources"
          >
            <FaArrowRotateLeft size={12} />
          </button>
        </div>
      </div>

      <div className="schematic-stage-grid">
        <div className="schematic-canvas-box">
          <svg
            ref={svgRef}
            className="schematic-svg-lines"
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            preserveAspectRatio="none"
          >
            {SOURCES.map((s, i) => {
              const pos = sourcePosition(i, SOURCES.length);
              const dimmed = activeId && activeId !== s.id;
              return (
                <g key={s.id}>
                  <path
                    id={`water-heater-path-${s.id}`}
                    d={sourcePath(pos.x, pos.y, APPLIANCE.x, APPLIANCE.y)}
                    fill="none"
                    stroke={dimmed ? 'rgba(51,65,85,0.5)' : 'rgba(245,158,11,0.65)'}
                    strokeWidth={activeId === s.id ? 3 : 1.5}
                  />
                  {[0, 0.33, 0.66].map((offset, idx) => (
                    <circle key={idx} r={activeId === s.id ? 4.5 : 3} fill="#fbbf24" opacity={dimmed ? 0 : 0.9}>
                      <animateMotion dur="3.2s" begin={`${offset * -3.2}s`} repeatCount="indefinite">
                        <mpath href={`#water-heater-path-${s.id}`} />
                      </animateMotion>
                    </circle>
                  ))}
                </g>
              );
            })}

            <path
              id="water-heater-output-path"
              d={outputPath(APPLIANCE.x, APPLIANCE.y, OUTPUT.x, OUTPUT.y)}
              fill="none"
              stroke="rgba(248,113,113,0.7)"
              strokeWidth={2.5}
            />
            {[0, 0.5].map((offset, idx) => (
              <circle key={idx} r={4} fill="#fca5a5">
                <animateMotion dur="2.4s" begin={`${offset * -2.4}s`} repeatCount="indefinite">
                  <mpath href="#water-heater-output-path" />
                </animateMotion>
              </circle>
            ))}
          </svg>

          {SOURCES.map((s, i) => {
            const pos = sourcePosition(i, SOURCES.length);
            const Icon = ICONS[s.icon];
            const isActive = activeId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                className={`schematic-node-btn ${isActive ? 'selected' : ''}`}
                style={{ left: toPercent(pos.x, CANVAS_W), top: toPercent(pos.y, CANVAS_H) }}
                onClick={() => setActiveId(isActive ? null : s.id)}
              >
                <span className="schematic-node-ring" />
                <span className="schematic-node-icon">
                  <Icon size={14} />
                </span>
                <span className="schematic-node-label">{s.code}</span>
              </button>
            );
          })}

          <div
            className="schematic-node-btn node-appliance"
            style={{ left: toPercent(APPLIANCE.x, CANVAS_W), top: toPercent(APPLIANCE.y, CANVAS_H) }}
          >
            <span className="schematic-node-ring" />
            <span className="schematic-node-icon">
              <ApplianceIcon size={20} />
            </span>
            <span className="schematic-node-label">multi-source intake</span>
          </div>

          <div
            className="schematic-node-btn node-output tone-hot"
            style={{ left: toPercent(OUTPUT.x, CANVAS_W), top: toPercent(OUTPUT.y, CANVAS_H) }}
          >
            <span className="schematic-node-icon">
              <OutputIcon size={272} />
            </span>
            <span className="schematic-node-label">stored hot water</span>
          </div>

          <div className="schematic-canvas-footer">
            <span>{SOURCES.length} heat sources</span>
            <span className="status-active">● Zero-Grid Operation</span>
          </div>
        </div>

        <div className="schematic-inspector-card">
          <div className="schematic-inspector-header">
            <span className="inspector-label">◆ Inspector</span>
            <span className="node-badge">{activeSource ? activeSource.code : 'ALL'}</span>
          </div>

          <div className="schematic-inspector-body">
            <div className="inspector-node-title">{activeSource ? activeSource.label : 'Heat Exchanger'}</div>
            <span className="schematic-inspector-metric">
              {activeSource ? 'Heat Source' : `${SOURCES.length}-Source Intake`}
            </span>
            <div className="schematic-inspector-desc">
              {activeSource
                ? activeSource.desc
                : 'Appliance taps into sources of waste heat to generate hot water, stored in an insulated tank.'}
            </div>
          </div>

          <div className="schematic-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>Zero-Grid Operation</span>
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
            Solar Heat + Recovered Waste Heat (Gen / A/C / Biomass) → Thermal Transfer → Hot Water Storage → Hot Water Delivery
          </span>
        </div>
      </div>
    </div>
  );
}
