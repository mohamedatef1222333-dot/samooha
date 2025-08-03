import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import StudentDashboard from './StudentDashboard';
import GuardianDashboard from './GuardianDashboard';
import AdminDashboard from './AdminDashboard';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  if (!user) {
    onNavigate('welcome');
    return null;
  }

  switch (user.type) {
    case 'student':
      return <StudentDashboard onNavigate={onNavigate} />;
    case 'guardian':
      return <GuardianDashboard onNavigate={onNavigate} />;
    case 'admin':
      return <AdminDashboard onNavigate={onNavigate} />;
    default:
      return null;
  }
};

export default Dashboard;