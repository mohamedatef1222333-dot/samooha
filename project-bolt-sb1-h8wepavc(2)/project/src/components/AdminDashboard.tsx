import React, { useState, useEffect } from 'react';
import { Shield, Users, Plus, Edit, Trash2, Trophy, BookOpen, Search, AlertCircle, Save, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useGrades } from '../contexts/GradeContext';
import Header from './Header';
import AnimatedBackground from './AnimatedBackground';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { user, getAllUsers, deleteUser } = useAuth();
  const { addGrade, getStudentGrades, updateGrade, deleteGrade } = useGrades();
  const [activeTab, setActiveTab] = useState<'users' | 'grades' | 'news'>('users');
  const [showAddGrade, setShowAddGrade] = useState(false);
  const [showDeleteAll, setShowDeleteAll] = useState(false);
  const [editingGrade, setEditingGrade] = useState<string | null>(null);
  const [editGradeForm, setEditGradeForm] = useState({
    examName: '',
    grade: '',
    maxGrade: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState<Array<{id: string, name: string, url: string, date: Date, stage: string}>>([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [gradeForm, setGradeForm] = useState({
    examName: '',
    grade: '',
    maxGrade: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('');

  useEffect(() => {
    // Save uploaded files to localStorage for demo purposes
    localStorage.setItem('uploadedFiles', JSON.stringify(uploadedFiles));
  }, [uploadedFiles]);
  
  useEffect(() => {
    // Load uploaded files from localStorage
    const savedFiles = localStorage.getItem('uploadedFiles');
    if (savedFiles) {
      setUploadedFiles(JSON.parse(savedFiles));
    }
  }, []);

  if (!user || user.type !== 'admin') return null;

  const allUsers = getAllUsers();
  const students = allUsers.filter(u => u.type === 'student');
  const guardians = allUsers.filter(u => u.type === 'guardian');

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (student.studentCode && student.studentCode.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedStage) {
      const allowedTypes = [
        'application/pdf',
        'image/jpeg',
        'image/jpg', 
        'image/png',
        'image/gif',
        'video/mp4',
        'video/quicktime',
        'video/x-msvideo',
        'video/x-matroska'
      ];
      
      if (!allowedTypes.includes(file.type)) {
        alert('نوع الملف غير مدعوم. يرجى اختيار PDF أو صورة أو فيديو.');
        return;
      }
      
      const newFile = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type,
        url: URL.createObjectURL(file),
        date: new Date(),
        stage: selectedStage
      };
      setUploadedFiles([...uploadedFiles, newFile]);
      setSelectedStage('');
    } else if (!selectedStage) {
      alert('يرجى اختيار المرحلة الدراسية أولاً');
    }
  };

  const handleDeleteAllStudents = () => {
    students.forEach(student => deleteUser(student.id));
    setShowDeleteAll(false);
  };

  const handleEditGrade = (grade: any) => {
    setEditingGrade(grade.id);
    setEditGradeForm({
      examName: grade.examName,
      grade: grade.grade.toString(),
      maxGrade: grade.maxGrade.toString(),
    });
  };

  const handleUpdateGrade = (gradeId: string) => {
    updateGrade(gradeId, {
      examName: editGradeForm.examName,
      grade: parseFloat(editGradeForm.grade),
      maxGrade: parseFloat(editGradeForm.maxGrade),
    });
    setEditingGrade(null);
    setEditGradeForm({ examName: '', grade: '', maxGrade: '' });
  };

  const handleCancelEdit = () => {
    setEditingGrade(null);
    setEditGradeForm({ examName: '', grade: '', maxGrade: '' });
  };

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !gradeForm.examName || !gradeForm.grade || !gradeForm.maxGrade) return;

    addGrade({
      studentId: selectedStudent,
      examName: gradeForm.examName,
      grade: parseFloat(gradeForm.grade),
      maxGrade: parseFloat(gradeForm.maxGrade),
      date: new Date(),
    });

    setGradeForm({ examName: '', grade: '', maxGrade: '' });
    setSelectedStudent('');
    setShowAddGrade(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <AnimatedBackground />
      <Header title="لوحة تحكم المدير" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Admin Info Card */}
        <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/20 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center animate-pulse">
                <Shield className="w-8 h-8 text-green-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                <p className="text-gray-400">مدير النظام</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-gray-700/30 rounded-lg p-3">
                <p className="text-2xl font-bold text-blue-400">{students.length}</p>
                <p className="text-xs text-gray-400">طالب</p>
              </div>
              <div className="bg-gray-700/30 rounded-lg p-3">
                <p className="text-2xl font-bold text-purple-400">{guardians.length}</p>
                <p className="text-xs text-gray-400">ولي أمر</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'users'
                ? 'bg-blue-600/30 text-blue-400 border border-blue-500/50'
                : 'bg-gray-700/30 text-gray-400 border border-gray-600/30 hover:bg-gray-600/30'
            }`}
          >
            <Users className="w-5 h-5 inline-block ml-2" />
            إدارة المستخدمين
          </button>
          
          <button
            onClick={() => setActiveTab('grades')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'grades'
                ? 'bg-green-600/30 text-green-400 border border-green-500/50'
                : 'bg-gray-700/30 text-gray-400 border border-gray-600/30 hover:bg-gray-600/30'
            }`}
          >
            <Trophy className="w-5 h-5 inline-block ml-2" />
            إدارة الدرجات
          </button>
          
          <button
            onClick={() => setActiveTab('news')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'news'
                ? 'bg-purple-600/30 text-purple-400 border border-purple-500/50'
                : 'bg-gray-700/30 text-gray-400 border border-gray-600/30 hover:bg-gray-600/30'
            }`}
          >
            <BookOpen className="w-5 h-5 inline-block ml-2" />
            الأخبار والملفات
          </button>
        </div>

        {activeTab === 'users' && (
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Users className="w-6 h-6 text-blue-400" />
                <span>المستخدمين المسجلين</span>
              </h3>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-2 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                  placeholder="البحث في الطلاب..."
                />
              </div>
            </div>
            
            {filteredStudents.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">لا يوجد طلاب مسجلين</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700/50">
                      <th className="text-right py-3 px-4 text-gray-300 font-medium">الاسم</th>
                      <th className="text-center py-3 px-4 text-gray-300 font-medium">البريد الإلكتروني</th>
                      <th className="text-center py-3 px-4 text-gray-300 font-medium">المرحلة</th>
                      <th className="text-center py-3 px-4 text-gray-300 font-medium">رمز الطالب</th>
                      <th className="text-center py-3 px-4 text-gray-300 font-medium">عدد الدرجات</th>
                      <th className="text-center py-3 px-4 text-gray-300 font-medium">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student, index) => {
                      const studentGrades = getStudentGrades(student.id);
                      return (
                        <tr 
                          key={student.id} 
                          className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-colors duration-300"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <td className="py-4 px-4 text-white font-medium">{student.name}</td>
                          <td className="py-4 px-4 text-center text-gray-400">{student.email}</td>
                          <td className="py-4 px-4 text-center text-gray-400">
                            {student.stage ? getStageLabel(student.stage) : 'غير محدد'}
                          </td>
                          <td className="py-4 px-4 text-center text-blue-400 font-mono">
                            {student.studentCode}
                          </td>
                          <td className="py-4 px-4 text-center text-green-400 font-bold">
                            {studentGrades.length}
                          </td>
                          <td className="py-4 px-4 text-center">
                            <div className="flex items-center justify-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedStudent(student.id);
                                  setShowAddGrade(true);
                                }}
                                className="p-2 bg-green-600/20 hover:bg-green-600/30 rounded-lg transition-colors duration-300"
                                title="إضافة درجة"
                              >
                                <Plus className="w-4 h-4 text-green-400" />
                              </button>
                              
                              <button
                                onClick={() => deleteUser(student.id)}
                                className="p-2 bg-red-600/20 hover:bg-red-600/30 rounded-lg transition-colors duration-300"
                                title="حذف الطالب"
                              >
                                <Trash2 className="w-4 h-4 text-red-400" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            
            {filteredStudents.length > 0 && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => setShowDeleteAll(true)}
                  className="px-6 py-3 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 rounded-lg transition-all duration-300 hover:scale-105 text-red-400 font-medium"
                  style={{ fontFamily: 'Cairo, sans-serif' }}
                >
                  <Trash2 className="w-5 h-5 inline-block ml-2" />
                  حذف جميع الطلاب
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'grades' && (
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white text-glow-green flex items-center space-x-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                <Trophy className="w-6 h-6 text-green-400" />
                <span>إدارة الدرجات</span>
              </h3>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 pr-4 py-2 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                    placeholder="البحث في الطلاب..."
                    style={{ fontFamily: 'Cairo, sans-serif' }}
                  />
                </div>
                
                <button
                  onClick={() => setShowAddGrade(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 rounded-lg transition-all duration-300 hover:scale-105"
                >
                  <Plus className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-medium text-glow-green" style={{ fontFamily: 'Cairo, sans-serif' }}>إضافة درجة</span>
                </button>
              </div>
            </div>
            
            {/* Students with their grades */}
            <div className="space-y-6">
              {filteredStudents.map((student, index) => {
                const studentGrades = getStudentGrades(student.id);
                const averageGrade = studentGrades.length > 0 
                  ? studentGrades.reduce((sum, grade) => sum + (grade.grade / grade.maxGrade) * 100, 0) / studentGrades.length 
                  : 0;

                return (
                  <div 
                    key={student.id}
                    className="bg-gray-700/30 rounded-xl p-6 border border-gray-600/30 hover:border-green-500/50 transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Student Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-white">{student.name}</h4>
                          <p className="text-gray-400 text-sm">{student.stage ? getStageLabel(student.stage) : 'غير محدد'}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-sm text-gray-400">المعدل</p>
                          <p className="text-lg font-bold text-green-400">{averageGrade.toFixed(1)}%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-400">الامتحانات</p>
                          <p className="text-lg font-bold text-blue-400">{studentGrades.length}</p>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedStudent(student.id);
                            setShowAddGrade(true);
                          }}
                          className="p-2 bg-green-600/20 hover:bg-green-600/30 rounded-lg transition-colors duration-300"
                          title="إضافة درجة"
                        >
                          <Plus className="w-4 h-4 text-green-400" />
                        </button>
                      </div>
                    </div>

                    {/* Student Grades */}
                    {studentGrades.length === 0 ? (
                      <div className="text-center py-8">
                        <BookOpen className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                        <p className="text-gray-400">لا توجد درجات مسجلة</p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-600/50">
                              <th className="text-right py-2 px-3 text-gray-300 text-sm">اسم الامتحان</th>
                              <th className="text-center py-2 px-3 text-gray-300 text-sm">الدرجة</th>
                              <th className="text-center py-2 px-3 text-gray-300 text-sm">النسبة المئوية</th>
                              <th className="text-center py-2 px-3 text-gray-300 text-sm">التاريخ</th>
                              <th className="text-center py-2 px-3 text-gray-300 text-sm">الإجراءات</th>
                            </tr>
                          </thead>
                          <tbody>
                            {studentGrades.map((grade) => {
                              const percentage = (grade.grade / grade.maxGrade) * 100;
                              const gradeColor = percentage >= 90 ? 'text-green-400' : 
                                               percentage >= 80 ? 'text-blue-400' : 
                                               percentage >= 70 ? 'text-yellow-400' : 'text-red-400';
                              
                              return (
                                <tr 
                                  key={grade.id} 
                                  className="border-b border-gray-600/30 hover:bg-gray-600/20 transition-colors duration-300"
                                >
                                  <td className="py-3 px-3 text-white text-sm">
                                    {editingGrade === grade.id ? (
                                      <input
                                        type="text"
                                        value={editGradeForm.examName}
                                        onChange={(e) => setEditGradeForm({ ...editGradeForm, examName: e.target.value })}
                                        className="w-full px-2 py-1 bg-gray-600/50 border border-gray-500/50 rounded text-white text-sm"
                                      />
                                    ) : (
                                      grade.examName
                                    )}
                                  </td>
                                  <td className={`py-3 px-3 text-center font-bold text-sm ${gradeColor}`}>
                                    {editingGrade === grade.id ? (
                                      <div className="flex items-center justify-center space-x-1">
                                        <input
                                          type="number"
                                          value={editGradeForm.grade}
                                          onChange={(e) => setEditGradeForm({ ...editGradeForm, grade: e.target.value })}
                                          className="w-12 px-1 py-1 bg-gray-600/50 border border-gray-500/50 rounded text-white text-sm text-center"
                                          step="0.5"
                                        />
                                        <span>/</span>
                                        <input
                                          type="number"
                                          value={editGradeForm.maxGrade}
                                          onChange={(e) => setEditGradeForm({ ...editGradeForm, maxGrade: e.target.value })}
                                          className="w-12 px-1 py-1 bg-gray-600/50 border border-gray-500/50 rounded text-white text-sm text-center"
                                          step="0.5"
                                        />
                                      </div>
                                    ) : (
                                      `${grade.grade} / ${grade.maxGrade}`
                                    )}
                                  </td>
                                  <td className={`py-3 px-3 text-center font-bold text-sm ${gradeColor}`}>
                                    {editingGrade === grade.id ? 
                                      `${((parseFloat(editGradeForm.grade) || 0) / (parseFloat(editGradeForm.maxGrade) || 1) * 100).toFixed(1)}%` :
                                      `${percentage.toFixed(1)}%`
                                    }
                                  </td>
                                  <td className="py-3 px-3 text-center text-gray-400 text-sm">
                                    {new Date(grade.date).toLocaleDateString('ar-EG')}
                                  </td>
                                  <td className="py-3 px-3 text-center">
                                    <div className="flex items-center justify-center space-x-1">
                                      {editingGrade === grade.id ? (
                                        <>
                                          <button
                                            onClick={() => handleUpdateGrade(grade.id)}
                                            className="p-1 bg-green-600/20 hover:bg-green-600/30 rounded transition-colors duration-300"
                                            title="حفظ"
                                          >
                                            <Save className="w-3 h-3 text-green-400" />
                                          </button>
                                          <button
                                            onClick={handleCancelEdit}
                                            className="p-1 bg-gray-600/20 hover:bg-gray-600/30 rounded transition-colors duration-300"
                                            title="إلغاء"
                                          >
                                            <X className="w-3 h-3 text-gray-400" />
                                          </button>
                                        </>
                                      ) : (
                                        <>
                                          <button
                                            onClick={() => handleEditGrade(grade)}
                                            className="p-1 bg-blue-600/20 hover:bg-blue-600/30 rounded transition-colors duration-300"
                                            title="تعديل"
                                          >
                                            <Edit className="w-3 h-3 text-blue-400" />
                                          </button>
                                          <button
                                            onClick={() => deleteGrade(grade.id)}
                                            className="p-1 bg-red-600/20 hover:bg-red-600/30 rounded transition-colors duration-300"
                                            title="حذف"
                                          >
                                            <Trash2 className="w-3 h-3 text-red-400" />
                                          </button>
                                        </>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
              
              {filteredStudents.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">لا يوجد طلاب مسجلين</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="bg-gray-800/30 backdrop-blur-md rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white text-glow-purple flex items-center space-x-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                <BookOpen className="w-6 h-6 text-purple-400" />
                <span>الأخبار والملفات</span>
              </h3>
              
              <div className="flex items-center space-x-4">
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  className="px-4 py-2 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  style={{ fontFamily: 'Cairo, sans-serif' }}
                >
                  <option value="">اختر المرحلة</option>
                  {stages.map((stage) => (
                    <option key={stage.value} value={stage.value}>
                      {stage.label}
                    </option>
                  ))}
                </select>
                
                <label className="flex items-center space-x-2 px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <Plus className="w-4 h-4 text-purple-400" />
                  <span className="text-purple-400 font-medium text-glow-purple" style={{ fontFamily: 'Cairo, sans-serif' }}>رفع ملف</span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.gif,.mp4,.mov,.avi,.mkv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            
            {uploadedFiles.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 text-lg text-glow" style={{ fontFamily: 'Amiri, serif' }}>لا توجد ملفات مرفوعة</p>
                <p className="text-gray-500 text-sm mt-2" style={{ fontFamily: 'Amiri, serif' }}>اختر "رفع ملف PDF" لإضافة ملفات جديدة</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {uploadedFiles.map((file, index) => (
                  <div 
                    key={file.id}
                    className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30 hover:border-purple-500/50 transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center">
                          {file.type?.startsWith('image/') ? (
                            <img src={file.url} alt={file.name} className="w-8 h-8 object-cover rounded" />
                          ) : file.type?.startsWith('video/') ? (
                            <video className="w-8 h-8 object-cover rounded">
                              <source src={file.url} type={file.type} />
                            </video>
                          ) : (
                            <BookOpen className="w-5 h-5 text-purple-400" />
                          )}
                        </div>
                        <div>
                          <h4 className="text-white font-medium text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>{file.name}</h4>
                          <p className="text-gray-400 text-xs" style={{ fontFamily: 'Amiri, serif' }}>
                            {getStageLabel(file.stage)} - {new Date(file.date).toLocaleDateString('ar-EG')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 rounded-lg transition-colors duration-300 text-sm"
                          style={{ fontFamily: 'Cairo, sans-serif' }}
                        >
                          عرض
                        </a>
                        <button
                          onClick={() => setUploadedFiles(uploadedFiles.filter(f => f.id !== file.id))}
                          className="p-1 bg-red-600/20 hover:bg-red-600/30 rounded-lg transition-colors duration-300"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Delete All Confirmation Modal */}
        {showDeleteAll && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-red-500/50 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2 text-glow" style={{ fontFamily: 'Cairo, sans-serif' }}>
                <AlertCircle className="w-6 h-6 text-red-400" />
                <span>تأكيد حذف جميع الطلاب</span>
              </h3>
              
              <p className="text-gray-300 mb-6 text-glow" style={{ fontFamily: 'Amiri, serif' }}>
                هل أنت متأكد من حذف جميع الطلاب؟ هذا الإجراء لا يمكن التراجع عنه.
              </p>
              
              <div className="flex space-x-4">
                <button
                  onClick={handleDeleteAllStudents}
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 text-glow"
                  style={{ fontFamily: 'Cairo, sans-serif' }}
                >
                  حذف الكل
                </button>
                
                <button
                  onClick={() => setShowDeleteAll(false)}
                  className="flex-1 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105"
                  style={{ fontFamily: 'Cairo, sans-serif' }}
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Grade Modal */}
        {showAddGrade && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <Plus className="w-6 h-6 text-green-400" />
                <span>إضافة درجة جديدة</span>
              </h3>
              
              <form onSubmit={handleAddGrade} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    اختر الطالب
                  </label>
                  <select
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                    required
                  >
                    <option value="">اختر طالب</option>
                    {students.map((student) => (
                      <option key={student.id} value={student.id}>
                        {student.name} - {student.studentCode}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    اسم الامتحان
                  </label>
                  <input
                    type="text"
                    value={gradeForm.examName}
                    onChange={(e) => setGradeForm({ ...gradeForm, examName: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                    placeholder="مثال: امتحان الشهر الأول"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      الدرجة المحصلة
                    </label>
                    <input
                      type="number"
                      value={gradeForm.grade}
                      onChange={(e) => setGradeForm({ ...gradeForm, grade: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                      placeholder="85"
                      min="0"
                      step="0.5"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      الدرجة الكاملة
                    </label>
                    <input
                      type="number"
                      value={gradeForm.maxGrade}
                      onChange={(e) => setGradeForm({ ...gradeForm, maxGrade: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                      placeholder="100"
                      min="1"
                      step="0.5"
                      required
                    />
                  </div>
                </div>
                
                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    إضافة الدرجة
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddGrade(false);
                      setSelectedStudent('');
                      setGradeForm({ examName: '', grade: '', maxGrade: '' });
                    }}
                    className="flex-1 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;