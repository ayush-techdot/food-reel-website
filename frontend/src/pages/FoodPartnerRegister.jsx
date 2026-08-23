import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import axios from 'axios';


const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.businessName.value.trim();
    const contactName = e.target.contactName.value.trim();
    const websiteUrl = e.target.websiteUrl.value.trim();
    const email = e.target.email.value.trim();
    const address = e.target.address.value.trim();
    const password = e.target.password.value.trim();

    const response = await axios.post("/api/auth/food-partner/register", {
      name: name,
      contactName: contactName,
      websiteUrl: websiteUrl,
      email: email,
      address: address,
      password: password
    },{
      withCredentials: true
    });

    console.log(response.data);

    navigate("/create-food");
  };

  return (
    <AuthLayout>
      <div className="auth-header">
        <h1>Register Your Restaurant</h1>
        <p>Join our network and grow your food business</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="businessName" className="form-label">Business Name</label>
          <input
            type="text"
            id="businessName"
            className="form-input"
            placeholder="Your restaurant or food business name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="contactName" className="form-label">Contact Name</label>
          <input
            type="text"
            id="contactName"
            className="form-input"
            placeholder="Your full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="websiteUrl" className="form-label">Your Website URL</label>
          <input
            type="url"
            id="websiteUrl"
            className="form-input"
            placeholder="https://www.yourrestaurant.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="business@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="address" className="form-label">Address</label>
          <input
            type="text"
            id="address"
            className="form-input"
            placeholder="Business address"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            id="password"
            className="form-input"
            placeholder="Create a strong password"
          />
          <p className="helper-text">At least 8 characters with mix of letters and numbers</p>
        </div>

        <div className="checkbox-wrapper">
          <input
            type="checkbox"
            id="agreeToTerms"
            className="form-checkbox"
          />
          <label htmlFor="agreeToTerms">
            I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
          </label>
        </div>

        <button type="submit" className="btn btn-primary">
          Register Business
        </button>
      </form>

      <div className="auth-footer">
        Already have an account? <a onClick={() => navigate('/food-partner/login')}>Sign In</a>
        <br style={{ margin: 'var(--spacing-sm)' }} />
        Are you a food lover instead? <a onClick={() => navigate('/user/register')}>Register as User</a>
      </div>
    </AuthLayout>
  );
};

export default FoodPartnerRegister;
