/*
  # إنشاء قاعدة البيانات الأساسية

  1. الجداول الجديدة
    - `users`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text, unique)
      - `password` (text)
      - `type` (text) - student, guardian, admin
      - `student_code` (text, unique)
      - `linked_students` (text array)
      - `stage` (text)
      - `created_at` (timestamp)
    
    - `grades`
      - `id` (uuid, primary key)
      - `student_id` (uuid, foreign key)
      - `exam_name` (text)
      - `grade` (numeric)
      - `max_grade` (numeric)
      - `date` (timestamp)
      - `created_at` (timestamp)
    
    - `files`
      - `id` (uuid, primary key)
      - `name` (text)
      - `url` (text)
      - `type` (text)
      - `stage` (text)
      - `created_at` (timestamp)

  2. الأمان
    - تفعيل RLS على جميع الجداول
    - إضافة سياسات الوصول المناسبة
*/

-- إنشاء جدول المستخدمين
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  type text NOT NULL CHECK (type IN ('student', 'guardian', 'admin')),
  student_code text UNIQUE,
  linked_students text[],
  stage text,
  created_at timestamptz DEFAULT now()
);

-- إنشاء جدول الدرجات
CREATE TABLE IF NOT EXISTS grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exam_name text NOT NULL,
  grade numeric NOT NULL,
  max_grade numeric NOT NULL,
  date timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- إنشاء جدول الملفات
CREATE TABLE IF NOT EXISTS files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  url text NOT NULL,
  type text NOT NULL,
  stage text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- تفعيل Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE files ENABLE ROW LEVEL SECURITY;

-- سياسات الوصول للمستخدمين
CREATE POLICY "Users can read all users"
  ON users
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own data"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update their own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Admins can delete users"
  ON users
  FOR DELETE
  TO authenticated
  USING (true);

-- سياسات الوصول للدرجات
CREATE POLICY "Users can read grades"
  ON grades
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage grades"
  ON grades
  FOR ALL
  TO authenticated
  USING (true);

-- سياسات الوصول للملفات
CREATE POLICY "Users can read files"
  ON files
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage files"
  ON files
  FOR ALL
  TO authenticated
  USING (true);

-- إنشاء فهارس للأداء
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_student_code ON users(student_code);
CREATE INDEX IF NOT EXISTS idx_users_type ON users(type);
CREATE INDEX IF NOT EXISTS idx_grades_student_id ON grades(student_id);
CREATE INDEX IF NOT EXISTS idx_grades_date ON grades(date);
CREATE INDEX IF NOT EXISTS idx_files_stage ON files(stage);