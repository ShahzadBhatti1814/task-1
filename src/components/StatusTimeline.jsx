export default function StatusTimeline({ currentStatus }) {
  const steps = ["Submitted", "Received", "Inspection", "In Repair", "Ready", "Completed"];
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div style={{ display: 'flex', gap: '5px', margin: '15px 0' }}>
      {steps.map((step, i) => (
        <div key={step} style={{
          flex: 1, textAlign: 'center', padding: '10px', borderRadius: '8px',
          background: i <= currentIndex ? '#2563eb' : '#e5e7eb',
          color: i <= currentIndex ? 'white' : '#333',
          fontSize: '12px', fontWeight: 'bold'
        }}>
          {i + 1}. {step} {i === currentIndex ? '← Ab Yahan' : ''}
        </div>
      ))}
    </div>
  );
}