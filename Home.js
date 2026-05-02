import React, { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import * as api from '../api';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchPosts = async (q = '') => {
    setLoading(true);
    try {
      const { data } = await api.getPosts(q ? { search: q } : {});
      setPosts(data);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPosts(search);
  };

  return (
    <div style={s.page}>
      {/* Hero */}
      <div style={s.hero}>
        <h1 style={s.heroTitle}>Stories Worth Reading</h1>
        <p style={s.heroSub}>Discover insightful articles from our community of writers.</p>
        <form onSubmit={handleSearch} style={s.searchForm}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts..."
            style={s.searchInput}
          />
          <button type="submit" style={s.searchBtn}>Search</button>
        </form>
      </div>

      {/* Posts Grid */}
      <div style={s.container}>
        {loading ? (
          <div style={s.center}>Loading posts...</div>
        ) : posts.length === 0 ? (
          <div style={s.center}>
            <div style={{ fontSize: '3rem' }}>📝</div>
            <p>No posts found. Be the first to write!</p>
          </div>
        ) : (
          <div style={s.grid}>
            {posts.map((p) => <PostCard key={p._id} post={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh' },
  hero: { background: 'linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)', padding: '4rem 1.5rem', textAlign: 'center' },
  heroTitle: { fontSize: '2.8rem', fontWeight: '800', color: '#fff', marginBottom: '0.75rem' },
  heroSub: { fontSize: '1.1rem', color: 'rgba(255,255,255,0.85)', marginBottom: '2rem' },
  searchForm: { display: 'flex', maxWidth: '500px', margin: '0 auto', gap: '0.5rem' },
  searchInput: { flex: 1, padding: '0.75rem 1.1rem', borderRadius: '10px', border: 'none', fontSize: '0.95rem' },
  searchBtn: { padding: '0.75rem 1.5rem', background: '#fff', color: '#6366f1', border: 'none', borderRadius: '10px', fontWeight: '700', fontSize: '0.95rem' },
  container: { maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' },
  center: { textAlign: 'center', padding: '4rem', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' },
};
