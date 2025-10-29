import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupUser, loginUser } from '../auth';

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const res = signupUser(email.trim(), password);
    if (res.ok) {
      setSuccess('Account created. Logging you in...');
      const login = loginUser(email.trim(), password);
      if (login.ok) navigate('/');
    } else {
      setError(res.message || 'Signup failed');
    }
  };

  return (
    <div className="panel">
      <div className="panel-title">Create Account</div>
      {error && <div className="error-text">{error}</div>}
      {success && <div className="success-text">{success}</div>}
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
        <button type="submit" className="submit-btn">Sign Up</button>
      </form>
      <div style={{ marginTop: 16 }}>
        <Link to="/login">Back to Login</Link>
      </div>
    </div>
  );
}

export default Signup;