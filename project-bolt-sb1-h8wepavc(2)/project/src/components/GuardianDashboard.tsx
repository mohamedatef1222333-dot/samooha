import React from 'react';
import { Users, Trophy, BookOpen, Calendar, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useGrades } from '../contexts/GradeContext';
import Header from './Header';
import AnimatedBackground from './AnimatedBackground';

interface GuardianDashboardProps {
  onNavigate: (page: string) => void;
}

const GuardianDashboard: React.FC<GuardianDashboardProps> = ({ onNavigate }) => {
  const { user, getAllUsers } = useAuth();
  const { getStudentGrades } = useGrades();

  if (!user || user.type !== 'guardian') return null;

  const allUsers = getAllUsers();
  const linkedStudents = user.linkedStudents 
    ? allUsers.filter(u => user.linkedStudents!.includes(u.id))
    : [];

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
        {/* Guardian Info Card */}
        <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center animate-pulse">
              <Users className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
              <p className="text-gray-400">ولي أمر - {linkedStudents.length} طالب مرتبط</p>
            </div>
          </div>
        </div>

        {linkedStudents.length === 0 ? (
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-12 border border-gray-700/50 text-center">
            <User className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">لا يوجد طلاب مرتبطين</h3>
            <p className="text-gray-400 mb-6">لم يتم ربط أي طالب بحسابك بعد</p>
            <p className="text-gray-500 text-sm">
              تأكد من إدخال رمز الطالب الصحيح عند إنشاء الحساب
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {linkedStudents.map((student, index) => {
              const studentGrades = getStudentGrades(student.id);
              const averageGrade = studentGrades.length > 0 
                ? studentGrades.reduce((sum, grade) => sum + (grade.grade / grade.maxGrade) * 100, 0) / studentGrades.length 
                : 0;

              return (
                <div 
                  key={student.id}
                  className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Student Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{student.name}</h3>
                        <p className="text-gray-400">{student.stage ? getStageLabel(student.stage) : 'غير محدد'}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-sm text-gray-400">رمز الطالب</p>
                      <p className="text-lg font-bold text-blue-400 font-mono">
                        {student.studentCode}
                      </p>
                    </div>
                  </div>

                  {/* Student Stats */}
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">المعدل العام</p>
                          <p className="text-xl font-bold text-green-400">
                            {averageGrade.toFixed(1)}%
                          </p>
                        </div>
                        <Trophy className="w-6 h-6 text-green-400" />
                      </div>
                    </div>
                    
                    <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">عدد الامتحانات</p>
                          <p className="text-xl font-bold text-blue-400">{studentGrades.length}</p>
                        </div>
                        <BookOpen className="w-6 h-6 text-blue-400" />
                      </div>
                    </div>
                    
                    <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">آخر امتحان</p>
                          <p className="text-xl font-bold text-purple-400">
                            {studentGrades.length > 0 
                              ? new Date(studentGrades[studentGrades.length - 1].date).toLocaleDateString('ar-EG')
                              : 'لا يوجد'
                            }
                          </p>
                        </div>
                        <Calendar className="w-6 h-6 text-purple-400" />
                      </div>
                    </div>
                  </div>

                  {/* Student Grades */}
                  <div>
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                      <Trophy className="w-5 h-5 text-yellow-400" />
                      <span>درجات {student.name}</span>
                    </h4>
                    
                    {studentGrades.length === 0 ? (
                      <div className="text-center py-8">
                        <BookOpen className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                        <p className="text-gray-400">لا توجد درجات مسجلة</p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-700/50">
                              <th className="text-right py-2 px-3 text-gray-300 text-sm">اسم الامتحان</th>
                              <th className="text-center py-2 px-3 text-gray-300 text-sm">الدرجة</th>
                              <th className="text-center py-2 px-3 text-gray-300 text-sm">النسبة المئوية</th>
                              <th className="text-center py-2 px-3 text-gray-300 text-sm">التاريخ</th>
                            </tr>
                          </thead>
                          <tbody>
                            {studentGrades.slice(-5).map((grade) => {
                              const percentage = (grade.grade / grade.maxGrade) * 100;
                              const gradeColor = percentage >= 90 ? 'text-green-400' : 
                                               percentage >= 80 ? 'text-blue-400' : 
                                               percentage >= 70 ? 'text-yellow-400' : 'text-red-400';
                              
                              return (
                                <tr 
                                  key={grade.id} 
                                  className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-colors duration-300"
                                >
                                  <td className="py-3 px-3 text-white text-sm">{grade.examName}</td>
                                  <td className={`py-3 px-3 text-center font-bold text-sm ${gradeColor}`}>
                                    {grade.grade} / {grade.maxGrade}
                                  </td>
                                  <td className={`py-3 px-3 text-center font-bold text-sm ${gradeColor}`}>
                                    {percentage.toFixed(1)}%
                                  </td>
                                  <td className="py-3 px-3 text-center text-gray-400 text-sm">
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
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default GuardianDashboard;