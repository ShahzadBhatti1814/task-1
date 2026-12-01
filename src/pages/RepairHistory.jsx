import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function RepairHistory() {
  const [list, setList] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  useEffect(() => { fetch('http://localhost:3000/api/requests').then(r => r.json()).then(setList); }, []);

  const filtered = list.filter(r =>
    (filter === 'All' || r.status === filter) &&
    (r.id.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Repair History</h2>
      <input placeholder="Request ID se search..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option><option>Submitted</option><option>In Repair</option><option>Ready</option><option>Completed</option>
      </select>
      {filtered.map(r => (
        <div key={r.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '8px 0' }}>
          <b>{r.id}</b> - {r.brandModel} - {r.status} - {new Date(r.createdAt).toLocaleDateString()}
          <Link to={`/requests/${r.id}`}><button style={{ marginLeft: '10px' }}>View</button></Link>
        </div>
      ))}
    </div>
  );
}