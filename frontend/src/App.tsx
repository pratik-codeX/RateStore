import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { AdminLayout } from './layouts/AdminLayout';

import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UsersList } from './pages/admin/UsersList';
import { AddUser } from './pages/admin/AddUser';
import { StoresList } from './pages/admin/StoresList';
import { AddStore } from './pages/admin/AddStore';

import StoresPage from './pages/user/StoresPage';
import { OwnerDashboard } from './pages/storeOwner/OwnerDashboard';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UsersList />} />
              <Route path="add-user" element={<AddUser />} />
              <Route path="stores" element={<StoresList />} />
              <Route path="add-store" element={<AddStore />} />
            </Route>
          </Route>

          {/* User Routes */}
          <Route element={<ProtectedRoute allowedRoles={['user']} />}>
            <Route path="/stores" element={<StoresPage />} />
          </Route>

          {/* Store Owner Routes */}
          <Route element={<ProtectedRoute allowedRoles={['store_owner']} />}>
            <Route path="/store-owner/dashboard" element={<OwnerDashboard />} />
          </Route>

          {/* Catch-all Route for 404s */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
