import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ChangePasswordModal from './ChangePasswordModal';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <>
      <nav className="bg-white shadow-md p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-6 items-center">
            <h1 className="text-xl font-bold text-blue-600">StoreRating App</h1>
            
            {user.role === 'admin' && (
              <div className="flex space-x-4">
                <Link to="/admin" className="text-gray-600 hover:text-blue-600 font-medium">Dashboard</Link>
                <Link to="/admin/users" className="text-gray-600 hover:text-blue-600 font-medium">Users</Link>
                <Link to="/admin/stores" className="text-gray-600 hover:text-blue-600 font-medium">Stores</Link>
              </div>
            )}
            
            {user.role === 'user' && (
              <div className="flex space-x-4">
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium">Stores</Link>
              </div>
            )}
            
            {user.role === 'store_owner' && (
              <div className="flex space-x-4">
                <Link to="/store-owner/dashboard" className="text-gray-600 hover:text-blue-600 font-medium">Dashboard</Link>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium">
              {user.name} <span className="ml-2 text-xs bg-gray-200 px-2 py-1 rounded-full text-gray-600 uppercase">{user.role.replace('_', ' ')}</span>
            </span>
            <button onClick={() => setShowPasswordModal(true)} className="text-sm text-gray-500 hover:text-blue-600">Change Password</button>
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm transition-colors">Logout</button>
          </div>
        </div>
      </nav>
      {showPasswordModal && <ChangePasswordModal onClose={() => setShowPasswordModal(false)} />}
    </>
  );
};

export default Navbar;
