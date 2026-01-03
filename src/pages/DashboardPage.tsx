import React from 'react';
import DashboardOverview from '../components/dashboard/DashboardOverview';
import { useAuth } from '../contexts/AuthContext';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="pt-24 pb-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Welcome back, {user?.name}. Here's an overview of your startup's performance.
        </p>
      </div>

      <DashboardOverview />
    </div>
  );
};

export default DashboardPage;