import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as api from '../api';

export default function CreatePost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState({ title: '', content: '', coverImage: '', tags: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.getPost(id).then(({ data }) => {
        setForm({ title: data.title, content: data.content, coverImage: data.coverImage || '', tags: data.tags?.join(', ') || '' });
      }).catch(() => navigate('/'));
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) { setError('Title and content are required'); return; }
    setLoading(true); setError('');
    try {
      const payload = { ...form, tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [] };
      if (isEdit) { await api.updatePost(id, payload); navigate(`/post/${id}`); }
      else { const { data } = await api.createPost(payload); navigate(`/post/${data._id}`); }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save post');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.container}>
        <h1 style={s.title}>{isEdit ? '✏️ Edit Post' : '✍️ Write New Post'}</h1>
        {error && <div style={s.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Title *</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="Your amazing post title..." style={s.input} />
          </div>
          <div style={s.field}>
            <label style={s.label}>Cover Image URL</label>
            <input name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://example.com/image.jpg" style={s.input} />
          </div>
          <div style={s.field}>
            <label style={s.label}>Tags (comma separated)</label>
            <input name="tags" value={form.tags} onChange={handleChange} placeholder="technology, react, javascript" style={s.input} />
          </div>
          <div style={s.field}>
            <label style={s.label}>Content *</label>
            <textarea name="content" value={form.content} onChange={handleChange} placeholder="Write your post content here..." style={s.textarea} rows={16} />
          </div>
          <div style={s.actions}>
            <button type="button" onClick={() => navigate(-1)} style={s.cancelBtn}>Cancel</button>
            <button type="submit" disabled={loading} style={s.btn}>{loading ? 'Saving...' : isEdit ? 'Update Post' : 'Publish Post'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#f8fafc', padding: '2.5rem 1.5rem' },
  container: { maxWidth: '760px', margin: '0 auto' },
  title: { fontSize: '1.8rem', fontWeight: '800', color: '#1e293b', marginBottom: '1.5rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.2rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { fontSize: '0.85rem', fontWeight: '600', color: '#374151' },
  input: { padding: '0.7rem 1rem', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '0.95rem', background: '#fff' },
  textarea: { padding: '0.9rem 1rem', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '0.95rem', resize: 'vertical', background: '#fff', lineHeight: 1.7 },
  actions: { display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '0.5rem' },
  btn: { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', border: 'none', borderRadius: '10px', padding: '0.75rem 2rem', fontSize: '1rem', fontWeight: '700' },
  cancelBtn: { background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '10px', padding: '0.75rem 1.5rem', fontSize: '1rem', fontWeight: '600' },
  error: { background: '#fef2f2', color: '#dc2626', padding: '0.65rem 1rem', borderRadius: '8px', fontSize: '0.88rem' },
};
