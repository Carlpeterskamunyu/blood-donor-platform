import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'antd';

export default function LoginPrompt({ message, title = 'Sign in required' }) {
  return (
    <div className="lf-page">
      <div className="lf-login-prompt">
        <div className="lf-login-prompt-icon">🔐</div>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="lf-login-prompt-actions">
          <Link to="/login"><Button type="primary" size="large" className="lf-btn-primary">Log In</Button></Link>
          <Link to="/register"><Button size="large">Register</Button></Link>
        </div>
      </div>
    </div>
  );
}
