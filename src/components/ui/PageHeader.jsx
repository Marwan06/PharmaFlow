import Icon from './Icon.jsx';

export default function PageHeader({ eyebrow, title, description, action, icon, onAction, children }) {
  return (
    <div className="page-header">
      <div>
        <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="page-header-actions">
        {children}
        {action && <button className="btn btn-primary action-button" onClick={onAction}><Icon name="bi-plus-lg" /> {action}</button>}
      </div>
    </div>
  );
}
