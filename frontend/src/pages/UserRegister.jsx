import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import axios from 'axios';

const UserRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const firstName = e.target.firstName.value.trim();
    const lastName = e.target.lastName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    const response = await axios.post("/api/auth/user/register", {
      fullName: firstName + " " + lastName,
      email: email,
      password: password
    },{
      withCredentials: true
    });

    console.log(response.data);

    navigate("/");

  };

  return (
    <AuthLayout>
      <div className="auth-header">
        <h1>Create Your Account</h1>
        <p>Join us and discover amazing food experiences</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="firstName" className="form-label">First Name</label>
          <input
            type="text"
            id="firstName"
            className="form-input"
            placeholder="Enter your first name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName" className="form-label">Last Name</label>
          <input
            type="text"
            id="lastName"
            className="form-input"
            placeholder="Enter your last name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="your.email@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            id="password"
            className="form-input"
            placeholder="Create a strong password"
            required
          />
          <p className="helper-text">At least 8 characters with mix of letters and numbers</p>
        </div>

        <div className="checkbox-wrapper">
          <input
            type="checkbox"
            id="agreeToTerms"
            className="form-checkbox"
            required
          />
          <label htmlFor="agreeToTerms">
            I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
          </label>
        </div>

        <button type="submit" className="btn btn-primary">
          Create Account
        </button>
      </form>

      <div className="auth-footer">
        Already have an account? <a onClick={() => navigate('/user/login')}>Sign In</a>
        <br style={{ margin: 'var(--spacing-sm)' }} />
        Want to register your food business instead? <a onClick={() => navigate('/food-partner/register')}>Register as Food Partner</a>
      </div>
    </AuthLayout>
  );
};

export default UserRegister;
