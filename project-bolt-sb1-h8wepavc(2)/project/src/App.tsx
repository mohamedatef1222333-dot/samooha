import React from 'react';
import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { GradeProvider } from './contexts/GradeContext';
import WelcomePage from './components/WelcomePage';
import LoginPage from './components/LoginPage';
import RegisterStudent from './components/RegisterStudent';
import RegisterGuardian from './components/RegisterGuardian';
import Dashboard from './components/Dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'register-student':
        return <RegisterStudent onNavigate={handleNavigate} />;
      case 'register-guardian':
        return <RegisterGuardian onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      default:
        return <WelcomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AuthProvider>
      <GradeProvider>
        {renderPage()}
      </GradeProvider>
    </AuthProvider>
  );
}

export default App;
