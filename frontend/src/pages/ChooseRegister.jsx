import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

const ChooseRegister = () => {
  return (
    <AuthLayout>
      <div className="auth-header">
        <h1>Register</h1>
        <p>Pick how you want to join the platform.</p>
      </div>
      <div className="auth-options">
        <Link to="/user/register" className="btn btn-primary">
          Register as normal user
        </Link>
        <Link to="/food-partner/register" className="btn btn-secondary">
          Register as food partner
        </Link>
      </div>
      <div className="auth-footer">
        Already have an account? <br></br>
        <Link to="/user/login">Sign in as User</Link> <br />
        <Link to="/food-partner/login">Sign in as Food Partner</Link>
      </div>
    </AuthLayout>
  );
};

export default ChooseRegister;