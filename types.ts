
export enum UserRole {
  ADMIN = 'ADMIN',
  PRINCIPAL = 'PRINCIPAL',
  HOD = 'HOD',
  STAFF = 'STAFF',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department?: string;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  department: string;
  year: number;
  attendance: number;
  gpa: number;
  status: 'Present' | 'Absent';
}

export interface Faculty {
  id: string;
  name: string;
  status: 'In Class' | 'Free' | 'On Leave';
  subject: string;
  department?: string;
}

export interface ApprovalRequest {
  id: string;
  requester: string;
  type: 'Leave' | 'Resource' | 'Exam Change';
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
}

export interface SyllabusStatus {
  subject: string;
  progress: number;
}
