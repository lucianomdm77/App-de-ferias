
export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED'
}

export enum LeaveType {
  VACATION = 'VACATION',
  MEDICAL = 'MEDICAL',
  UNPAID = 'UNPAID',
  MATERNITY_PATERNITY = 'MATERNITY_PATERNITY'
}

export interface VacationRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  status: RequestStatus;
  type: LeaveType;
  days: number;
  reason: string;
  adminComment?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'EMPLOYEE' | 'HR_ADMIN';
  department?: string;
  position?: string;
  hireDate?: string;
  vacationBalance: number; // Saldo em dias
}
