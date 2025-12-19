
export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED'
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  hireDate: string;
  vacationBalance: number;
  avatar?: string;
}

export interface VacationRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  status: RequestStatus;
  days: number;
  reason: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'EMPLOYEE' | 'HR_ADMIN';
}
