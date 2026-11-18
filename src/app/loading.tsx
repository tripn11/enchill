export default function Loading() {
  return (
    <div className="loading-screen-overlay">
      <div className="loading-center-content">
        {/* Ambient atmospheric glow */}
        <div
          className="loading-ambient-glow"
        />

        {/* Centered brand with gentle pulse */}
        <div
          className="loading-brand-stage"
        >
          <div className="brand-lockup brand-lockup-xl">
            <img src="/images/logo.png" alt="Enchill Nigeria" className="brand-logo-image" />
            <span className="brand-name">ENCHILL NIGERIA</span>
          </div>
        </div>

        {/* Custom Progress bar */}
        <div className="loading-track-bar">
          <div
            className="loading-indicator-fill"
          />
        </div>
      </div>
    </div>
  );
}

