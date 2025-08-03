export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  type: 'student' | 'guardian' | 'admin';
  studentCode?: string;
  linkedStudents?: string[];
  stage?: 'primary1' | 'primary2' | 'primary3' | 'primary4' | 'primary5' | 'primary6' | 'middle1' | 'middle2' | 'middle3' | 'high1' | 'high2' | 'high3';
  createdAt: Date;
}

export interface Grade {
  id: string;
  studentId: string;
  examName: string;
  grade: number;
  maxGrade: number;
  date: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}