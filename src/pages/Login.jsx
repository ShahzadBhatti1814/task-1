import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const nav = useNavigate();

  const login = (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Email aur Password dono bharo!'); return; }
    // Demo Account - PDF me likha hai
    if (email === 'demo@fixflow.com' && password === '123456') {
      localStorage.setItem('user', email);
      nav('/dashboard');
    } else {
      setError('Galat email ya password! Demo: demo@fixflow.com / 123456');
    }
  };

  return (
    <form onSubmit={login} style={{ maxWidth: '400px', margin: '50px auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit" style={{ background: '#2563eb', color: 'white', padding: '10px', border: 'none', borderRadius: '8px' }}>Login</button>
      <Link to="/signup">Sign Up par jao</Link>
      <p style={{ fontSize: '12px', color: '#666' }}>Demo: demo@fixflow.com / 123456</p>
    </form>
  );
}