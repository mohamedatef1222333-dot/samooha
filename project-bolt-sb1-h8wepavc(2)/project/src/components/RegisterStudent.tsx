import React, { useState } from 'react';
import { GraduationCap, User, Mail, Lock, AlertCircle, CheckCircle, Copy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import AnimatedBackground from './AnimatedBackground';

interface RegisterStudentProps {
  onNavigate: (page: string) => void;
}

const RegisterStudent: React.FC<RegisterStudentProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    stage: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [studentCode, setStudentCode] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const { register } = useAuth();

  const stages = [
    { value: 'primary1', label: 'الأول الابتدائي' },
    { value: 'primary2', label: 'الثاني الابتدائي' },
    { value: 'primary3', label: 'الثالث الابتدائي' },
    { value: 'primary4', label: 'الرابع الابتدائي' },
    { value: 'primary5', label: 'الخامس الابتدائي' },
    { value: 'primary6', label: 'السادس الابتدائي' },
    { value: 'middle1', label: 'الأول المتوسط' },
    { value: 'middle2', label: 'الثاني المتوسط' },
    { value: 'middle3', label: 'الثالث المتوسط' },
    { value: 'high1', label: 'الأول الثانوي' },
    { value: 'high2', label: 'الثاني الثانوي' },
    { value: 'high3', label: 'الثالث الثانوي' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const code = await register({
        ...formData,
        password: formData.password,
        type: 'student',
        stage: formData.stage as any,
      });
      setStudentCode(code);
      setShowSuccess(true);
    } catch (err) {
      setError('حدث خطأ أثناء إنشاء الحساب');
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(studentCode);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <AnimatedBackground />
        <Header showBack onBack={() => onNavigate('welcome')} title="تم إنشاء الحساب بنجاح" />
        
        <div className="relative z-10 container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto">
            <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-green-500/50 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-green-600/20 rounded-full flex items-center justify-center mb-4 animate-bounce">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-white text-glow-green mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>تم إنشاء الحساب بنجاح!</h2>
                <p className="text-gray-400 text-glow-purple" style={{ fontFamily: 'Amiri, serif' }}>احتفظ برمز الطالب التالي</p>
              </div>

              <div className="bg-gray-700/50 rounded-lg p-6 mb-6 border border-gray-600/50">
                <p className="text-sm text-gray-400 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>رمز الطالب:</p>
                <div className="flex items-center justify-between bg-gray-800/50 rounded-lg p-4 border border-gray-600/30">
                  <span className="text-2xl font-bold text-blue-400 font-mono tracking-wider text-glow animate-glow-pulse">
                    {studentCode}
                  </span>
                  <button
                    onClick={copyCode}
                    className="p-2 bg-blue-600/20 hover:bg-blue-600/30 rounded-lg transition-colors duration-300"
                  >
                    <Copy className="w-5 h-5 text-blue-400" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2" style={{ fontFamily: 'Amiri, serif' }}>
                  * احتفظ بهذا الرمز لربط حساب ولي الأمر
                </p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => onNavigate('login')}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                >
                  تسجيل الدخول الآن
                </button>
                
                <button
                  onClick={() => onNavigate('welcome')}
                  className="w-full bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105"
                >
                  العودة للصفحة الرئيسية
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <AnimatedBackground />
      <Header showBack onBack={() => onNavigate('welcome')} title="إنشاء حساب طالب" />
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto bg-blue-600/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
                <GraduationCap className="w-10 h-10 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>إنشاء حساب طالب</h2>
              <p className="text-gray-400 mt-2 text-glow-purple" style={{ fontFamily: 'Amiri, serif' }}>أدخل بياناتك لإنشاء حساب جديد</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-600/20 border border-red-500/30 rounded-lg flex items-center space-x-3 animate-shake">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span className="text-red-400 text-sm">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  الاسم الكامل
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                    placeholder="أدخل اسمك الكامل"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  البريد الإلكتروني
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                    placeholder="أدخل بريدك الإلكتروني"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                    placeholder="أدخل كلمة المرور"
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  المرحلة الدراسية
                </label>
                <select
                  value={formData.stage}
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                  style={{ fontFamily: 'Cairo, sans-serif' }}
                  required
                >
                  <option value="">اختر المرحلة الدراسية</option>
                  {stages.map((stage) => (
                    <option key={stage.value} value={stage.value}>
                      {stage.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 disabled:cursor-not-allowed disabled:hover:scale-100 text-glow"
                style={{ fontFamily: 'Cairo, sans-serif' }}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>جاري إنشاء الحساب...</span>
                  </div>
                ) : (
                  'إنشاء الحساب'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterStudent;