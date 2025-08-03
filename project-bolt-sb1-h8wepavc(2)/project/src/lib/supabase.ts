import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          name: string;
          email: string;
          password: string;
          type: 'student' | 'guardian' | 'admin';
          student_code: string | null;
          linked_students: string[] | null;
          stage: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          password: string;
          type: 'student' | 'guardian' | 'admin';
          student_code?: string | null;
          linked_students?: string[] | null;
          stage?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          password?: string;
          type?: 'student' | 'guardian' | 'admin';
          student_code?: string | null;
          linked_students?: string[] | null;
          stage?: string | null;
          created_at?: string;
        };
      };
      grades: {
        Row: {
          id: string;
          student_id: string;
          exam_name: string;
          grade: number;
          max_grade: number;
          date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          exam_name: string;
          grade: number;
          max_grade: number;
          date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          exam_name?: string;
          grade?: number;
          max_grade?: number;
          date?: string;
          created_at?: string;
        };
      };
      files: {
        Row: {
          id: string;
          name: string;
          url: string;
          type: string;
          stage: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          url: string;
          type: string;
          stage: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          url?: string;
          type?: string;
          stage?: string;
          created_at?: string;
        };
      };
    };
  };
}