import React from 'react';
import { useState, useEffect } from 'react';
import { GraduationCap, Trophy, BookOpen, Calendar, Copy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useGrades } from '../contexts/GradeContext';
import Header from './Header';
import AnimatedBackground from './AnimatedBackground';

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { getStudentGrades } = useGrades();
  const [stageFiles, setStageFiles] = useState<any[]>([]);

  if (!user || user.type !== 'student') return null;

  useEffect(() => {
    // Load files from localStorage and filter by student's stage
    const savedFiles = localStorage.getItem('uploadedFiles');
    if (savedFiles && user.stage) {
      const allFiles = JSON.parse(savedFiles);
      const filteredFiles = allFiles.filter((file: any) => file.stage === user.stage);
      setStageFiles(filteredFiles);
    }
  }, [user.stage]);

  const grades = getStudentGrades(user.id);
  const averageGrade = grades.length > 0 
    ? grades.reduce((sum, grade) => sum + (grade.grade / grade.maxGrade) * 100, 0) / grades.length 
    : 0;

  const copyStudentCode = () => {
    if (user.studentCode) {
      navigator.clipboard.writeText(user.studentCode);
    }
  };

  const getStageLabel = (stage: string) => {
    const stages: { [key: string]: string } = {
      'primary1': 'الأول الابتدائي',
      'primary2': 'الثاني الابتدائي',
      'primary3': 'الثالث الابتدائي',
      'preparatory1': 'الأول الإعدادي',
      'preparatory2': 'الثاني الإعدادي',
      'preparatory3': 'الثالث الإعدادي',
      'secondary1': 'الأول الثانوي',
      'secondary2': 'الثاني الثانوي',
      'secondary3': 'الثالث الثانوي',
    };
    return stages[stage] || stage;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <AnimatedBackground />
      <Header title={`مرحباً ${user.name}`} />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Student Info Card */}
        <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center animate-pulse">
                <GraduationCap className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                <p className="text-gray-400">{user.stage ? getStageLabel(user.stage) : 'غير محدد'}</p>
              </div>
            </div>
            
            {user.studentCode && (
              <div className="text-right">
                <p className="text-sm text-gray-400 mb-1">رمز الطالب:</p>
                <div className="flex items-center space-x-2 bg-gray-700/50 rounded-lg p-3 border border-gray-600/30">
                  <button
                    onClick={copyStudentCode}
                    className="p-1 bg-blue-600/20 hover:bg-blue-600/30 rounded transition-colors duration-300"
                  >
                    <Copy className="w-4 h-4 text-blue-400" />
                  </button>
                  <span className="text-lg font-bold text-blue-400 font-mono tracking-wider">
                    {user.studentCode}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800/30 backdrop-blur-md rounded-xl p-6 border border-gray-700/50 hover:border-green-500/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-green-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">المعدل العام</p>
                <p className="text-2xl font-bold text-green-400">
                  {averageGrade.toFixed(1)}%
                </p>
              </div>
              <Trophy className="w-8 h-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-gray-800/30 backdrop-blur-md rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">عدد الامتحانات</p>
                <p className="text-2xl font-bold text-blue-400">{grades.length}</p>
              </div>
              <BookOpen className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-gray-800/30 backdrop-blur-md rounded-xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">آخر امتحان</p>
                <p className="text-2xl font-bold text-purple-400">
                  {grades.length > 0 
                    ? new Date(grades[grades.length - 1].date).toLocaleDateString('ar-EG')
                    : 'لا يوجد'
                  }
                </p>
              </div>
              <Calendar className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Grades Table */}
        <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <span>درجاتي</span>
          </h3>
          
          {grades.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">لا توجد درجات مسجلة بعد</p>
              <p className="text-gray-500 text-sm mt-2">ستظهر درجاتك هنا بعد إضافتها من قبل المعلم</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700/50">
                    <th className="text-right py-3 px-4 text-gray-300 font-medium">اسم الامتحان</th>
                    <th className="text-center py-3 px-4 text-gray-300 font-medium">الدرجة</th>
                    <th className="text-center py-3 px-4 text-gray-300 font-medium">النسبة المئوية</th>
                    <th className="text-center py-3 px-4 text-gray-300 font-medium">التاريخ</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade, index) => {
                    const percentage = (grade.grade / grade.maxGrade) * 100;
                    const gradeColor = percentage >= 90 ? 'text-green-400' : 
                                     percentage >= 80 ? 'text-blue-400' : 
                                     percentage >= 70 ? 'text-yellow-400' : 'text-red-400';
                    
                    return (
                      <tr 
                        key={grade.id} 
                        className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-colors duration-300"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <td className="py-4 px-4 text-white font-medium">{grade.examName}</td>
                        <td className={`py-4 px-4 text-center font-bold ${gradeColor}`}>
                          {grade.grade} / {grade.maxGrade}
                        </td>
                        <td className={`py-4 px-4 text-center font-bold ${gradeColor}`}>
                          {percentage.toFixed(1)}%
                        </td>
                        <td className="py-4 px-4 text-center text-gray-400">
                          {new Date(grade.date).toLocaleDateString('ar-EG')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
        {/* Files Section */}
        {stageFiles.length > 0 && (
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 mt-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2 text-glow-purple" style={{ fontFamily: 'Cairo, sans-serif' }}>
              <BookOpen className="w-6 h-6 text-purple-400" />
              <span>الملخصات والأخبار</span>
            </h3>
            
            <div className="grid gap-4">
              {stageFiles.map((file: any, index: number) => (
                <div 
                  key={file.id}
                  className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center overflow-hidden">
                        {file.type?.startsWith('image/') ? (
                          <img 
                            src={file.url} 
                            alt={file.name} 
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : file.type?.startsWith('video/') ? (
                          <video className="w-full h-full object-cover rounded-lg">
                            <source src={file.url} type={file.type} />
                          </video>
                        ) : (
                          <BookOpen className="w-6 h-6 text-purple-400" />
                        )}
                      </div>
                      <div>
                        <h4 className="text-white font-medium text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>{file.name}</h4>
                        <p className="text-gray-400 text-sm" style={{ fontFamily: 'Amiri, serif' }}>
                          {new Date(file.date).toLocaleDateString('ar-EG')}
                        </p>
                        <p className="text-purple-400 text-xs font-medium">
                          {file.type?.startsWith('image/') ? '📷 صورة' : 
                           file.type?.startsWith('video/') ? '🎥 فيديو' : 
                           '📄 ملف PDF'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 rounded-lg transition-all duration-300 hover:scale-105 text-glow-purple"
                        style={{ fontFamily: 'Cairo, sans-serif' }}
                      >
                        {file.type?.startsWith('image/') ? 'عرض' : 
                         file.type?.startsWith('video/') ? 'تشغيل' : 
                         'تحميل'}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;