
import React, { useState, useEffect } from 'react';
import { Check, X, Clock, User as UserIcon, Calendar, AlertCircle } from 'lucide-react';
import { VacationRequest, RequestStatus } from '../types';

const AdminDashboard: React.FC = () => {
  const [requests, setRequests] = useState<VacationRequest[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('appferias_requests');
    if (saved) {
      setRequests(JSON.parse(saved));
    }
  }, []);

  const handleAction = (id: string, newStatus: RequestStatus) => {
    const updated = requests.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    );
    setRequests(updated);
    localStorage.setItem('appferias_requests', JSON.stringify(updated));
  };

  const pendingRequests = requests.filter(r => r.status === RequestStatus.PENDING);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Painel de Aprovações</h1>
        <p className="text-slate-500 mt-2">Gerencie as solicitações de férias pendentes dos seus colaboradores.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Pendentes</p>
          <p className="text-3xl font-bold text-amber-600">{pendingRequests.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Aprovados (Total)</p>
          <p className="text-3xl font-bold text-emerald-600">{requests.filter(r => r.status === RequestStatus.APPROVED).length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total de Pedidos</p>
          <p className="text-3xl font-bold text-indigo-600">{requests.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Solicitações Aguardando Resposta</h2>
        </div>

        <div className="divide-y divide-slate-100">
          {pendingRequests.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <div className="inline-flex p-4 bg-slate-50 rounded-full mb-4">
                <Clock size={32} />
              </div>
              <p>Nenhuma solicitação pendente no momento.</p>
            </div>
          ) : (
            pendingRequests.map(req => (
              <div key={req.id} className="p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center font-bold">
                    <UserIcon size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{req.employeeName}</p>
                    <p className="text-sm text-slate-500 flex items-center gap-1">
                      <Calendar size={14} /> 
                      {new Date(req.startDate).toLocaleDateString()} a {new Date(req.endDate).toLocaleDateString()} ({req.days} dias)
                    </p>
                  </div>
                </div>
                
                <div className="flex-1">
                   <p className="text-sm text-slate-600 italic">"{req.reason || 'Sem justificativa'}"</p>
                </div>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => handleAction(req.id, RequestStatus.APPROVED)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-50 text-emerald-700 rounded-xl font-bold hover:bg-emerald-100 transition-all border border-emerald-100"
                  >
                    <Check size={18} /> Aprovar
                  </button>
                  <button 
                    onClick={() => handleAction(req.id, RequestStatus.REJECTED)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-rose-50 text-rose-700 rounded-xl font-bold hover:bg-rose-100 transition-all border border-rose-100"
                  >
                    <X size={18} /> Reprovar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
