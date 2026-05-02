import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    api.getMyPosts().then(({ data }) => setPosts(data)).finally(() => setLoading(false));
  }, [user, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await api.deletePost(id);
    setPosts(posts.filter((p) => p._id !== id));
  };

  return (
    <div style={s.page}>
      <div style={s.container}>
        <div style={s.header}>
          <div>
            <h1 style={s.title}>My Posts</h1>
            <p style={s.sub}>Welcome back, {user?.name}! 👋</p>
          </div>
          <Link to="/create" style={s.newBtn}>+ New Post</Link>
        </div>

        {loading ? (
          <div style={s.center}>Loading...</div>
        ) : posts.length === 0 ? (
          <div style={s.empty}>
            <div style={{ fontSize: '3.5rem' }}>📝</div>
            <h2 style={{ fontWeight: '700', color: '#1e293b' }}>No posts yet</h2>
            <p style={{ color: '#64748b' }}>Start writing your first post!</p>
            <Link to="/create" style={s.newBtn}>Write your first post</Link>
          </div>
        ) : (
          <div style={s.list}>
            {posts.map((post) => (
              <div key={post._id} style={s.row}>
                <div style={s.rowInfo}>
                  <Link to={`/post/${post._id}`} style={s.rowTitle}>{post.title}</Link>
                  <div style={s.rowMeta}>
                    <span>{new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    {post.tags?.length > 0 && <span>· {post.tags.slice(0, 2).join(', ')}</span>}
                  </div>
                </div>
                <div style={s.rowActions}>
                  <Link to={`/edit/${post._id}`} style={s.editBtn}>Edit</Link>
                  <button onClick={() => handleDelete(post._id)} style={s.deleteBtn}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#f8fafc', padding: '2.5rem 1.5rem' },
  container: { maxWidth: '860px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' },
  title: { fontSize: '1.9rem', fontWeight: '800', color: '#1e293b' },
  sub: { color: '#64748b', marginTop: '0.25rem' },
  newBtn: { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', padding: '0.65rem 1.4rem', borderRadius: '10px', fontWeight: '700', fontSize: '0.95rem', whiteSpace: 'nowrap' },
  list: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  row: { background: '#fff', borderRadius: '12px', padding: '1.2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 5px rgba(0,0,0,0.06)', gap: '1rem' },
  rowInfo: { flex: 1 },
  rowTitle: { fontWeight: '700', color: '#1e293b', fontSize: '1rem', display: 'block', marginBottom: '0.3rem' },
  rowMeta: { display: 'flex', gap: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' },
  rowActions: { display: 'flex', gap: '0.5rem' },
  editBtn: { background: '#f1f5f9', color: '#374151', padding: '0.4rem 0.9rem', borderRadius: '7px', fontSize: '0.85rem', fontWeight: '600' },
  deleteBtn: { background: '#fef2f2', color: '#dc2626', border: 'none', padding: '0.4rem 0.9rem', borderRadius: '7px', fontSize: '0.85rem', fontWeight: '600' },
  center: { textAlign: 'center', padding: '4rem', color: '#94a3b8' },
  empty: { textAlign: 'center', padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' },
};
