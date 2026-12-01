import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function MyDevices() {
  const [devices, setDevices] = useState([]);
  useEffect(() => {
    fetch('http://localhost:3000/api/devices').then(r => r.json()).then(setDevices);
  }, []);

  if (devices.length === 0) return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>📱 My Devices</h2>
      <p>Abhi koi device save nahi hai.</p>
      <Link to="/devices/new"><button>Add Your First Device</button></Link>
    </div>
  );

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>My Devices</h2>
      <Link to="/devices/new"><button>+ Add Device</button></Link>
      {devices.map(d => (
        <div key={d.id} style={{ border: '1px solid #ddd', padding: '12px', margin: '10px 0', borderRadius: '10px' }}>
          <b>{d.nickname || d.brand + ' ' + d.model}</b> - {d.deviceType}
          <p>{d.brand} {d.model} | Serial: {d.serial || 'N/A'}</p>
          <Link to={`/devices/${d.id}`}><button>View Details</button></Link>{' '}
          <Link to={`/devices/${d.id}/edit`}><button>Edit</button></Link>
        </div>
      ))}
    </div>
  );
}