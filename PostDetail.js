import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as api from '../api';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [postRes, commentsRes] = await Promise.all([api.getPost(id), api.getComments(id)]);
        setPost(postRes.data);
        setComments(commentsRes.data);
      } catch { navigate('/'); }
      finally { setLoading(false); }
    };
    load();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    await api.deletePost(id);
    navigate('/');
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await api.addComment(id, { content: commentText });
      setComments([data, ...comments]);
      setCommentText('');
    } catch { } finally { setSubmitting(false); }
  };

  const handleDeleteComment = async (cid) => {
    await api.deleteComment(cid);
    setComments(comments.filter((c) => c._id !== cid));
  };

  if (loading) return <div style={s.center}>Loading...</div>;
  if (!post) return null;

  const date = new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const isAuthor = user && post.author?._id === user._id;

  return (
    <div style={s.page}>
      <div style={s.container}>
        {/* Tags */}
        {post.tags?.length > 0 && (
          <div style={s.tags}>{post.tags.map((t) => <span key={t} style={s.tag}>{t}</span>)}</div>
        )}
        <h1 style={s.title}>{post.title}</h1>
        <div style={s.meta}>
          <div style={s.author}>
            <div style={s.avatar}>{post.author?.name?.charAt(0).toUpperCase()}</div>
            <div>
              <div style={s.authorName}>{post.author?.name}</div>
              <div style={s.date}>{date}</div>
            </div>
          </div>
          {isAuthor && (
            <div style={s.actions}>
              <Link to={`/edit/${post._id}`} style={s.editBtn}>Edit</Link>
              <button onClick={handleDelete} style={s.deleteBtn}>Delete</button>
            </div>
          )}
        </div>
        {post.coverImage && <img src={post.coverImage} alt={post.title} style={s.cover} onError={(e) => e.target.style.display = 'none'} />}
        <div style={s.content}>{post.content}</div>

        {/* Comments */}
        <div style={s.commentsSection}>
          <h2 style={s.commentsTitle}>💬 Comments ({comments.length})</h2>
          {user ? (
            <form onSubmit={handleComment} style={s.commentForm}>
              <textarea value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Share your thoughts..." style={s.commentInput} rows={3} />
              <button type="submit" disabled={submitting} style={s.commentBtn}>{submitting ? 'Posting...' : 'Post Comment'}</button>
            </form>
          ) : (
            <div style={s.loginPrompt}>
              <Link to="/login" style={s.loginLink}>Sign in</Link> to leave a comment.
            </div>
          )}
          <div style={s.commentsList}>
            {comments.map((c) => (
              <div key={c._id} style={s.comment}>
                <div style={s.commentAvatar}>{c.author?.name?.charAt(0).toUpperCase()}</div>
                <div style={s.commentBody}>
                  <div style={s.commentMeta}>
                    <span style={s.commentAuthor}>{c.author?.name}</span>
                    <span style={s.commentDate}>{new Date(c.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                  </div>
                  <p style={s.commentText}>{c.content}</p>
                </div>
                {user && c.author?._id === user._id && (
                  <button onClick={() => handleDeleteComment(c._id)} style={s.commentDelete}>🗑️</button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#f8fafc', padding: '2.5rem 1.5rem' },
  container: { maxWidth: '760px', margin: '0 auto' },
  center: { textAlign: 'center', padding: '4rem', color: '#94a3b8' },
  tags: { display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' },
  tag: { background: '#ede9fe', color: '#6366f1', fontSize: '0.75rem', fontWeight: '600', padding: '0.25rem 0.75rem', borderRadius: '99px' },
  title: { fontSize: '2.2rem', fontWeight: '800', color: '#1e293b', lineHeight: 1.25, marginBottom: '1.25rem' },
  meta: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' },
  author: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  avatar: { width: '42px', height: '42px', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' },
  authorName: { fontWeight: '700', fontSize: '0.95rem', color: '#1e293b' },
  date: { fontSize: '0.8rem', color: '#94a3b8' },
  actions: { display: 'flex', gap: '0.5rem' },
  editBtn: { background: '#f1f5f9', color: '#374151', padding: '0.45rem 1rem', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '600' },
  deleteBtn: { background: '#fef2f2', color: '#dc2626', border: 'none', padding: '0.45rem 1rem', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '600' },
  cover: { width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '14px', marginBottom: '2rem' },
  content: { fontSize: '1.05rem', color: '#334155', lineHeight: 1.85, whiteSpace: 'pre-wrap', background: '#fff', padding: '2rem', borderRadius: '14px', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' },
  commentsSection: { marginTop: '3rem' },
  commentsTitle: { fontSize: '1.2rem', fontWeight: '700', color: '#1e293b', marginBottom: '1.25rem' },
  commentForm: { display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' },
  commentInput: { padding: '0.75rem 1rem', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '0.95rem', resize: 'vertical', background: '#fff' },
  commentBtn: { alignSelf: 'flex-end', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.6rem 1.5rem', fontWeight: '700', fontSize: '0.9rem' },
  loginPrompt: { background: '#fff', padding: '1rem 1.25rem', borderRadius: '10px', color: '#64748b', marginBottom: '1.5rem', fontSize: '0.9rem' },
  loginLink: { color: '#6366f1', fontWeight: '600' },
  commentsList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  comment: { display: 'flex', gap: '0.75rem', background: '#fff', padding: '1rem 1.25rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' },
  commentAvatar: { width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.85rem', flexShrink: 0 },
  commentBody: { flex: 1 },
  commentMeta: { display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.3rem' },
  commentAuthor: { fontWeight: '700', fontSize: '0.88rem', color: '#1e293b' },
  commentDate: { fontSize: '0.75rem', color: '#94a3b8' },
  commentText: { fontSize: '0.92rem', color: '#334155' },
  commentDelete: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', alignSelf: 'flex-start', opacity: 0.6 },
};
