import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Store, UserPlus, Building, Search, Key, LogOut } from 'lucide-react';

interface SidebarProps {
  role: 'admin' | 'user' | 'store_owner';
  userName: string;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, userName, onLogout }) => {
  const getLinks = () => {
    switch (role) {
      case 'admin':
        return [
          { to: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
          { to: '/admin/users', label: 'Users', icon: <Users className="w-5 h-5" /> },
          { to: '/admin/stores', label: 'Stores', icon: <Store className="w-5 h-5" /> },
          { to: '/admin/add-user', label: 'Add User', icon: <UserPlus className="w-5 h-5" /> },
          { to: '/admin/add-store', label: 'Add Store', icon: <Building className="w-5 h-5" /> },
        ];
      case 'user':
        return [
          { to: '/stores', label: 'Browse Stores', icon: <Search className="w-5 h-5" /> },
          { to: '/change-password', label: 'Change Password', icon: <Key className="w-5 h-5" /> },
        ];
      case 'store_owner':
        return [
          { to: '/owner', label: 'My Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
          { to: '/change-password', label: 'Change Password', icon: <Key className="w-5 h-5" /> },
        ];
      default:
        return [];
    }
  };

  return (
    <aside className="w-64 h-[calc(100vh-64px)] bg-white border-r border-gray-100 flex flex-col justify-between p-4 sticky top-16 shrink-0">
      <div className="flex flex-col gap-1.5 mt-4">
        {getLinks().map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/admin' || link.to === '/owner'}
            className={({ isActive }) =>
              isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </div>
      <div className="mt-auto border-t border-gray-100 pt-4 flex flex-col gap-2">
        <button onClick={onLogout} className="sidebar-link-inactive w-full text-red-600 hover:text-red-700 hover:bg-red-50">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
};
