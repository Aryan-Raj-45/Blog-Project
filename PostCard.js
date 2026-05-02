import React from 'react';
import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const date = new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div style={s.card}>
      {post.coverImage && <img src={post.coverImage} alt={post.title} style={s.img} onError={(e) => e.target.style.display='none'} />}
      <div style={s.body}>
        {post.tags?.length > 0 && (
          <div style={s.tags}>
            {post.tags.slice(0,3).map((t) => <span key={t} style={s.tag}>{t}</span>)}
          </div>
        )}
        <Link to={`/post/${post._id}`}>
          <h2 style={s.title}>{post.title}</h2>
        </Link>
        <p style={s.excerpt}>{post.excerpt}</p>
        <div style={s.footer}>
          <div style={s.author}>
            <div style={s.avatar}>{post.author?.name?.charAt(0).toUpperCase()}</div>
            <span style={s.authorName}>{post.author?.name}</span>
          </div>
          <span style={s.date}>{date}</span>
        </div>
      </div>
    </div>
  );
}

const s = {
  card: { background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 1px 6px rgba(0,0,0,0.07)', transition: 'transform 0.2s, box-shadow 0.2s', display: 'flex', flexDirection: 'column' },
  img: { width: '100%', height: '200px', objectFit: 'cover' },
  body: { padding: '1.4rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem' },
  tags: { display: 'flex', gap: '0.4rem', flexWrap: 'wrap' },
  tag: { background: '#ede9fe', color: '#6366f1', fontSize: '0.72rem', fontWeight: '600', padding: '0.2rem 0.6rem', borderRadius: '99px' },
  title: { fontSize: '1.1rem', fontWeight: '700', color: '#1e293b', lineHeight: 1.35 },
  excerpt: { fontSize: '0.88rem', color: '#64748b', flex: 1 },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' },
  author: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  avatar: { width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.75rem' },
  authorName: { fontSize: '0.82rem', fontWeight: '600', color: '#374151' },
  date: { fontSize: '0.78rem', color: '#94a3b8' },
};
