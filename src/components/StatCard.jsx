import { TrendUpIcon, TrendDownIcon, TrendFlatIcon } from './Icons.jsx';

export default function StatCard({ label, value, deltaLabel, direction = 'flat', icon: Icon }) {
  const TrendIcon = direction === 'up' ? TrendUpIcon : direction === 'down' ? TrendDownIcon : TrendFlatIcon;
  return (
    <div className="neu stat-card">
      {Icon && (
        <div className="stat-icon">
          <Icon style={{ color: 'var(--ink-violet-soft)' }} />
        </div>
      )}
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {deltaLabel && (
        <div className={`stat-trend ${direction}`}>
          <TrendIcon />
          <span>{deltaLabel}</span>
        </div>
      )}
    </div>
  );
}
