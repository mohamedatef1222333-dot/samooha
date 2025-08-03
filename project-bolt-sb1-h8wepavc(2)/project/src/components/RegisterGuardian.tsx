import React, { useState } from 'react';
import { Users, AlertCircle, Key } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import AnimatedBackground from './AnimatedBackground';

interface RegisterGuardianProps {
  onNavigate: (page: string) => void;
}

const RegisterGuardian: React.FC<RegisterGuardianProps> = ({ onNavigate }) => {
  const [studentCode, setStudentCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginAsGuardian } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await loginAsGuardian(studentCode);
      if (success) {
        onNavigate('dashboard');
      } else {
        setError('رمز الطالب غير صحيح أو غير موجود');
      }
    } catch (err) {
      setError('حدث خطأ أثناء الدخول');
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <AnimatedBackground />
      <Header showBack onBack={() => onNavigate('welcome')} title="إنشاء حساب ولي أمر" />
      <Header showBack onBack={() => onNavigate('welcome')} title="دخول ولي أمر" />
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto bg-purple-600/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
                <Users className="w-10 h-10 text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>دخول ولي أمر</h2>
              <p className="text-gray-400 mt-2 text-glow-purple" style={{ fontFamily: 'Amiri, serif' }}>أدخل رمز الطالب للدخول</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-600/20 border border-red-500/30 rounded-lg flex items-center space-x-3 animate-shake">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span className="text-red-400 text-sm">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>ادخل الكود</label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={studentCode}
                    onChange={(e) => setStudentCode(e.target.value.toUpperCase())}
                    className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 font-mono tracking-wider"
                    placeholder="ادخل الكود"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 disabled:cursor-not-allowed disabled:hover:scale-100 text-glow"
                style={{ fontFamily: 'Cairo, sans-serif' }}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>جاري الدخول...</span>
                  </div>
                ) : (
                  'دخول'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterGuardian;