import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
export default function ManagerDashboard() {
  const [reqs, setReqs] = useState([]);
  useEffect(() => { fetch('http://localhost:3000/api/manager/requests').then(r => r.json()).then(setReqs); }, []);
  const count = (s) => reqs.filter(r => r.status === s).length;
  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Manager Dashboard</h2>
      <div style={{ display: 'flex', gap: '10px' }}>
        <Link to="/manager/requests" style={{ flex: 1, background: '#dbeafe', padding: '15px', borderRadius: '10px', textDecoration: 'none' }}><b>New</b><h2>{count('Submitted')}</h2></Link>
        <Link to="/manager/requests" style={{ flex: 1, background: '#fef3c7', padding: '15px', borderRadius: '10px', textDecoration: 'none' }}><b>In Progress</b><h2>{count('In Repair')}</h2></Link>
        <Link to="/manager/requests" style={{ flex: 1, background: '#dcfce7', padding: '15px', borderRadius: '10px', textDecoration: 'none' }}><b>Ready</b><h2>{count('Ready')}</h2></Link>
      </div>
      <h3>Recent Requests</h3>
      {reqs.slice(-3).map(r => <p key={r.id}>{r.id} - {r.brandModel} - {r.status}</p>)}
    </div>
  );
}