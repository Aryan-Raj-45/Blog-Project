import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        <Link to="/" style={s.brand}>✍️ BlogApp</Link>
        <div style={s.links}>
          <Link to="/" style={s.link}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" style={s.link}>My Posts</Link>
              <Link to="/create" style={s.btnOutline}>+ New Post</Link>
              <button onClick={handleLogout} style={s.btnGhost}>Logout</button>
              <div style={s.avatar}>{user.name?.charAt(0).toUpperCase()}</div>
            </>
          ) : (
            <>
              <Link to="/login" style={s.link}>Login</Link>
              <Link to="/register" style={s.btn}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const s = {
  nav: { background: '#fff', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100 },
  inner: { maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  brand: { fontSize: '1.3rem', fontWeight: '800', color: '#6366f1' },
  links: { display: 'flex', alignItems: 'center', gap: '1rem' },
  link: { color: '#64748b', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' },
  btn: { background: '#6366f1', color: '#fff', padding: '0.5rem 1.1rem', borderRadius: '8px', fontSize: '0.88rem', fontWeight: '600' },
  btnOutline: { border: '1.5px solid #6366f1', color: '#6366f1', padding: '0.45rem 1rem', borderRadius: '8px', fontSize: '0.88rem', fontWeight: '600' },
  btnGhost: { background: 'none', border: 'none', color: '#64748b', fontSize: '0.9rem', fontWeight: '500' },
  avatar: { width: '34px', height: '34px', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.9rem' },
};
