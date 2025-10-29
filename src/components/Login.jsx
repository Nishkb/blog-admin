import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../auth';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginUser(email.trim(), password);
    if (res.ok) {
      navigate('/');
    } else {
      setError(res.message || 'Login failed');
    }
  };

  return (
    <div className="panel">
      <div className="panel-title">Please Login</div>
      {error && <div className="error-text">{error}</div>}
      <form onSubmit={handleSubmit} className="form-grid" autoComplete="off">
        <div className="form-row">
          <input
            type="email"
            placeholder="Enter Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="submit-btn">Login</button>
      </form>
      <div style={{ marginTop: 16 }}>
        <Link to="/signup">Create an account</Link>
      </div>
    </div>
  );
}

export default Login;