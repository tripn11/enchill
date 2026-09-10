import { useEffect, useRef, useState } from 'react';
import { FaDroplet, FaPlay, FaPause, FaArrowRotateLeft, FaBolt } from 'react-icons/fa6';

/**
 * Water Distiller — a refined two-vessel apparatus illustration
 * (source vessel, fuel-agnostic heat plate, condenser vessel).
 * Lives in its own partial: styles/_how-it-works-distiller.scss
 */

type NodeId = 'vessel' | 'heat' | 'output';

const CONTENT: Record<NodeId, { label: string; desc: string }> = {
  vessel: {
    label: 'Hard Water',
    desc: 'Hard or contaminated water sits in the source vessel as the feedstock for the process.',
  },
  heat: {
    label: 'Heat Source',
    desc: 'Whichever heat source is available on site raises the water to boiling point, evaporating it into steam and leaving dissolved solids and contaminants behind.',
  },
  output: {
    label: 'Distilled Water',
    desc: 'Vapor condenses back into liquid inside the second vessel and is collected as 100% pure distilled water for battery watering, hospital labs, and engines.',
  },
};

const HEAT_CONFIGS = ['Gas', 'Electric', 'Waste-Incineration', 'A/C Waste Heat', 'Generator Waste Heat', 'Solar'];

const SPEC_BADGES = [
  { label: 'Output Purity', value: '99.9%' },
  { label: 'Fuel Source', value: 'Agnostic' },
  { label: 'Process', value: 'Chemical-Free' },
];

const PROCESS_STEPS = [
  {
    code: '01',
    title: 'Feed & Heat',
    desc: 'Hard or contaminated water fills the source vessel and is heated by whichever energy source is on site.',
  },
  {
    code: '02',
    title: 'Vapor Transfer',
    desc: 'As it boils, water turns to steam and travels through a sealed pipe, leaving solids and contaminants behind.',
  },
  {
    code: '03',
    title: 'Condense & Collect',
    desc: 'Vapor cools back into liquid inside the second vessel and is collected as 100% pure distilled water.',
  },
];

// Circumference for a r=26 purity gauge ring
const GAUGE_R = 26;
const GAUGE_CIRC = 2 * Math.PI * GAUGE_R;
const GAUGE_PCT = 0.999;

export default function WaterDistillerHowItWorks() {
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
    <div className="distiller-how-it-works">
      <div className="dhiw-bg-grid" />

      <div className="dhiw-header">
        <div className="dhiw-title-group">
          <div className="dhiw-eyebrow">
            <span className="dhiw-live-dot" />
            Live Apparatus
          </div>
          <div className="dhiw-title">Thermal Distillation</div>
          <div className="dhiw-subtitle">
            Hard water is heated until it evaporates; the vapor travels through a sealed pipe and condenses into a second vessel as pure distilled water.
          </div>
        </div>
        <div className="dhiw-controls">
          <button
            type="button"
            className={`dhiw-toggle-btn ${playing ? 'active' : 'paused'}`}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
            {playing ? 'Live' : 'Paused'}
          </button>
          <button
            type="button"
            className="dhiw-reset-btn"
            onClick={() => setActiveNode(null)}
            aria-label="Show overview"
            title="Show overview"
          >
            <FaArrowRotateLeft size={12} />
          </button>
        </div>
      </div>

      <div className="dhiw-badge-row">
        {SPEC_BADGES.map((b) => (
          <div key={b.label} className="dhiw-badge">
            <span className="dhiw-badge-value">{b.value}</span>
            <span className="dhiw-badge-label">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="dhiw-stage-grid">
        <div className="dhiw-canvas">
          <svg ref={svgRef} className="dhiw-svg" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="dhiwGlass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(226,232,240,0.16)" />
                <stop offset="100%" stopColor="rgba(226,232,240,0.03)" />
              </linearGradient>
              <linearGradient id="dhiwWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="dhiwCondensate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
              </linearGradient>
              <radialGradient id="dhiwHeatGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
              </radialGradient>
              <clipPath id="dhiwSrcClip">
                <rect x="88" y="86" width="164" height="196" rx="18" />
              </clipPath>
              <clipPath id="dhiwCondClip">
                <rect x="448" y="86" width="164" height="196" rx="18" />
              </clipPath>
            </defs>

            {/* ---- Source vessel ---- */}
            <g clipPath="url(#dhiwSrcClip)">
              <rect x="88" y="86" width="164" height="196" fill="url(#dhiwGlass)" />
              <rect x="88" y="178" width="164" height="104" fill="url(#dhiwWater)" className="dhiw-water-surface" />
              <rect x="88" y="86" width="26" height="196" fill="rgba(255,255,255,0.06)" />
            </g>
            <rect x="88" y="86" width="164" height="196" rx="18" className="dhiw-vessel-outline" />

            <g className="dhiw-steam-group">
              <path d="M108,118 Q120,104 132,118 T156,118 T180,118" className="dhiw-steam-line s1" />
              <path d="M112,144 Q124,130 136,144 T160,144" className="dhiw-steam-line s2" />
              <path d="M105,96 Q117,82 129,96 T153,96" className="dhiw-steam-line s3" />
            </g>

            {/* ---- Condenser vessel ---- */}
            <g clipPath="url(#dhiwCondClip)">
              <rect x="448" y="86" width="164" height="196" fill="url(#dhiwGlass)" />
              <rect x="448" y="234" width="164" height="48" fill="url(#dhiwCondensate)" className="dhiw-condensate-surface" />
              <rect x="448" y="86" width="26" height="196" fill="rgba(255,255,255,0.06)" />
            </g>
            <rect x="448" y="86" width="164" height="196" rx="18" className="dhiw-vessel-outline" />

            {/* Drips landing + ripple */}
            <g className="dhiw-drip-group">
              <circle cx="530" cy="150" r="3.5" className="dhiw-drip d1" />
              <circle cx="530" cy="234" r="0" className="dhiw-ripple r1" />
              <circle cx="530" cy="150" r="3" className="dhiw-drip d2" />
              <circle cx="530" cy="234" r="0" className="dhiw-ripple r2" />
            </g>

            {/* ---- Transfer pipe ---- */}
            <path id="dhiwPipe" d="M248,126 C 330,44 370,44 452,126" className="dhiw-pipe-line" />
            {[0, 0.33, 0.66].map((offset) => (
              <circle key={offset} r="4.5" className="dhiw-vapor-particle">
                <animateMotion dur="3.2s" begin={`${offset * -3.2}s`} repeatCount="indefinite">
                  <mpath href="#dhiwPipe" />
                </animateMotion>
              </circle>
            ))}

            {/* ---- Heat plate (fuel-agnostic) ---- */}
            <ellipse cx="170" cy="322" rx="72" ry="14" fill="url(#dhiwHeatGlow)" className="dhiw-heat-halo" />
            <rect x="118" y="314" width="104" height="14" rx="7" className="dhiw-heat-plate" />
            <path d="M132,308 Q140,296 148,308 T164,308 T180,308 T196,308" className="dhiw-heat-wave w1" />
            <path d="M136,300 Q144,290 152,300 T168,300 T184,300" className="dhiw-heat-wave w2" />

            {/* ---- Temperature readout ---- */}
            <g className="dhiw-readout temp-readout" transform="translate(30,30)">
              <rect width="88" height="30" rx="8" className="dhiw-readout-pill" />
              <text x="12" y="20" className="dhiw-readout-text">≈100°C</text>
            </g>

            {/* ---- Purity gauge ---- */}
            <g className="dhiw-readout gauge-readout" transform="translate(582,26)">
              <circle r={GAUGE_R} cx="26" cy="26" className="dhiw-gauge-track" />
              <circle
                r={GAUGE_R}
                cx="26"
                cy="26"
                className="dhiw-gauge-arc"
                strokeDasharray={`${GAUGE_CIRC * GAUGE_PCT} ${GAUGE_CIRC}`}
                transform="rotate(-90 26 26)"
              />
              <text x="26" y="30" textAnchor="middle" className="dhiw-gauge-text">99.9%</text>
            </g>
          </svg>

          <button
            type="button"
            className={`dhiw-hit vessel ${activeNode === 'vessel' ? 'selected' : ''}`}
            style={{ left: '12.6%', top: '21.5%', width: '23.4%', height: '49%' }}
            onClick={() => setActiveNode(activeNode === 'vessel' ? null : 'vessel')}
            aria-label={CONTENT.vessel.label}
          />
          <button
            type="button"
            className={`dhiw-hit heat ${activeNode === 'heat' ? 'selected' : ''}`}
            style={{ left: '15.5%', top: '73%', width: '17%', height: '15%' }}
            onClick={() => setActiveNode(activeNode === 'heat' ? null : 'heat')}
            aria-label={CONTENT.heat.label}
          />
          <button
            type="button"
            className={`dhiw-hit output ${activeNode === 'output' ? 'selected' : ''}`}
            style={{ left: '64%', top: '21.5%', width: '23.4%', height: '49%' }}
            onClick={() => setActiveNode(activeNode === 'output' ? null : 'output')}
            aria-label={CONTENT.output.label}
          />

          <div className="dhiw-canvas-labels">
            <span className="dhiw-label vessel-label">{CONTENT.vessel.label}</span>
            <span className="dhiw-label output-label">{CONTENT.output.label}</span>
            <span className="dhiw-label heat-label">{CONTENT.heat.label}</span>
          </div>

          <div className="dhiw-canvas-footer">
            <span>Sealed vapor path</span>
            <span className="status-active">● Chemical-Free Operation</span>
          </div>
        </div>

        <div className="dhiw-inspector">
          <div className="dhiw-inspector-header">
            <span className="dhiw-inspector-tag">◆ Inspector</span>
            <span className="dhiw-node-badge">{activeNode ? activeNode.toUpperCase() : 'ALL'}</span>
          </div>
          <div className="dhiw-inspector-body">
            <div className="dhiw-inspector-title">
              {activeNode ? CONTENT[activeNode].label : 'Thermal Distillation'}
            </div>
            {activeNode === 'heat' ? (
              <span className="dhiw-inspector-metric">
                <FaBolt size={10} /> {HEAT_CONFIGS.join(' · ')}
              </span>
            ) : (
              <span className="dhiw-inspector-metric">
                <FaDroplet size={10} /> 3-Stage Apparatus
              </span>
            )}
            <div className="dhiw-inspector-desc">
              {activeNode
                ? CONTENT[activeNode].desc
                : 'Hard water is heated until it evaporates; the vapor travels through a sealed pipe and condenses into a second vessel as pure distilled water.'}
            </div>
          </div>
          <div className="dhiw-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>Chemical-Free Operation</span>
          </div>
        </div>
      </div>

      <div className="dhiw-steps-row">
        {PROCESS_STEPS.map((step) => (
          <div key={step.code} className="dhiw-step-card">
            <span className="dhiw-step-code">{step.code}</span>
            <h4 className="dhiw-step-title">{step.title}</h4>
            <p className="dhiw-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="dhiw-flow-banner">
        <div className="dhiw-flow-icon-box">
          <FaDroplet size={14} />
        </div>
        <div className="dhiw-flow-text-group">
          <span className="dhiw-flow-title">Distillation Sequence</span>
          <span className="dhiw-flow-sequence">
            Hard Water → Heat Source Evaporation → Vapor Channeled Through Pipe → Condensation → Distilled Water Collected & Packaged
          </span>
        </div>
      </div>
    </div>
  );
}
