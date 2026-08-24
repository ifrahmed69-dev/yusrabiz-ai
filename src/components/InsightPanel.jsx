import { SparkIcon, AlertIcon, InfoIcon } from './Icons.jsx';

function renderNarrative(text) {
  // Turns **bold** markers from the insight engine into <strong> tags
  // without pulling in a markdown dependency.
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((chunk, i) => (i % 2 === 1 ? <strong key={i}>{chunk}</strong> : <span key={i}>{chunk}</span>));
}

export default function InsightPanel({ report, loading }) {
  return (
    <div className="glass insight-card">
      <div className="insight-kicker">
        <span className="pulse-dot" />
        AI Business Insight
      </div>

      {loading ? (
        <div>
          <div className="shimmer-line" style={{ width: '95%' }} />
          <div className="shimmer-line" style={{ width: '80%' }} />
          <div className="shimmer-line" style={{ width: '60%' }} />
        </div>
      ) : (
        <>
          <p className="insight-body">
            <SparkIcon style={{ width: 15, height: 15, verticalAlign: '-2px', marginRight: 6, color: 'var(--ink-violet-soft)' }} />
            {renderNarrative(report.narrative)}
          </p>
          <div className="insight-reco">
            <AlertIcon />
            <span>{report.recommendation}</span>
          </div>
        </>
      )}

      <div className="disclaimer">
        <InfoIcon />
        <span>Generated from your recorded data using simple rule-based analysis. It's meant to support your judgment, not replace it.</span>
      </div>
    </div>
  );
}
