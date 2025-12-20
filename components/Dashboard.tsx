
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Calendar,
  ChevronRight
} from 'lucide-react';
import { MOCK_EMPLOYEES, CURRENT_USER_ID, MOCK_REQUESTS } from '../constants';
import { RequestStatus } from '../types';

const data = [
  { name: 'Jan', requests: 4 },
  { name: 'Fev', requests: 2 },
  { name: 'Mar', requests: 5 },
  { name: 'Abr', requests: 8 },
  { name: 'Mai', requests: 3 },
  { name: 'Jun', requests: 12 },
  { name: 'Jul', requests: 15 },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = MOCK_EMPLOYEES.find(e => e.id === CURRENT_USER_ID);
  const myRequests = MOCK_REQUESTS.filter(r => r.employeeId === CURRENT_USER_ID);

  const stats = [
    { 
      label: 'Saldo de Férias', 
      value: `${currentUser?.vacationBalance} dias`, 
      icon: <Calendar className="text-blue-600" />,
      color: 'bg-blue-50' 
    },
    { 
      label: 'Pedidos Aprovados', 
      value: myRequests.filter(r => r.status === RequestStatus.APPROVED).length, 
      icon: <CheckCircle2 className="text-emerald-600" />,
      color: 'bg-emerald-50' 
    },
    { 
      label: 'Pedidos Pendentes', 
      value: myRequests.filter(r => r.status === RequestStatus.PENDING).length, 
      icon: <Clock className="text-amber-600" />,
      color: 'bg-amber-50' 
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Bem-vindo, {currentUser?.name}!</h1>
          <p className="text-slate-500 mt-2">Aqui está um resumo do seu status de férias e agendamentos.</p>
        </div>
        <button 
          onClick={() => navigate('/request')}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hidden md:block"
        >
          Nova Solicitação
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-slate-800">Tendência de Férias na Empresa</h2>
            <select className="bg-slate-50 border-none rounded-lg text-sm px-3 py-2 text-slate-600 outline-none">
              <option>Ano 2024</option>
              <option>Ano 2023</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="requests" radius={[6, 6, 0, 0]} barSize={40}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.requests > 10 ? '#4338ca' : '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">Atividade Recente</h2>
            <button 
              onClick={() => navigate('/history')}
              className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold"
            >
              Ver todos
            </button>
          </div>
          
          <div className="space-y-4 flex-1">
            {myRequests.slice(0, 3).map((req) => (
              <div 
                key={req.id} 
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer"
                onClick={() => navigate('/history')}
              >
                <div className={`w-2 h-10 rounded-full ${
                  req.status === RequestStatus.APPROVED ? 'bg-emerald-500' : 
                  req.status === RequestStatus.PENDING ? 'bg-amber-500' : 'bg-rose-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800 truncate">{req.days} dias de férias</p>
                  <p className="text-xs text-slate-500">Início em: {new Date(req.startDate).toLocaleDateString('pt-BR')}</p>
                </div>
                <ChevronRight className="text-slate-300" size={16} />
              </div>
            ))}

            {myRequests.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-3 py-10">
                <div className="p-4 bg-slate-50 rounded-full">
                  <AlertCircle className="text-slate-400" size={32} />
                </div>
                <p className="text-slate-500 text-sm">Nenhum pedido recente encontrado.</p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-50">
            <button 
              onClick={() => navigate('/request')}
              className="w-full bg-indigo-50 text-indigo-700 font-bold py-3 rounded-xl hover:bg-indigo-100 transition-colors"
            >
              Solicitar Novas Férias
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
