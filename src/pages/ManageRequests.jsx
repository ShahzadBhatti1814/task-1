import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
export default function ManageRequests() {
  const [list, setList] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  useEffect(() => { fetch('http://localhost:3000/api/manager/requests').then(r => r.json()).then(setList); }, []);
  const filtered = list.filter(r => (filter === 'All' || r.status === filter) && r.id.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ maxWidth: '700px', margin: 'auto' }}>
      <h2>Manage Requests</h2>
      <input placeholder="ID se search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option><option>Submitted</option><option>In Repair</option><option>Ready</option><option>Completed</option></select>
      <table style={{ width: '100%', marginTop: '10px' }} border="1"><thead><tr><th>ID</th><th>Device</th><th>Date</th><th>Status</th><th></th></tr></thead>
        <tbody>{filtered.map(r => <tr key={r.id}><td>{r.id}</td><td>{r.brandModel}</td><td>{new Date(r.createdAt).toLocaleDateString()}</td><td>{r.status}</td><td><Link to={`/manager/requests/${r.id}`}>Open</Link></td></tr>)}</tbody>
      </table>
    </div>
  );
}