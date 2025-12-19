
import { Employee, VacationRequest, RequestStatus } from './types';

export const CURRENT_USER_ID = 'emp-001';

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'emp-001',
    name: 'Ana Silva',
    role: 'Desenvolvedora Senior',
    department: 'Engenharia',
    hireDate: '2022-03-15',
    vacationBalance: 12,
    avatar: 'https://picsum.photos/seed/ana/100/100'
  },
  {
    id: 'emp-002',
    name: 'Bruno Souza',
    role: 'Analista de RH',
    department: 'Recursos Humanos',
    hireDate: '2021-06-10',
    vacationBalance: 30,
    avatar: 'https://picsum.photos/seed/bruno/100/100'
  },
  {
    id: 'emp-003',
    name: 'Carla Dias',
    role: 'Gerente de Produto',
    department: 'Produto',
    hireDate: '2020-01-20',
    vacationBalance: 18,
    avatar: 'https://picsum.photos/seed/carla/100/100'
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
    days: 30,
    reason: 'Casamento e Lua de Mel',
    createdAt: '2024-03-05'
  }
];
