// Button, Input, SummaryCard, PageHeader - Ye sab Manager banata hai
export function PageHeader({ title, subtitle }) {
  return <div><h2 style={{ margin: 0 }}>{title}</h2><p style={{ color: '#666' }}>{subtitle}</p></div>;
}
export function SummaryCard({ title, value, color }) {
  return <div style={{ flex: 1, background: color || '#eef2ff', padding: '15px', borderRadius: '12px' }}><p>{title}</p><h2>{value}</h2></div>;
}
export function AppButton({ children, onClick }) {
  return <button onClick={onClick} style={{ background: '#2563eb', color: 'white', padding: '10px 18px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>{children}</button>;
}