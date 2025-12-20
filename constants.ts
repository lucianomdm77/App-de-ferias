
// Fix: Updated import to use User instead of Employee and added LeaveType
import { User, VacationRequest, RequestStatus, LeaveType } from './types';

export const CURRENT_USER_ID = 'emp-001';

// Fix: Changed type to User[] and updated objects to match User interface (added email, moved role to position, updated role)
export const MOCK_EMPLOYEES: User[] = [
  {
    id: 'emp-001',
    name: 'Ana Silva',
    email: 'ana.silva@appferias.com.br',
    role: 'EMPLOYEE',
    position: 'Desenvolvedora Senior',
    department: 'Engenharia',
    hireDate: '2022-03-15',
    vacationBalance: 12
  },
  {
    id: 'emp-002',
    name: 'Bruno Souza',
    email: 'bruno.souza@appferias.com.br',
    role: 'EMPLOYEE',
    position: 'Analista de RH',
    department: 'Recursos Humanos',
    hireDate: '2021-06-10',
    vacationBalance: 30
  },
  {
    id: 'emp-003',
    name: 'Carla Dias',
    email: 'carla.dias@appferias.com.br',
    role: 'HR_ADMIN',
    position: 'Gerente de Produto',
    department: 'Produto',
    hireDate: '2020-01-20',
    vacationBalance: 18
  }
];

export const MOCK_REQUESTS: VacationRequest[] = [
  {
    id: 'req-1',
    employeeId: 'emp-001',
    employeeName: 'Ana Silva',
    startDate: '2024-05-10',
    endDate: '2024-05-25',
    status: RequestStatus.APPROVED,
    // Fix: Added missing 'type' property as required by VacationRequest interface
    type: LeaveType.VACATION,
    days: 15,
    reason: 'Viagem de descanso anual',
    createdAt: '2024-01-10'
  },
  {
    id: 'req-2',
    employeeId: 'emp-002',
    employeeName: 'Bruno Souza',
    startDate: '2024-07-01',
    endDate: '2024-07-31',
    status: RequestStatus.PENDING,
    // Fix: Added missing 'type' property as required by VacationRequest interface
    type: LeaveType.VACATION,
    days: 30,
    reason: 'Casamento e Lua de Mel',
    createdAt: '2024-03-05'
  }
];
