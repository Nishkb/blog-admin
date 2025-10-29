import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'https://acesoftech.co.in/API/blog_api/add-article.php';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}?mode=view_all`);
      let data;
      try {
        data = await res.json();
      } catch (_) {
        const txt = await res.text();
        try {
          data = JSON.parse(txt);
        } catch (_) {
          data = { data: [] };
        }
      }
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.posts)
            ? data.posts
            : [];
      setPosts(list);
    } catch (err) {
      setError('Failed to load articles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this article?')) return;
    setError('');
    setSuccess('');
    try {
      const body = new URLSearchParams({ mode: 'delete', id });
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });

      let result;
      try {
        result = await res.json();
      } catch (_) {
        const txt = await res.text();
        result = { message: txt };
      }
      if (res.ok) {
        setSuccess('Article deleted successfully.');
        setPosts(prev => prev.filter(p => (p.id ?? p._id) !== id));
      } else {
        setError(result?.message || 'Delete failed.');
      }
    } catch (err) {
      setError('Network or server error.');
    }
  };

  return (
    <div className="panel">
      <div className="panel-title">Article List</div>
      {error && <div className="error-text">{error}</div>}
      {success && <div className="success-text">{success}</div>}

      {loading ? (
        <div>Loading...</div>
      ) : posts.length === 0 ? (
        <div>No articles found.</div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Title</th>
                <th>Description</th>
                <th>Image</th>
                <th>Delete | Update</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p, idx) => (
                <tr key={p.id ?? p._id}>
                  <td>{idx + 1}</td>
                  <td>{p.post_title}</td>
                  <td>{p.post_description}</td>
                  <td>{p.location}</td>
                  <td>
                    <button onClick={() => handleDelete(p.id ?? p._id)} style={{ marginRight: 8 }}>Delete</button>
                    <Link to={`/add-articles?id=${p.id ?? p._id}`}>Update</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        <Link to="/add-articles">Add Articles</Link>
      </div>
    </div>
  );
}

export default PostList;