import './StatCard.css';

function StatCard({ title, value, trend, isPositive, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        {icon}
      </div>

      <div className="stat-info">
        <h2>{value}</h2>
        <p>{title}</p>
      </div>

      {trend && (
        <span className={`stat-trend ${isPositive ? 'positive' : 'negative'}`}>
          {trend}
        </span>
      )}
    </div>
  );
}

export default StatCard;