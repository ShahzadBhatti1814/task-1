import { useEffect, useState } from 'react';
export default function Profile() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  useEffect(() => { fetch('http://localhost:3000/api/profile').then(r => r.json()).then(setForm); }, []);
  const save = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:3000/api/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    alert('✅ Profile save ho gaya!');
  };
  return (
    <form onSubmit={save} style={{ maxWidth: '400px', margin: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <h2>My Profile</h2>
      <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <button type="submit">Save Profile</button>
    </form>
  );
}