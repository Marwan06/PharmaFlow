import Icon from './Icon.jsx';

export default function SectionCard({ title, subtitle, action, children, className = '' }) {
  return <section className={`section-card ${className}`}><div className="section-card-header"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action && <button className="text-button">{action}<Icon name="bi-arrow-up-right" /></button>}</div>{children}</section>;
}
