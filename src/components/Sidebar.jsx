import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, logout } from '../auth';

function Sidebar() {
  const navigate = useNavigate();
  const authed = isAuthenticated();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <div className='sidebar'>
      {authed ? (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/add-category">Add Categories</Link>
          <Link to="/view-categories">View Category</Link>
          <Link to="/add-articles">Add Articles</Link>
          <Link to="/view-articles">View Articles</Link>
          <button onClick={handleLogout} style={{
            color:'#fff', background:'#436da4', border:'1px solid #3f6a9a', borderRadius:2, padding:'8px 10px', textAlign:'left'
          }}>Log Out</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </>
      )}
    </div>
  );
}

export default Sidebar;