import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import StatusTimeline from '../components/StatusTimeline';

export default function RequestDetails() {
  const { id } = useParams();
  const [req, setReq] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/requests/${id}`)
      .then(r => r.json()).then(setReq);
  }, [id]);

  if (!req) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Request Details</h2>
      <p><b>Request ID:</b> {req.id}</p>
      <p><b>Date:</b> {req.createdAt || 'Today'}</p>
      <p><b>Device:</b> {req.deviceType} - {req.brandModel}</p>
      <p><b>Problem:</b> {req.problem}</p>
      <p><b>Description:</b> {req.description}</p>
      <StatusTimeline currentStatus={req.status || 'Submitted'} />
    </div>
  );
}