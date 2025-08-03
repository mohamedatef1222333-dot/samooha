import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState } from '../types';
import { supabase } from '../lib/supabase';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  loginAsGuardian: (studentCode: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<string>;
  logout: () => void;
  linkStudent: (guardianId: string, studentCode: string) => boolean;
  getAllUsers: () => User[];
  updateUser: (userId: string, updates: Partial<User>) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
    loadCurrentUser();
  }, []);

  const loadUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const formattedUsers: User[] = data.map(dbUser => ({
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        password: dbUser.password,
        type: dbUser.type,
        studentCode: dbUser.student_code,
        linkedStudents: dbUser.linked_students,
        stage: dbUser.stage as any,
        createdAt: new Date(dbUser.created_at),
      }));

      setUsers(formattedUsers);
    } catch (error) {
      console.error('Error loading users:', error);
      // Fallback to localStorage
      const savedUsers = localStorage.getItem('users');
      if (savedUsers) {
        setUsers(JSON.parse(savedUsers));
      }
    } finally {
      setLoading(false);
    }
  };

  const loadCurrentUser = () => {
    const savedCurrentUser = localStorage.getItem('currentUser');
    if (savedCurrentUser) {
      setUser(JSON.parse(savedCurrentUser));
    }
  };

  const generateStudentCode = () => {
    return Math.random().toString(36).substr(2, 8).toUpperCase();
  };

  const register = async (userData: Omit<User, 'id' | 'createdAt'>): Promise<string> => {
    const studentCode = userData.type === 'student' ? generateStudentCode() : undefined;
    
    try {
      const { data, error } = await supabase
        .from('users')
        .insert({
          name: userData.name,
          email: userData.email,
          password: userData.password!,
          type: userData.type,
          student_code: studentCode,
          linked_students: userData.type === 'guardian' ? [] : null,
          stage: userData.stage,
        })
        .select()
        .single();

      if (error) throw error;

      await loadUsers();
      return studentCode || '';
    } catch (error) {
      console.error('Error registering user:', error);
      // Fallback to localStorage
      const newUser: User = {
        ...userData,
        password: userData.password,
        id: Date.now().toString(),
        createdAt: new Date(),
        studentCode,
        linkedStudents: userData.type === 'guardian' ? [] : undefined,
      };

      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      
      return studentCode || '';
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    if (email === 'admin' && password === '0025') {
      const adminUser: User = {
        id: 'admin',
        name: 'Mr. Sameh Al-Faidi',
        email: 'admin',
        type: 'admin',
        createdAt: new Date(),
      };
      setUser(adminUser);
      localStorage.setItem('currentUser', JSON.stringify(adminUser));
      return true;
    }

    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const loginAsGuardian = async (studentCode: string): Promise<boolean> => {
    const student = users.find(u => u.studentCode === studentCode && u.type === 'student');
    if (student) {
      const guardianUser: User = {
        id: `guardian_${student.id}`,
        name: `ولي أمر ${student.name}`,
        email: `guardian_${student.email}`,
        type: 'guardian',
        linkedStudents: [student.id],
        createdAt: new Date(),
      };
      setUser(guardianUser);
      localStorage.setItem('currentUser', JSON.stringify(guardianUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const linkStudent = (guardianId: string, studentCode: string): boolean => {
    const student = users.find(u => u.studentCode === studentCode && u.type === 'student');
    return !!student;
  };

  const getAllUsers = () => users;

  const updateUser = async (userId: string, updates: Partial<User>) => {
    try {
      const { error } = await supabase
        .from('users')
        .update({
          name: updates.name,
          email: updates.email,
          password: updates.password,
          type: updates.type,
          student_code: updates.studentCode,
          linked_students: updates.linkedStudents,
          stage: updates.stage,
        })
        .eq('id', userId);

      if (error) throw error;
      await loadUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      // Fallback to localStorage
      const updatedUsers = users.map(u => u.id === userId ? { ...u, ...updates } : u);
      setUsers(updatedUsers);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
    }
  };

  const deleteUser = async (userId: string) => {
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userId);

      if (error) throw error;
      await loadUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      // Fallback to localStorage
      const updatedUsers = users.filter(u => u.id !== userId);
      setUsers(updatedUsers);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      loginAsGuardian,
      register,
      logout,
      linkStudent,
      getAllUsers,
      updateUser,
      deleteUser,
      loading,
    }}>
      {children}
    </AuthContext.Provider>
  );
};