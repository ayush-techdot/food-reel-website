import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import axios from 'axios';

const UserLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
    await axios.post("/api/auth/user/login", {
      email: email,
      password: password
    },{
      withCredentials: true
    });

    navigate("/");

  };

  return (
    <AuthLayout>
      <div className="auth-header">
        <h1>Welcome Back</h1>
        <p>Sign in to your food lover's account</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="your.email@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            id="password"
            className="form-input"
            placeholder="Enter your password"
          />
        </div>

        <div className="checkbox-wrapper">
          <input
            type="checkbox"
            id="rememberMe"
            className="form-checkbox"
          />
          <label htmlFor="rememberMe">Remember me</label>
          <a href="#forgot" style={{ marginLeft: 'auto' }}>Forgot password?</a>
        </div>

        <button type="submit" className="btn btn-primary">
          Sign In
        </button>
      </form>

      <div className="auth-footer">
        Don't have an account? <a onClick={() => navigate('/user/register')}>Sign Up</a>
      </div>
    </AuthLayout>
  );
};

export default UserLogin;
