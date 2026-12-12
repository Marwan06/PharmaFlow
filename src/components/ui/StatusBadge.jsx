const statusMap = {
  Paid: 'success', Active: 'success', Healthy: 'success', Operational: 'success', Enabled: 'success', Settled: 'success', Completed: 'success', Preferred: 'success', Ready: 'success', 'On track': 'success', 'On route': 'info', Processing: 'info', 'In transit': 'info', Approved: 'info', Loading: 'warning', Pending: 'warning', Watch: 'warning', Review: 'warning', New: 'info', Scheduled: 'info', Critical: 'danger', Exception: 'danger', 'Needs review': 'danger', Draft: 'neutral', 'In review': 'warning', 'On leave': 'neutral',
};

export default function StatusBadge({ status }) {
  return <span className={`status-badge ${statusMap[status] || 'neutral'}`}><span />{status}</span>;
}
