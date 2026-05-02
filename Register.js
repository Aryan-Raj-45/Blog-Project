import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register, loading, error, setError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => { setError(''); setForm({ ...form, [e.target.name]: e.target.value }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    const ok = await register(form.name, form.email, form.password);
    if (ok) navigate('/');
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>✍️</div>
        <h1 style={s.title}>Create account</h1>
        <p style={s.sub}>Join our community of writers</p>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" style={s.input} required />
          </div>
          <div style={s.field}>
            <label style={s.label}>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" style={s.input} required />
          </div>
          <div style={s.field}>
            <label style={s.label}>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min 6 characters" style={s.input} required />
          </div>
          <button type="submit" disabled={loading} style={s.btn}>{loading ? 'Creating...' : 'Create Account'}</button>
        </form>
        <p style={s.footer}>Already have an account? <Link to="/login" style={s.footerLink}>Sign in</Link></p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '2rem' },
  card: { background: '#fff', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', width: '100%', maxWidth: '420px' },
  logo: { fontSize: '2.5rem', textAlign: 'center', marginBottom: '1rem' },
  title: { fontSize: '1.6rem', fontWeight: '800', textAlign: 'center', color: '#1e293b' },
  sub: { color: '#64748b', textAlign: 'center', marginBottom: '1.5rem', fontSize: '0.9rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.35rem' },
  label: { fontSize: '0.83rem', fontWeight: '600', color: '#374151' },
  input: { padding: '0.65rem 0.9rem', border: '1.5px solid #e2e8f0', borderRadius: '9px', fontSize: '0.95rem' },
  btn: { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', border: 'none', borderRadius: '9px', padding: '0.75rem', fontSize: '1rem', fontWeight: '700', marginTop: '0.25rem' },
  error: { background: '#fef2f2', color: '#dc2626', padding: '0.65rem 1rem', borderRadius: '8px', fontSize: '0.88rem', marginBottom: '0.5rem' },
  footer: { textAlign: 'center', marginTop: '1.25rem', fontSize: '0.88rem', color: '#64748b' },
  footerLink: { color: '#6366f1', fontWeight: '600' },
};
