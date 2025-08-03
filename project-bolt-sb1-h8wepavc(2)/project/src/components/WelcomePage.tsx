import React, { useState } from 'react';
import { UserPlus, LogIn, GraduationCap, Users, Shield, Trophy, Crown, Medal, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useGrades } from '../contexts/GradeContext';
import TeacherProfile from './TeacherProfile';
import ContactSection from './ContactSection';
import Footer from './Footer';
import AnimatedBackground from './AnimatedBackground';
import NavigationBar from './NavigationBar';

interface WelcomePageProps {
  onNavigate: (page: string) => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onNavigate }) => {
  const [showOptions, setShowOptions] = useState(false);
  const { getAllUsers } = useAuth();
  const { getStudentGrades } = useGrades();

  const getStageLabel = (stage: string) => {
    const stages: { [key: string]: string } = {
      'primary1': 'الأول الابتدائي',
      'primary2': 'الثاني الابتدائي',
      'primary3': 'الثالث الابتدائي',
      'primary4': 'الرابع الابتدائي',
      'primary5': 'الخامس الابتدائي',
      'primary6': 'السادس الابتدائي',
      'middle1': 'الأول المتوسط',
      'middle2': 'الثاني المتوسط',
      'middle3': 'الثالث المتوسط',
      'high1': 'الأول الثانوي',
      'high2': 'الثاني الثانوي',
      'high3': 'الثالث الثانوي',
    };
    return stages[stage] || stage;
  };

  const getLeaderboard = () => {
    const allUsers = getAllUsers();
    const students = allUsers.filter(u => u.type === 'student');
    
    // Group students by stage
    const studentsByStage: { [key: string]: any[] } = {};
    
    students.forEach(student => {
      if (student.stage) {
        if (!studentsByStage[student.stage]) {
          studentsByStage[student.stage] = [];
        }
        
        const grades = getStudentGrades(student.id);
        const averageGrade = grades.length > 0 
          ? grades.reduce((sum, grade) => sum + (grade.grade / grade.maxGrade) * 100, 0) / grades.length 
          : 0;
        
        studentsByStage[student.stage].push({
          ...student,
          averageGrade,
          totalExams: grades.length
        });
      }
    });
    
    // Sort each stage by average grade and take top 3
    Object.keys(studentsByStage).forEach(stage => {
      studentsByStage[stage] = studentsByStage[stage]
        .filter(student => student.totalExams > 0) // Only students with grades
        .sort((a, b) => b.averageGrade - a.averageGrade)
        .slice(0, 3);
    });
    
    return studentsByStage;
  };

  const leaderboard = getLeaderboard();
  const hasLeaderboardData = Object.values(leaderboard).some(students => students.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <AnimatedBackground />
      <NavigationBar onNavigate={onNavigate} />
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <TeacherProfile />
        
        {/* Leaderboard Section */}
        {hasLeaderboardData && (
          <div className="mb-12">
            <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-yellow-600/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
                  <Trophy className="w-10 h-10 text-yellow-400" />
                </div>
                <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 animate-glow-pulse mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  🏆 لوحة المتصدرين 🏆
                </h3>
                <p className="text-gray-300 text-glow-gold" style={{ fontFamily: 'Amiri, serif' }}>
                  أفضل 3 طلاب في كل مرحلة دراسية
                </p>
              </div>
              
              <div className="grid gap-8">
                {Object.entries(leaderboard).map(([stage, students]) => {
                  if (students.length === 0) return null;
                  
                  return (
                    <div key={stage} className="bg-gray-700/30 rounded-xl p-6 border border-gray-600/30 hover:border-yellow-500/50 transition-all duration-300">
                      <h4 className="text-xl font-bold text-white mb-6 text-center text-glow-gold" style={{ fontFamily: 'Cairo, sans-serif' }}>
                        📚 {getStageLabel(stage)}
                      </h4>
                      
                      <div className="grid md:grid-cols-3 gap-4">
                        {students.map((student, index) => {
                          const position = index + 1;
                          const positionColors = {
                            1: { bg: 'from-yellow-500 to-orange-500', text: 'text-yellow-400', icon: Crown, emoji: '🥇' },
                            2: { bg: 'from-gray-400 to-gray-500', text: 'text-gray-300', icon: Medal, emoji: '🥈' },
                            3: { bg: 'from-orange-600 to-red-600', text: 'text-orange-400', icon: Award, emoji: '🥉' }
                          };
                          
                          const colors = positionColors[position as keyof typeof positionColors];
                          const IconComponent = colors.icon;
                          
                          return (
                            <div 
                              key={student.id}
                              className={`relative bg-gradient-to-br ${colors.bg} p-1 rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-lg`}
                              style={{ animationDelay: `${index * 0.2}s` }}
                            >
                              <div className="bg-gray-800/90 rounded-lg p-4 h-full">
                                <div className="text-center">
                                  <div className="relative mb-3">
                                    <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${colors.bg} rounded-full flex items-center justify-center animate-pulse`}>
                                      <IconComponent className={`w-8 h-8 ${colors.text}`} />
                                    </div>
                                    <div className="absolute -top-2 -right-2 text-2xl animate-bounce">
                                      {colors.emoji}
                                    </div>
                                  </div>
                                  
                                  <h5 className={`text-lg font-bold ${colors.text} mb-2 text-glow`} style={{ fontFamily: 'Cairo, sans-serif' }}>
                                    {student.name}
                                  </h5>
                                  
                                  <div className="space-y-2">
                                    <div className={`text-2xl font-black ${colors.text} text-glow animate-glow-pulse`}>
                                      {student.averageGrade.toFixed(1)}%
                                    </div>
                                    
                                    <div className="text-xs text-gray-400">
                                      {student.totalExams} امتحان
                                    </div>
                                    
                                    <div className={`text-sm font-medium ${colors.text}`}>
                                      المركز #{position}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        
        <div className="max-w-4xl mx-auto">
          {!showOptions ? (
            <div className="text-center space-y-8">
              <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20">
                <h3 className="text-2xl font-bold text-white text-glow mb-6 animate-glow-pulse" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  مرحباً بك في منصة التعليم
                </h3>
                <p className="text-gray-300 text-glow-purple mb-8 text-lg leading-relaxed" style={{ fontFamily: 'Amiri, serif' }}>
                  انضم إلى رحلة التعلم والتميز مع الأستاذ سامح الفايدي
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <button
                    onClick={() => setShowOptions(true)}
                    className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                  >
                    <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <div className="relative flex items-center justify-center space-x-3">
                      <UserPlus className="w-6 h-6" />
                      <span className="text-xl">إنشاء حساب جديد</span>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => onNavigate('login')}
                    className="group relative overflow-hidden bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
                  >
                    <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <div className="relative flex items-center justify-center space-x-3">
                      <LogIn className="w-6 h-6" />
                      <span className="text-xl">تسجيل الدخول</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-8">
              <h3 className="text-3xl font-bold text-white mb-8 animate-pulse">
                اختر نوع الحساب
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <button
                  onClick={() => onNavigate('register-student')}
                  className="group bg-gray-800/40 backdrop-blur-md hover:bg-blue-600/20 border border-gray-700/50 hover:border-blue-500/50 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20"
                >
                  <div className="w-20 h-20 mx-auto bg-blue-600/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600/30 transition-colors duration-300">
                    <GraduationCap className="w-10 h-10 text-blue-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">طالب</h4>
                  <p className="text-gray-400 text-sm">
                    إنشاء حساب طالب لمتابعة الدرجات والواجبات
                  </p>
                </button>
                
                <button
                  onClick={() => onNavigate('register-guardian')}
                  className="group bg-gray-800/40 backdrop-blur-md hover:bg-purple-600/20 border border-gray-700/50 hover:border-purple-500/50 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
                >
                  <div className="w-20 h-20 mx-auto bg-purple-600/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-600/30 transition-colors duration-300">
                    <Users className="w-10 h-10 text-purple-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>ولي أمر</h4>
                  <p className="text-gray-400 text-sm">
                    دخول كولي أمر باستخدام رمز الطالب
                  </p>
                </button>
                
                <button
                  onClick={() => onNavigate('login')}
                  className="group bg-gray-800/40 backdrop-blur-md hover:bg-green-600/20 border border-gray-700/50 hover:border-green-500/50 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20"
                >
                  <div className="w-20 h-20 mx-auto bg-green-600/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600/30 transition-colors duration-300">
                    <Shield className="w-10 h-10 text-green-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">مدير</h4>
                  <p className="text-gray-400 text-sm">
                    دخول المدير لإدارة النظام
                  </p>
                </button>
              </div>
              
              <button
                onClick={() => setShowOptions(false)}
                className="mt-8 px-6 py-3 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 rounded-lg transition-all duration-300 hover:scale-105"
              >
                رجوع
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Contact Section */}
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default WelcomePage;