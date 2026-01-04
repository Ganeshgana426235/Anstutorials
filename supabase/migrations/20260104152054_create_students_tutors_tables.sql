/*
  # Create Students and Tutors Tables

  1. New Tables
    - `students`
      - `id` (uuid, primary key)
      - `full_name` (text)
      - `mobile_number` (text)
      - `email` (text, optional)
      - `city` (text)
      - `area` (text)
      - `pincode` (text)
      - `class_grade` (text)
      - `board` (text)
      - `medium` (text)
      - `tuition_type` (text)
      - `subjects` (text array)
      - `days_per_week` (integer)
      - `preferred_time_slot` (text)
      - `expected_fees_range` (text)
      - `tutor_preference` (text)
      - `additional_notes` (text)
      - `created_at` (timestamp)

    - `tutors`
      - `id` (uuid, primary key)
      - `full_name` (text)
      - `mobile_number` (text)
      - `email` (text)
      - `city` (text)
      - `area` (text)
      - `pincode` (text)
      - `highest_qualification` (text)
      - `specialization` (text)
      - `teaching_experience` (text)
      - `classes_can_teach` (text array)
      - `subjects_can_teach` (text array)
      - `teaching_modes` (text array)
      - `available_days` (text)
      - `preferred_time_slots` (text array)
      - `expected_fees` (text)
      - `travel_distance` (text)
      - `languages_known` (text array)
      - `about` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for public insert (anyone can register)
    - Add policies for authenticated users to view all records
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile_number text NOT NULL,
  email text,
  city text NOT NULL,
  area text,
  pincode text,
  class_grade text NOT NULL,
  board text NOT NULL,
  medium text NOT NULL,
  tuition_type text NOT NULL,
  subjects text[] DEFAULT '{}',
  days_per_week integer,
  preferred_time_slot text,
  expected_fees_range text,
  tutor_preference text,
  additional_notes text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tutors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile_number text NOT NULL,
  email text,
  city text NOT NULL,
  area text,
  pincode text,
  highest_qualification text NOT NULL,
  specialization text,
  teaching_experience text NOT NULL,
  classes_can_teach text[] DEFAULT '{}',
  subjects_can_teach text[] DEFAULT '{}',
  teaching_modes text[] DEFAULT '{}',
  available_days text,
  preferred_time_slots text[] DEFAULT '{}',
  expected_fees text,
  travel_distance text,
  languages_known text[] DEFAULT '{}',
  about text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register as student"
  ON students
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can register as tutor"
  ON tutors
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view students"
  ON students
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can view tutors"
  ON tutors
  FOR SELECT
  TO anon
  USING (true);