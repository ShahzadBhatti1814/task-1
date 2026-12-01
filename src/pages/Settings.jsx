import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
export default function Settings() {
  const [notif, setNotif] = useState(true);
  const nav = useNavigate();
  const logout = () => { localStorage.removeItem('user'); nav('/login'); };
  return (
    <div style={{ maxWidth: '400px', margin: 'auto' }}>
      <h2>Settings</h2>
      <label><input type="checkbox" checked={notif} onChange={() => setNotif(!notif)} /> Notifications {notif ? 'ON' : 'OFF'} (Demo only)</label>
      <p><Link to="/help">Help / FAQ par jao</Link></p>
      <button onClick={logout} style={{ background: 'red', color: 'white', padding: '10px', border: 'none', borderRadius: '8px' }}>Log Out</button>
    </div>
  );
}