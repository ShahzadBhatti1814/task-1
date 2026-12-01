import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
export default function ManagerRequestDetails() {
  const { id } = useParams();
  const [req, setReq] = useState(null);
  const [status, setStatus] = useState('');
  useEffect(() => { fetch(`http://localhost:3000/api/requests/${id}`).then(r => r.json()).then(d => { setReq(d); setStatus(d.status); }); }, [id]);
  const save = async () => {
    await fetch(`http://localhost:3000/api/requests/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
    alert('✅ Status update ho gaya! Ab customer ke Track page par bhi yehi dikhega.');
  };
  if (!req) return <p>Loading...</p>;
  return (
    <div style={{ maxWidth: '500px', margin: 'auto' }}>
      <h2>Manager - Request {req.id}</h2>
      <p>Device: {req.brandModel}</p><p>Problem: {req.problem}</p><p>Contact: {req.contact}</p>
      <label>Status Change Karo:</label>
      <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: '100%', padding: '8px' }}>
        <option>Submitted</option><option>Received</option><option>Inspection</option><option>In Repair</option><option>Ready</option><option>Completed</option>
      </select>
      <button onClick={save} style={{ marginTop: '10px', background: '#2563eb', color: 'white', padding: '10px', border: 'none', borderRadius: '8px' }}>Update Status & Save</button>
    </div>
  );
}