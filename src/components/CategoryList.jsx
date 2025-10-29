import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from "../api";

function CategoryList() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchCategories = async () => {
        try {
            const res = await api.get("categories/view_categories.php");
            let data = res.data;
            if (typeof data === 'string') {
                try { data = JSON.parse(data); } catch (_) { data = { records: [] }; }
            }
            const list = Array.isArray(data?.records)
                ? data.records
                : Array.isArray(data)
                    ? data
                    : Array.isArray(data?.data)
                        ? data.data
                        : [];
            setCategories(list);
            setError("");
            setSuccess("");
        } catch (err) {
            console.error(err);
            setError("Failed to load categories");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            const res = await api.get(`categories/delete_category.php`, { params: { id } });
            const data = res?.data;
            const ok = (res.status >= 200 && res.status < 300) && (data?.status === 'success' || typeof data === 'string');
            if (ok) {
                setCategories(prev => prev.filter((cat) => (cat.id ?? cat._id ?? cat.category_id) !== id));
                setSuccess('Category deleted successfully.');
                setError('');
            } else {
                const msg = data?.message || 'Error deleting category';
                alert(msg);
            }
        } catch (err) {
            console.error(err);
            alert("Error deleting category");
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return(
        <div className="panel">
            <div className="panel-title">Category List</div>
            {loading && <p>Loading Categories...</p>}
            {error && <p className='error-text'>{error}</p>}
            {success && <p className='success-text'>{success}</p>}
            {(!loading && categories.length === 0) ? (
                <p>No categories found</p>
            ) : (
                <div className='table-wrap'>
                    <table className='table'>
                        <thead>
                            <tr>
                                <th>Sr No</th>
                                <th>Category Name</th>
                                <th>Description</th>
                                <th>Delete | Update</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((cat, idx) => {
                                const cid = cat.id ?? cat._id ?? cat.category_id ?? idx;
                                return (
                                    <tr key={cid}>
                                        <td>{idx + 1}</td>
                                        <td>{cat.name ?? cat.category_name ?? ''}</td>
                                        <td>{cat.description ?? cat.category_description ?? ''}</td>
                                        <td>
                                            <button onClick={() => handleDelete(cid)} style={{ marginRight: 8 }}>Delete</button>
                                            <Link to={`/add-category?id=${cid}`}>Update</Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            <div style={{ marginTop: 16 }}>
                <Link to="/add-category">Add Categories</Link>
            </div>
        </div>
    );
}

export default CategoryList;