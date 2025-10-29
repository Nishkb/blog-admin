import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from "../api";

const API_URL = 'https://acesoftech.co.in/API/blog_api/add-article.php';

function PostForm() {
  const [searchParams] = useSearchParams();
  const editingId = searchParams.get('id');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    post_title: '',
    post_description: '',
    category_id: '',
    location: '',
    reporter_name: ''
  });

  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(false);
  const [catError, setCatError] = useState('');

  useEffect(() => {
    const fetchSingle = async (id) => {
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}?mode=view&id=${id}`);
        const data = await res.json();
        const post = data?.data || data?.post || data; // accept common shapes
        if (post) {
          setFormData({
            post_title: post.post_title || '',
            post_description: post.post_description || '',
            category_id: String(post.category_id ?? ''),
            location: post.location || '',
            reporter_name: post.reporter_name || ''
          });
        }
      } catch (err) {
        setError('Failed to load article.');
      } finally {
        setLoading(false);
      }
    };
    if (editingId) fetchSingle(editingId);
  }, [editingId]);

  useEffect(() => {
    const fetchCategories = async () => {
      setCatLoading(true);
      setCatError('');
      try {
        const res = await api.get("categories/view_categories.php");
        let data = res.data;
        if (typeof data === 'string') {
          try { data = JSON.parse(data); } catch (_) { data = { records: [] }; }
        }
        const list = Array.isArray(data?.records) ? data.records : [];
        setCategories(list);
      } catch (err) {
        setCatError('Failed to load categories.');
      } finally {
        setCatLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const normalizePayload = (data) => ({
    post_title: data.post_title?.trim() || '',
    post_description: data.post_description?.trim() || '',
    category_id: Number(data.category_id) || 0,
    location: data.location?.trim() || '',
    reporter_name: data.reporter_name?.trim() || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const payload = editingId
        ? { mode: 'update', id: Number(editingId), ...normalizePayload(formData) }
        : { mode: 'add', ...normalizePayload(formData) };

      const body = new URLSearchParams(payload);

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
        setSuccess(editingId ? 'Article updated successfully.' : 'Article added successfully.');
        if (!editingId) {
          setFormData({ post_title: '', post_description: '', category_id: '', location: '', reporter_name: '' });
        }
      } else {
        setError(result?.message || 'Operation failed.');
      }
    } catch (err) {
      setError('Network or server error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-title">Add Articles</div>
      {error && <div className="error-text">{error}</div>}
      {success && <div className="success-text">{success}</div>}

      <form onSubmit={handleSubmit} className="form-grid" autoComplete="off">
        <div className="form-row">
          <label htmlFor="category_id">Category</label>
          <select
            id="category_id"
            name="category_id"
            value={formData.category_id || ''}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c.id} value={String(c.id)}>
                {c.category_name}
              </option>
            ))}
          </select>
          {catLoading && <small style={{ color: '#fff' }}>Loading categories...</small>}
          {catError && <small className="error-text">{catError}</small>}
        </div>

        <div className="form-row">
          <input
            type="text"
            name="post_title"
            value={formData.post_title || ''}
            onChange={handleChange}
            placeholder="Article Title"
            autoComplete="off"
            required
          />
        </div>

        <div className="form-row">
          <textarea
            name="post_description"
            value={formData.post_description || ''}
            onChange={handleChange}
            placeholder="Description"
            rows={4}
            autoComplete="off"
            required
          />
        </div>

        <div className="form-row">
          <input
            type="text"
            name="location"
            value={formData.location || ''}
            onChange={handleChange}
            placeholder="Select Image (use location field)"
            autoComplete="off"
            required
          />
        </div>

        <div className="form-row">
          <input
            type="text"
            name="reporter_name"
            value={formData.reporter_name || ''}
            onChange={handleChange}
            placeholder="Reporter Name"
            autoComplete="off"
            required
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {editingId ? 'Update' : 'Submit'}
        </button>
      </form>

      <div style={{ marginTop: 16 }}>
        <Link to="/view-articles">Go to Article List</Link>
      </div>
    </div>
  );
}

export default PostForm;