import React from 'react';
import { Shield, User, Store } from 'lucide-react';

interface BadgeProps {
  role: 'admin' | 'user' | 'store_owner';
}

export const Badge: React.FC<BadgeProps> = ({ role }) => {
  if (role === 'admin') {
    return (
      <span className="badge-admin">
        <Shield className="w-3 h-3 mr-1" /> Admin
      </span>
    );
  }
  if (role === 'store_owner') {
    return (
      <span className="badge-owner">
        <Store className="w-3 h-3 mr-1" /> Store Owner
      </span>
    );
  }
  return (
    <span className="badge-user">
      <User className="w-3 h-3 mr-1" /> User
    </span>
  );
};
