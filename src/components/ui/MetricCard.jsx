import Icon from './Icon.jsx';
export default function MetricCard({ label, value, change = '', tone = 'blue', icon }) {
  return <div className={`metric-card tone-${tone}`}><div className="metric-top"><span>{label}</span>{icon && <div className="metric-icon"><Icon name={icon}/></div>}</div><div className="metric-value">{typeof value === 'number' ? new Intl.NumberFormat(document.documentElement.lang === 'ar' ? 'ar-EG' : 'en-US').format(value) : value}</div>{change && <div className="metric-change"><Icon name={change.startsWith('-') ? 'bi-arrow-down-right' : 'bi-arrow-up-right'}/>{change}</div>}</div>;
}
