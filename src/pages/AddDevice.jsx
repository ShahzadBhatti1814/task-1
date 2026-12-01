import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function AddDevice() {
  const { id } = useParams(); // Agar id hai to Edit mode hai
  const isEdit = !!id;
  const [form, setForm] = useState({ deviceType: '', brand: '', model: '', serial: '', nickname: '' });
  const nav = useNavigate();

  // Edit ke liye purani values load karna - PDF ka rule
  useEffect(() => {
    if (isEdit) fetch(`http://localhost:3000/api/devices/${id}`).then(r => r.json()).then(setForm);
  }, [id, isEdit]);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.deviceType || !form.brand || !form.model) {
      alert('Type, Brand, Model zaroori hain!');
      return;
    }
    const url = isEdit ? `http://localhost:3000/api/devices/${id}` : 'http://localhost:3000/api/devices';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (res.ok) { alert(isEdit ? '✅ Device update ho gaya!' : '✅ Device save ho gaya!'); nav('/devices'); }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: '500px', margin: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <h2>{isEdit ? 'Edit Device' : 'Add Device'}</h2>
      <select value={form.deviceType} onChange={(e) => setForm({ ...form, deviceType: e.target.value })}>
        <option value="">Device Type *</option><option>Mobile</option><option>Laptop</option><option>Tablet</option>
      </select>
      <input placeholder="Brand * e.g. Apple" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
      <input placeholder="Model * e.g. iPhone 15" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
      <input placeholder="Serial / Label (optional)" value={form.serial} onChange={(e) => setForm({ ...form, serial: e.target.value })} />
      <input placeholder="Nickname (optional) e.g. Mera Phone" value={form.nickname} onChange={(e) => setForm({ ...form, nickname: e.target.value })} />
      <button type="submit">{isEdit ? 'Save Changes' : 'Save Device'}</button>
    </form>
  );
}