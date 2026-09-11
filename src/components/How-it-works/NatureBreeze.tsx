import { useEffect, useRef, useState } from 'react';
import { FaWind, FaPlay, FaPause, FaArrowRotateLeft, FaFilter } from 'react-icons/fa6';

/**
 * Nature Breeze — a linear "outdoor air in, filtered, circulated" flow
 * (intake grille, filter cartridge, low-power fan into the room).
 * Fully self-contained; styled by its own partial:
 * styles/_how-it-works-nature-breeze.scss
 */

type NodeId = 'intake' | 'filter' | 'output';

const CONTENT: Record<NodeId, { label: string; desc: string }> = {
  intake: {
    label: 'Fresh Outdoor Air',
    desc: 'Naturally cooler outdoor air is drawn in through the intake grille instead of recirculating stale indoor air — works best at night and during rainy or cooler periods.',
  },
  filter: {
    label: 'Integrated Filtration',
    desc: 'Incoming air passes through an integrated filter that captures dust and airborne particles before the air ever reaches the room.',
  },
  output: {
    label: 'Cool, Circulated Air',
    desc: 'A low-power fan circulates the cleaner, cooler air through the room — using a fraction of the electricity a compressor-based air conditioner needs.',
  },
};

const SPEC_BADGES = [
  { label: 'Cooling Cost Cut', value: 'Up to 94%' },
  { label: 'Power Draw', value: 'Very Low' },
  { label: 'Air Treatment', value: 'Filtered' },
];

const PROCESS_STEPS = [
  {
    code: '01',
    title: 'Draw',
    desc: 'Pulls in naturally cooler fresh outdoor air instead of recycling stale indoor air.',
  },
  {
    code: '02',
    title: 'Filter',
    desc: 'Passes incoming air through integrated filtration to capture dust and airborne particles.',
  },
  {
    code: '03',
    title: 'Circulate',
    desc: 'A low-power fan circulates the cleaner, cooler air through the room at a fraction of conventional AC energy use.',
  },
];

const GAUGE_R = 26;
const GAUGE_CIRC = 2 * Math.PI * GAUGE_R;
const GAUGE_PCT = 0.94;

export default function NatureBreezeHowItWorks() {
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
    <div className="nature-breeze-how-it-works">
      <div className="nbhiw-bg-grid" />

      <div className="nbhiw-header">
        <div className="nbhiw-title-group">
          <div className="nbhiw-eyebrow">
            <span className="nbhiw-live-dot" />
            Live Apparatus
          </div>
          <div className="nbhiw-title">Fresh-Air Cooling & Filtration</div>
          <div className="nbhiw-subtitle">
            Cooler outdoor air is drawn in, filtered, and circulated through the room by a low-power fan — no compressor required.
          </div>
        </div>
        <div className="nbhiw-controls">
          <button
            type="button"
            className={`nbhiw-toggle-btn ${playing ? 'active' : 'paused'}`}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
            {playing ? 'Live' : 'Paused'}
          </button>
          <button
            type="button"
            className="nbhiw-reset-btn"
            onClick={() => setActiveNode(null)}
            aria-label="Show overview"
            title="Show overview"
          >
            <FaArrowRotateLeft size={12} />
          </button>
        </div>
      </div>

      <div className="nbhiw-badge-row">
        {SPEC_BADGES.map((b) => (
          <div key={b.label} className="nbhiw-badge">
            <span className="nbhiw-badge-value">{b.value}</span>
            <span className="nbhiw-badge-label">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="nbhiw-stage-grid">
        <div className="nbhiw-canvas">
          <svg ref={svgRef} className="nbhiw-svg" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="nbRoomTint" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.16" />
              </linearGradient>
            </defs>

            {/* ---- Intake grille ---- */}
            <rect x="40" y="140" width="130" height="120" rx="10" className="nbhiw-intake-box" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={58 + i * 22} y1="150" x2={58 + i * 22} y2="250" className="nbhiw-grille-bar" />
            ))}

            {/* Dust-laden air moving from intake to filter */}
            <path id="nbIntakePath" d="M172,200 C216,182 258,182 296,200" className="nbhiw-flow-path" />
            {[0, 0.33, 0.66].map((offset) => (
              <circle key={offset} r="3.5" className="nbhiw-particle dust">
                <animateMotion dur="2.8s" begin={`${offset * -2.8}s`} repeatCount="indefinite">
                  <mpath href="#nbIntakePath" />
                </animateMotion>
              </circle>
            ))}

            {/* ---- Filter cartridge ---- */}
            <rect x="300" y="120" width="80" height="160" rx="8" className="nbhiw-filter-box" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M${312 + i * 10},130 L${306 + i * 10},270 L${318 + i * 10},270 Z`}
                className="nbhiw-filter-pleat"
              />
            ))}
            {/* Captured dust settling on the intake face of the filter */}
            <circle cx="304" cy="160" r="2.5" className="nbhiw-dust-catch" />
            <circle cx="304" cy="196" r="2" className="nbhiw-dust-catch" />
            <circle cx="304" cy="232" r="2.5" className="nbhiw-dust-catch" />

            {/* Clean air moving from filter to fan */}
            <path id="nbFilterOutPath" d="M382,200 C412,192 434,192 458,200" className="nbhiw-flow-path" />
            {[0, 0.5].map((offset) => (
              <circle key={offset} r="3.5" className="nbhiw-particle clean">
                <animateMotion dur="2.2s" begin={`${offset * -2.2}s`} repeatCount="indefinite">
                  <mpath href="#nbFilterOutPath" />
                </animateMotion>
              </circle>
            ))}

            {/* ---- Fan ---- */}
            <circle cx="460" cy="200" r="34" className="nbhiw-fan-ring" />
            <g className="nbhiw-fan-blades">
              {[0, 90, 180, 270].map((deg) => (
                <path
                  key={deg}
                  d="M460,200 Q472,182 460,168 Q448,182 460,200 Z"
                  className="nbhiw-fan-blade"
                  transform={`rotate(${deg} 460 200)`}
                />
              ))}
            </g>

            {/* Cool circulated air into the room */}
            <path id="nbOutputPath" d="M496,200 C520,190 540,190 558,200" className="nbhiw-flow-path" />
            {[0, 0.3, 0.6].map((offset) => (
              <circle key={offset} r="4" className="nbhiw-particle clean">
                <animateMotion dur="2.4s" begin={`${offset * -2.4}s`} repeatCount="indefinite">
                  <mpath href="#nbOutputPath" />
                </animateMotion>
              </circle>
            ))}

            {/* ---- Room ---- */}
            <rect x="560" y="100" width="100" height="200" rx="10" fill="url(#nbRoomTint)" className="nbhiw-room-box" />
            <path d="M576,150 Q596,142 616,150 T656,150" className="nbhiw-breeze-line b1" />
            <path d="M576,200 Q596,192 616,200 T656,200" className="nbhiw-breeze-line b2" />
            <path d="M576,250 Q596,242 616,250 T656,250" className="nbhiw-breeze-line b3" />
          </svg>

          <button
            type="button"
            className={`nbhiw-hit intake ${activeNode === 'intake' ? 'selected' : ''}`}
            style={{ left: '5.7%', top: '35%', width: '18.6%', height: '30%' }}
            onClick={() => setActiveNode(activeNode === 'intake' ? null : 'intake')}
            aria-label={CONTENT.intake.label}
          />
          <button
            type="button"
            className={`nbhiw-hit filter ${activeNode === 'filter' ? 'selected' : ''}`}
            style={{ left: '42.9%', top: '30%', width: '11.4%', height: '40%' }}
            onClick={() => setActiveNode(activeNode === 'filter' ? null : 'filter')}
            aria-label={CONTENT.filter.label}
          />
          <button
            type="button"
            className={`nbhiw-hit output ${activeNode === 'output' ? 'selected' : ''}`}
            style={{ left: '80%', top: '25%', width: '14.3%', height: '50%' }}
            onClick={() => setActiveNode(activeNode === 'output' ? null : 'output')}
            aria-label={CONTENT.output.label}
          />

          <div className="nbhiw-canvas-labels">
            <span className="nbhiw-label intake-label">{CONTENT.intake.label}</span>
            <span className="nbhiw-label filter-label">{CONTENT.filter.label}</span>
            <span className="nbhiw-label output-label">{CONTENT.output.label}</span>
          </div>

          <div className="nbhiw-canvas-footer">
            <span>No compressor required</span>
            <span className="status-active">● Low-Power Operation</span>
          </div>
        </div>

        <div className="nbhiw-inspector">
          <div className="nbhiw-inspector-header">
            <span className="nbhiw-inspector-tag">◆ Inspector</span>
            <span className="nbhiw-node-badge">{activeNode ? activeNode.toUpperCase() : 'ALL'}</span>
          </div>
          <div className="nbhiw-inspector-body">
            <div className="nbhiw-inspector-title">
              {activeNode ? CONTENT[activeNode].label : 'Fresh-Air Cooling'}
            </div>
            <span className="nbhiw-inspector-metric">
              {activeNode === 'filter' ? <FaFilter size={10} /> : <FaWind size={10} />}
              {activeNode ? '3-Stage Apparatus' : 'Nighttime & Rainy-Day Ready'}
            </span>
            <div className="nbhiw-inspector-desc">
              {activeNode
                ? CONTENT[activeNode].desc
                : 'Cooler outdoor air is drawn in, filtered, and circulated through the room by a low-power fan instead of a compressor.'}
            </div>
          </div>
          <div className="nbhiw-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>Solar & Battery Compatible</span>
          </div>
        </div>
      </div>

      {/* Purity/impact gauge sits with the badges instead of overlapping the canvas */}
      <div className="nbhiw-gauge-row">
        <svg width="64" height="64" viewBox="0 0 64 64" className="nbhiw-gauge-svg" aria-hidden="true">
          <circle r={GAUGE_R} cx="32" cy="32" className="nbhiw-gauge-track" />
          <circle
            r={GAUGE_R}
            cx="32"
            cy="32"
            className="nbhiw-gauge-arc"
            strokeDasharray={`${GAUGE_CIRC * GAUGE_PCT} ${GAUGE_CIRC}`}
            transform="rotate(-90 32 32)"
          />
          <text x="32" y="37" textAnchor="middle" className="nbhiw-gauge-text">94%</text>
        </svg>
        <div className="nbhiw-gauge-caption">
          <span className="nbhiw-gauge-title">Cooling Cost Reduction</span>
          <span className="nbhiw-gauge-desc">versus conventional compressor-based air conditioning</span>
        </div>
      </div>

      <div className="nbhiw-steps-row">
        {PROCESS_STEPS.map((step) => (
          <div key={step.code} className="nbhiw-step-card">
            <span className="nbhiw-step-code">{step.code}</span>
            <h4 className="nbhiw-step-title">{step.title}</h4>
            <p className="nbhiw-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="nbhiw-flow-banner">
        <div className="nbhiw-flow-icon-box">
          <FaWind size={14} />
        </div>
        <div className="nbhiw-flow-text-group">
          <span className="nbhiw-flow-title">Airflow Sequence</span>
          <span className="nbhiw-flow-sequence">
            Fresh Outdoor Air → Intake Grille → Integrated Filtration → Low-Power Fan → Cool, Clean Air Circulated Indoors
          </span>
        </div>
      </div>
    </div>
  );
}
