import React from 'react';
import { LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '../ui/Badge';

interface NavbarProps {
  user?: { name: string; role: 'admin' | 'user' | 'store_owner' };
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full h-16 bg-white border-b border-gray-100 px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-brand">
          R
        </div>
        <span className="text-xl font-bold text-gray-900 tracking-tight">RateStore</span>
      </div>

      {user && (
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
              {(user.name || 'User').charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-900 leading-tight">{user.name || 'User'}</span>
              <div className="mt-0.5"><Badge role={user.role} /></div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      )}
    </motion.nav>
  );
};
