import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import axios from 'axios';

const FoodPartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
    await axios.post("/api/auth/food-partner/login", {
      email: email,
      password: password
    },{
      withCredentials: true
    });

    navigate("/create-food");

  };

  return (
    <AuthLayout>
      <div className="auth-header">
        <h1>Restaurant Login</h1>
        <p>Manage your food partner account</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Business Email</label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="business@example.com"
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
        New to Food Reels? <a onClick={() => navigate('/food-partner/register')}>Register your business</a>
      </div>
    </AuthLayout>
  );
};

export default FoodPartnerLogin;
