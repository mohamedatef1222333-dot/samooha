import React from 'react';
import { ArrowLeft, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  title?: string;
}

const Header: React.FC<HeaderProps> = ({ showBack, onBack, title }) => {
  const { user, logout } = useAuth();

  return (
    <header className="relative bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50 p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {showBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <ArrowLeft className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 font-medium">رجوع</span>
            </button>
          )}
          
          {title && (
            <h1 className="text-2xl font-bold text-white text-glow animate-glow-pulse" style={{ fontFamily: 'Cairo, sans-serif' }}>
              {title}
            </h1>
          )}
        </div>

        <div className="flex items-center space-x-4">
          {user && (
            <>
              <div className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 rounded-lg border border-gray-600/30">
                <User className="w-4 h-4 text-blue-400" />
                <span className="text-white font-medium">{user.name}</span>
                <span className="text-xs text-gray-400 bg-gray-700/50 px-2 py-1 rounded">
                  {user.type === 'admin' ? 'مدير' : user.type === 'student' ? 'طالب' : 'ولي أمر'}
                </span>
              </div>
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20"
              >
                <LogOut className="w-4 h-4 text-red-400" />
                <span className="text-red-400 font-medium">خروج</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;