import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from "../api";

function CategoryForm() {
    const [searchParams] = useSearchParams();
    const editingId = searchParams.get('id');
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [parentCategory, setParentCategory] = useState("0");
    const [categories, setCategories] = useState([]);
    const [catLoading, setCatLoading] = useState(false);
    const [catError, setCatError] = useState("");

    useEffect(() => {
        const loadCategory = async (id) => {
            try {
                setLoading(true);
                const res = await api.get(`categories/view_categories.php`, { params: { id } });
                let data = res.data;
                if (typeof data === 'string') {
                    try { data = JSON.parse(data); } catch (_) { data = {}; }
                }
                const record = Array.isArray(data?.records) ? data.records[0] : (data?.record || data);
                if (record) {
                    setName(record.category_name || "");
                    setDescription(record.category_description || "");
                    setParentCategory(record.parent_id ? String(record.parent_id) : "0");
                }
            } catch (err) {
                console.error(err);
                setMessage("Failed to load category");
            } finally {
                setLoading(false);
            }
        };
        if (editingId) loadCategory(editingId);
    }, [editingId]);

    useEffect(() => {
        const fetchCategories = async () => {
            setCatLoading(true);
            setCatError("");
            try {
                const res = await api.get("categories/view_categories.php");
                let data = res.data;
                if (typeof data === 'string') {
                    try { data = JSON.parse(data); } catch (_) { data = { records: [] }; }
                }
                const list = Array.isArray(data?.records) ? data.records : [];
                setCategories(list);
            } catch (err) {
                console.error(err);
                setCatError("Failed to load categories");
            } finally {
                setCatLoading(false);
            }
        };
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let formData;
            formData = new FormData();
            formData.append("category_name", name);
            formData.append("category_description", description);
            formData.append("parent_category", parentCategory);
            if (selectedFile) {
                formData.append("selectedFile", selectedFile);
            }

            if (editingId) {
                formData.append("id", editingId);
                await api.post("/categories/update_category.php", formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
                setMessage("Category updated successfully!");
            } else {
                await api.post("/categories/add_category.php", formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
                setMessage("Category added successfully!");
                setName("");
                setDescription("");
                setParentCategory("0");
                setSelectedFile(null);
            }
        } catch (err) {
            console.error(err);
            setMessage(editingId ? "Error updating category" : "Error adding category");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="panel">
            <div className="panel-title">{editingId ? 'Update Category' : 'Add Category'}</div>

            {message && <p className="success-text">{message}</p>}

            <form onSubmit={handleSubmit} className="form-grid" autoComplete="off">
                <div className="form-row">
                    <label htmlFor="parent_category">Parent Category</label>
                    <select
                        id="parent_category"
                        name="parent_category"
                        value={parentCategory}
                        onChange={(e) => setParentCategory(e.target.value)}
                        required
                    >
                        <option value="0">No Parent</option>
                        {(editingId ? categories.filter(c => String(c.id) !== String(editingId)) : categories)
                          .map((c) => (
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
                        placeholder="Enter Category Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <textarea
                        placeholder="Enter Category Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                        required
                    />
                </div>

                <div className="form-row">
                    <label htmlFor="selectedFile">Category Image</label>
                    <input
                        type="file"
                        id="selectedFile"
                        name="selectedFile"
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                    />
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {editingId ? 'Update Category' : 'Add Category'}
                </button>
            </form>

            <div style={{ marginTop: 16 }}>
                <Link to="/view-categories">Back to Category List</Link>
            </div>
        </div>
    );
}

export default CategoryForm;
