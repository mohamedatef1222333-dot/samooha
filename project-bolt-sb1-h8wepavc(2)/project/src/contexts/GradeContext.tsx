import React, { createContext, useContext, useState, useEffect } from 'react';
import { Grade } from '../types';
import { supabase } from '../lib/supabase';

interface GradeContextType {
  grades: Grade[];
  addGrade: (grade: Omit<Grade, 'id'>) => Promise<void>;
  updateGrade: (gradeId: string, updates: Partial<Grade>) => Promise<void>;
  deleteGrade: (gradeId: string) => Promise<void>;
  getStudentGrades: (studentId: string) => Grade[];
  loading: boolean;
}

const GradeContext = createContext<GradeContextType | undefined>(undefined);

export const useGrades = () => {
  const context = useContext(GradeContext);
  if (!context) {
    throw new Error('useGrades must be used within a GradeProvider');
  }
  return context;
};

export const GradeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGrades();
  }, []);

  const loadGrades = async () => {
    try {
      const { data, error } = await supabase
        .from('grades')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;

      const formattedGrades: Grade[] = data.map(dbGrade => ({
        id: dbGrade.id,
        studentId: dbGrade.student_id,
        examName: dbGrade.exam_name,
        grade: dbGrade.grade,
        maxGrade: dbGrade.max_grade,
        date: new Date(dbGrade.date),
      }));

      setGrades(formattedGrades);
    } catch (error) {
      console.error('Error loading grades:', error);
      // Fallback to localStorage
      const savedGrades = localStorage.getItem('grades');
      if (savedGrades) {
        setGrades(JSON.parse(savedGrades));
      }
    } finally {
      setLoading(false);
    }
  };

  const addGrade = async (gradeData: Omit<Grade, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('grades')
        .insert({
          student_id: gradeData.studentId,
          exam_name: gradeData.examName,
          grade: gradeData.grade,
          max_grade: gradeData.maxGrade,
          date: gradeData.date.toISOString(),
        })
        .select()
        .single();

      if (error) throw error;
      await loadGrades();
    } catch (error) {
      console.error('Error adding grade:', error);
      // Fallback to localStorage
      const newGrade: Grade = {
        ...gradeData,
        id: Date.now().toString(),
      };
      const updatedGrades = [...grades, newGrade];
      setGrades(updatedGrades);
      localStorage.setItem('grades', JSON.stringify(updatedGrades));
    }
  };

  const updateGrade = async (gradeId: string, updates: Partial<Grade>) => {
    try {
      const { error } = await supabase
        .from('grades')
        .update({
          exam_name: updates.examName,
          grade: updates.grade,
          max_grade: updates.maxGrade,
          date: updates.date?.toISOString(),
        })
        .eq('id', gradeId);

      if (error) throw error;
      await loadGrades();
    } catch (error) {
      console.error('Error updating grade:', error);
      // Fallback to localStorage
      const updatedGrades = grades.map(g => g.id === gradeId ? { ...g, ...updates } : g);
      setGrades(updatedGrades);
      localStorage.setItem('grades', JSON.stringify(updatedGrades));
    }
  };

  const deleteGrade = async (gradeId: string) => {
    try {
      const { error } = await supabase
        .from('grades')
        .delete()
        .eq('id', gradeId);

      if (error) throw error;
      await loadGrades();
    } catch (error) {
      console.error('Error deleting grade:', error);
      // Fallback to localStorage
      const updatedGrades = grades.filter(g => g.id !== gradeId);
      setGrades(updatedGrades);
      localStorage.setItem('grades', JSON.stringify(updatedGrades));
    }
  };

  const getStudentGrades = (studentId: string) => {
    return grades.filter(g => g.studentId === studentId);
  };

  return (
    <GradeContext.Provider value={{
      grades,
      addGrade,
      updateGrade,
      deleteGrade,
      getStudentGrades,
      loading,
    }}>
      {children}
    </GradeContext.Provider>
  );
};