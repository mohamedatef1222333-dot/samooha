import React, { useState } from 'react';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import AnimatedBackground from './AnimatedBackground';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        onNavigate('dashboard');
      } else {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      }
    } catch (err) {
      setError('حدث خطأ أثناء تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <AnimatedBackground />
      <Header showBack onBack={() => onNavigate('welcome')} title="تسجيل الدخول" />
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto bg-blue-600/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
                <LogIn className="w-10 h-10 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                {showAdminLogin ? 'دخول المدير' : 'تسجيل الدخول'}
              </h2>
              <p className="text-gray-400 mt-2 text-glow-purple" style={{ fontFamily: 'Amiri, serif' }}>
                {showAdminLogin ? 'أدخل كلمة مرور المدير' : 'أدخل بياناتك للدخول إلى حسابك'}
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-600/20 border border-red-500/30 rounded-lg flex items-center space-x-3 animate-shake">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span className="text-red-400 text-sm">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {!showAdminLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                    البريد الإلكتروني
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="أدخل بريدك الإلكتروني أو اسم المستخدم"
                      required
                      style={{ fontFamily: 'Cairo, sans-serif' }}
                    />
                  </div>
                </div>
              )}

              {showAdminLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                    كلمة مرور المدير
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                      placeholder="أدخل كلمة مرور المدير"
                      required
                      style={{ fontFamily: 'Cairo, sans-serif' }}
                      onFocus={() => {
                        setEmail('admin');
                      }}
                    />
                  </div>
                </div>
              )}

              {!showAdminLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                    كلمة المرور
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="أدخل كلمة المرور"
                      required
                      style={{ fontFamily: 'Cairo, sans-serif' }}
                    />
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                {!showAdminLogin && (
                  <button
                    type="button"
                    onClick={() => setShowAdminLogin(true)}
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 text-glow"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                  >
                    مدير
                  </button>
                )}
                
                {showAdminLogin && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowAdminLogin(false);
                      setEmail('');
                      setPassword('');
                      setError('');
                    }}
                    className="flex-1 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                  >
                    رجوع
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full ${showAdminLogin 
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                } disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg ${showAdminLogin ? 'hover:shadow-green-500/25' : 'hover:shadow-blue-500/25'} disabled:cursor-not-allowed disabled:hover:scale-100 text-glow`}
                style={{ fontFamily: 'Cairo, sans-serif' }}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>جاري تسجيل الدخول...</span>
                  </div>
                ) : (
                  showAdminLogin ? 'دخول كمدير' : 'تسجيل الدخول'
                )}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;