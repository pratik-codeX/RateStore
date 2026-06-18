import React from 'react';
import { Link } from 'react-router-dom';

const UnauthorizedPage: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
      <h1>403 - Unauthorized</h1>
      <p>You do not have permission to view this page.</p>
      <Link to="/login" style={{ color: '#007bff', textDecoration: 'none' }}>Go back to Login</Link>
    </div>
  );
};

export default UnauthorizedPage;
