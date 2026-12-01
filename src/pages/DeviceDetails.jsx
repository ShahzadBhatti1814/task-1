import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function DeviceDetails() {
  const { id } = useParams();
  const [device, setDevice] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/api/devices/${id}`).then(r => r.json()).then(setDevice);
    fetch('http://localhost:3000/api/requests').then(r => r.json()).then(setHistory);
  }, [id]);

  if (!device) return <p>Loading...</p>;
  const related = history.filter(h => h.brandModel?.includes(device.model) || h.deviceType === device.deviceType);

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Device Details</h2>
      <p><b>{device.nickname || device.brand + ' ' + device.model}</b></p>
      <p>Type: {device.deviceType}</p><p>Brand: {device.brand}</p><p>Model: {device.model}</p><p>Serial: {device.serial}</p>
      <Link to={`/devices/${device.id}/edit`}><button>Edit Device</button></Link>
      <h3>Related Repair Requests</h3>
      {related.length === 0 ? <p>Is device ki koi repair history nahi hai.</p> :
        related.map(r => <div key={r.id} style={{ border: '1px solid #ddd', padding: '8px', margin: '5px 0' }}>{r.id} - {r.status} <Link to={`/requests/${r.id}`}>View</Link></div>)
      }
    </div>
  );
}