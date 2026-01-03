import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart, 
  TrendingUp, 
  DollarSign, 
  Target, 
  Users, 
  Award, 
  Home, 
  Settings 
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar: React.FC = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  const navItems = [
    { to: '/', icon: <Home size={20} />, label: 'Home', requiresAuth: false },
    { to: '/dashboard', icon: <BarChart size={20} />, label: 'Dashboard', requiresAuth: true },
    { to: '/analysis', icon: <TrendingUp size={20} />, label: 'Analysis', requiresAuth: true },
    { to: '/tips', icon: <Award size={20} />, label: 'Tips & Trends', requiresAuth: false },
  ];

  const analysisCategories = [
    { to: '/analysis/finance', icon: <DollarSign size={20} />, label: 'Finance', requiresAuth: true },
    { to: '/analysis/marketing', icon: <Target size={20} />, label: 'Marketing', requiresAuth: true },
    { to: '/analysis/sales', icon: <TrendingUp size={20} />, label: 'Sales', requiresAuth: true },
    { to: '/analysis/competition', icon: <Users size={20} />, label: 'Competition', requiresAuth: true },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="flex flex-col flex-1 overflow-y-auto">
        <nav className="flex-1 py-6 px-4">
          <div className="space-y-1">
            <h2 className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Main
            </h2>

            {navItems
              .filter(item => !item.requiresAuth || (item.requiresAuth && isAuthenticated))
              .map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10'
                    }`
                  }
                  end={item.to === '/'}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </NavLink>
              ))}
          </div>

          {isAuthenticated && (
            <div className="mt-8 space-y-1">
              <h2 className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Analysis Categories
              </h2>

              {analysisCategories.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10'
                    }`
                  }
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </NavLink>
              ))}
            </div>
          )}

          {isAdmin && (
            <div className="mt-8 space-y-1">
              <h2 className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Admin
              </h2>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10'
                  }`
                }
              >
                <span className="mr-3"><Settings size={20} /></span>
                Admin Panel
              </NavLink>
            </div>
          )}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;