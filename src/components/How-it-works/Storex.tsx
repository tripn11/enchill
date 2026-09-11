import { useEffect, useRef, useState } from 'react';
import { FaSun, FaPlug, FaGasPump, FaWind, FaSnowflake, FaHouse, FaPlay, FaPause, FaArrowRotateLeft } from 'react-icons/fa6';

/**
 * Envac Storex — solar (or grid / generator / wind) power freezes water
 * into an insulated ice tank; cold water is then circulated to cool the
 * house all day at a fraction of conventional AC energy use.
 *
 * Fully self-contained: no shared geometry/icon helpers, no shared
 * styling. Partial: _how-it-works-storex.scss
 */

type NodeId = 'energy' | 'tank' | 'house';

const CONTENT: Record<NodeId, { label: string; desc: string }> = {
  energy: {
    label: 'Solar-Powered Freezing',
    desc: 'Solar panels — or grid, generator, or wind power when needed — supply the energy used to actively freeze water inside the storage tank.',
  },
  tank: {
    label: 'Ice / Chilled Water Tank',
    desc: 'That energy freezes water into ice inside an insulated tank, banking cooling energy for later instead of storing it in an expensive, short-lived chemical battery.',
  },
  house: {
    label: 'Cold Water Circulation',
    desc: 'Cold water is continuously circulated from the tank to cool the house throughout the day, using a fraction of the energy a conventional air conditioner would need.',
  },
};

const ALT_SOURCES = [
  { id: 'grid', label: 'Grid', icon: FaPlug },
  { id: 'generator', label: 'Generator', icon: FaGasPump },
  { id: 'wind', label: 'Wind', icon: FaWind },
];

const SPEC_BADGES = [
  { label: 'Storage Capacity', value: '1,000L – 3,000L' },
  { label: 'Primary Source', value: 'Solar' },
  { label: 'Storage Medium', value: 'Ice & Chilled Water' },
];

const PROCESS_STEPS = [
  {
    code: '01',
    title: 'Freeze',
    desc: 'Solar power — or grid, generator, or wind power when needed — actively freezes water into ice inside the storage tank.',
  },
  {
    code: '02',
    title: 'Store',
    desc: 'Cooling energy is banked as ice or chilled water inside an insulated tank, ready whenever it\u2019s needed.',
  },
  {
    code: '03',
    title: 'Circulate',
    desc: 'Cold water is continuously circulated to cool the house throughout the day at a fraction of normal cooling energy use.',
  },
];

export default function StorexHowItWorks() {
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
    <div className="storex-how-it-works">
      <div className="stx-bg-grid" />

      <div className="stx-header">
        <div className="stx-title-group">
          <div className="stx-eyebrow">
            <span className="stx-live-dot" />
            Live Apparatus
          </div>
          <div className="stx-title">Solar Ice-Bank Cooling</div>
          <div className="stx-subtitle">
            Solar power freezes water into an insulated ice tank; cold water is then circulated to cool the house all day at very low energy draw.
          </div>
        </div>
        <div className="stx-controls">
          <button
            type="button"
            className={`stx-toggle-btn ${playing ? 'active' : 'paused'}`}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
            {playing ? 'Live' : 'Paused'}
          </button>
          <button
            type="button"
            className="stx-reset-btn"
            onClick={() => setActiveNode(null)}
            aria-label="Show overview"
            title="Show overview"
          >
            <FaArrowRotateLeft size={12} />
          </button>
        </div>
      </div>

      <div className="stx-badge-row">
        {SPEC_BADGES.map((b) => (
          <div key={b.label} className="stx-badge">
            <span className="stx-badge-value">{b.value}</span>
            <span className="stx-badge-label">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="stx-stage-grid">
        <div className="stx-canvas">
          <svg ref={svgRef} className="stx-svg" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <radialGradient id="stxSunGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="stxTankIce" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="stxHouseTint" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.16" />
              </linearGradient>
              <clipPath id="stxTankClip">
                <rect x="298" y="140" width="100" height="150" rx="14" />
              </clipPath>
            </defs>

            {/* ---- Solar panel + sun ---- */}
            <ellipse cx="110" cy="150" rx="60" ry="60" fill="url(#stxSunGlow)" className="stx-sun-halo" />
            <circle cx="110" cy="150" r="22" className="stx-sun-core" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1={110 + Math.cos((deg * Math.PI) / 180) * 30}
                y1={150 + Math.sin((deg * Math.PI) / 180) * 30}
                x2={110 + Math.cos((deg * Math.PI) / 180) * 40}
                y2={150 + Math.sin((deg * Math.PI) / 180) * 40}
                className="stx-sun-ray"
              />
            ))}
            <rect x="66" y="238" width="88" height="46" rx="6" className="stx-panel-body" />
            {[0, 1, 2].map((i) => (
              <line key={i} x1={66 + (i + 1) * 22} y1="238" x2={66 + (i + 1) * 22} y2="284" className="stx-panel-grid" />
            ))}
            <line x1="66" y1="261" x2="154" y2="261" className="stx-panel-grid" />

            {/* Energy pulses from panel into tank */}
            <path id="stxEnergyPath" d="M154,258 C 220,258 250,220 296,204" className="stx-energy-path" />
            {[0, 0.4, 0.8].map((offset) => (
              <circle key={offset} r="4" className="stx-energy-particle">
                <animateMotion dur="2.6s" begin={`${offset * -2.6}s`} repeatCount="indefinite">
                  <mpath href="#stxEnergyPath" />
                </animateMotion>
              </circle>
            ))}

            {/* ---- Ice storage tank ---- */}
            <g clipPath="url(#stxTankClip)">
              <rect x="298" y="140" width="100" height="150" fill="url(#stxTankIce)" />
              <path d="M310,180 L322,168 L334,182 L346,166 L358,184 L370,170 L382,186" className="stx-ice-crack" />
              <path d="M306,220 L320,206 L332,222 L344,204 L356,224 L368,208 L390,226" className="stx-ice-crack dim" />
            </g>
            <rect x="298" y="140" width="100" height="150" rx="14" className="stx-tank-outline" />
            <rect x="306" y="148" width="16" height="134" rx="6" fill="rgba(255,255,255,0.06)" />

            {/* Cold water out to the house (top pipe) */}
            <path id="stxOutPath" d="M400,190 C 460,190 500,190 556,190" className="stx-water-path out" />
            {[0, 0.35, 0.7].map((offset) => (
              <circle key={offset} r="4" className="stx-water-particle cold">
                <animateMotion dur="2.4s" begin={`${offset * -2.4}s`} repeatCount="indefinite">
                  <mpath href="#stxOutPath" />
                </animateMotion>
              </circle>
            ))}

            {/* Return loop back to tank (bottom pipe) */}
            <path id="stxReturnPath" d="M556,250 C 500,250 460,250 400,250" className="stx-water-path return" />
            {[0, 0.5].map((offset) => (
              <circle key={offset} r="3.5" className="stx-water-particle warm">
                <animateMotion dur="2.8s" begin={`${offset * -2.8}s`} repeatCount="indefinite">
                  <mpath href="#stxReturnPath" />
                </animateMotion>
              </circle>
            ))}

            {/* ---- House ---- */}
            <rect x="558" y="130" width="100" height="160" rx="10" fill="url(#stxHouseTint)" className="stx-house-box" />
            <path d="M558,170 L608,130 L658,170" className="stx-house-roof" />
            <path d="M576,210 Q596,202 616,210 T648,210" className="stx-house-breeze b1" />
            <path d="M576,240 Q596,232 616,240 T648,240" className="stx-house-breeze b2" />
          </svg>

          <button
            type="button"
            className={`stx-hit energy ${activeNode === 'energy' ? 'selected' : ''}`}
            style={{ left: '7%', top: '25%', width: '18%', height: '45%' }}
            onClick={() => setActiveNode(activeNode === 'energy' ? null : 'energy')}
            aria-label={CONTENT.energy.label}
          />
          <button
            type="button"
            className={`stx-hit tank ${activeNode === 'tank' ? 'selected' : ''}`}
            style={{ left: '42.6%', top: '35%', width: '14.3%', height: '37.5%' }}
            onClick={() => setActiveNode(activeNode === 'tank' ? null : 'tank')}
            aria-label={CONTENT.tank.label}
          />
          <button
            type="button"
            className={`stx-hit house ${activeNode === 'house' ? 'selected' : ''}`}
            style={{ left: '79.7%', top: '32.5%', width: '14.3%', height: '40%' }}
            onClick={() => setActiveNode(activeNode === 'house' ? null : 'house')}
            aria-label={CONTENT.house.label}
          />

          <div className="stx-canvas-labels">
            <span className="stx-label energy-label">Solar Energy</span>
            <span className="stx-label tank-label">Ice Tank</span>
            <span className="stx-label house-label">House Cooling</span>
          </div>

          <div className="stx-alt-sources">
            <span className="stx-alt-caption">Also runs on:</span>
            {ALT_SOURCES.map((s) => {
              const Icon = s.icon;
              return (
                <span key={s.id} className="stx-alt-chip" title={s.label}>
                  <Icon size={10} />
                </span>
              );
            })}
          </div>

          <div className="stx-canvas-footer">
            <span>Closed-loop water circulation</span>
            <span className="status-active">● Battery-Free Cooling Storage</span>
          </div>
        </div>

        <div className="stx-inspector">
          <div className="stx-inspector-header">
            <span className="stx-inspector-tag">◆ Inspector</span>
            <span className="stx-node-badge">{activeNode ? activeNode.toUpperCase() : 'ALL'}</span>
          </div>
          <div className="stx-inspector-body">
            <div className="stx-inspector-title">
              {activeNode ? CONTENT[activeNode].label : 'Solar Ice-Bank Cooling'}
            </div>
            <span className="stx-inspector-metric">
              {activeNode === 'tank' ? <FaSnowflake size={10} /> : activeNode === 'house' ? <FaHouse size={10} /> : <FaSun size={10} />}
              3-Stage Apparatus
            </span>
            <div className="stx-inspector-desc">
              {activeNode
                ? CONTENT[activeNode].desc
                : 'Solar power freezes water into an insulated ice tank; cold water is then circulated to cool the house all day at very low energy draw.'}
            </div>
          </div>
          <div className="stx-inspector-footer">
            <span className="verified-tag">verified flow</span>
            <span>Battery-Free Cooling Storage</span>
          </div>
        </div>
      </div>

      <div className="stx-steps-row">
        {PROCESS_STEPS.map((step) => (
          <div key={step.code} className="stx-step-card">
            <span className="stx-step-code">{step.code}</span>
            <h4 className="stx-step-title">{step.title}</h4>
            <p className="stx-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="stx-flow-banner">
        <div className="stx-flow-icon-box">
          <FaSnowflake size={14} />
        </div>
        <div className="stx-flow-text-group">
          <span className="stx-flow-title">Cooling Sequence</span>
          <span className="stx-flow-sequence">
            Solar (or Grid / Generator / Wind) → Water Frozen in Tank → Cold Water Circulated → House Cooled → Warm Return Water Re-Chilled
          </span>
        </div>
      </div>
    </div>
  );
}
