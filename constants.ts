
import { UserRole, Student, Faculty, ApprovalRequest, SyllabusStatus } from './types';

export const COLORS = {
  primary: '#1E293B',
  secondary: '#3B82F6',
  success: '#22C55E',
  danger: '#EF4444',
  warning: '#F59E0B'
};

export const MOCK_FACULTY: Faculty[] = [
  { id: 'F001', name: 'Dr. Sarah Smith', status: 'In Class', subject: 'Data Structures', department: 'Computer Science' },
  { id: 'F002', name: 'Prof. James Wilson', status: 'Free', subject: 'Algorithms', department: 'Computer Science' },
  { id: 'F003', name: 'Dr. Emily Brown', status: 'On Leave', subject: 'DBMS', department: 'Mechanical Engineering' },
  { id: 'F004', name: 'Prof. Robert Langdon', status: 'In Class', subject: 'History of Arts', department: 'Arts & Humanities' },
  { id: 'F005', name: 'Dr. Alan Turing', status: 'Free', subject: 'Computation Theory', department: 'Computer Science' },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 'S101', name: 'Alice Thompson', department: 'Computer Science', year: 3, attendance: 92, gpa: 3.8, status: 'Present' },
  { id: 'S102', name: 'Bob Richards', department: 'Computer Science', year: 3, attendance: 78, gpa: 3.2, status: 'Present' },
  { id: 'S103', name: 'Charlie Davis', department: 'Mechanical Engineering', year: 2, attendance: 85, gpa: 3.5, status: 'Present' },
  { id: 'S104', name: 'Diana Prince', department: 'Electrical Engineering', year: 4, attendance: 95, gpa: 3.9, status: 'Present' },
  { id: 'S105', name: 'Ethan Hunt', department: 'Computer Science', year: 3, attendance: 65, gpa: 2.8, status: 'Present' },
];

export const MOCK_APPROVALS: ApprovalRequest[] = [
  { id: 'AR1', requester: 'Prof. James Wilson', type: 'Leave', reason: 'Personal medical appointment', status: 'Pending', date: '2023-10-27' },
  { id: 'AR2', requester: 'Alice Thompson', type: 'Exam Change', reason: 'Clash with internship', status: 'Pending', date: '2023-10-28' },
];

export const MOCK_SYLLABUS: SyllabusStatus[] = [
  { subject: 'Data Structures', progress: 65 },
  { subject: 'Operating Systems', progress: 40 },
  { subject: 'Web Technologies', progress: 85 },
];

export const ROLE_CONFIG = {
  [UserRole.ADMIN]: { title: 'System Administration', color: 'slate' },
  [UserRole.PRINCIPAL]: { title: 'College Dashboard', color: 'blue' },
  [UserRole.HOD]: { title: 'Department Dashboard', color: 'indigo' },
  [UserRole.STAFF]: { title: 'Academic Portal', color: 'emerald' },
  [UserRole.STUDENT]: { title: 'Student Portal', color: 'orange' },
};
