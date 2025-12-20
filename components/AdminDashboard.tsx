
import React, { useState, useEffect } from 'react';
import { Check, X, Clock, User as UserIcon, Calendar, AlertCircle, MessageSquare } from 'lucide-react';
import { VacationRequest, RequestStatus, LeaveType, User } from '../types';

const AdminDashboard: React.FC = () => {
  const [requests, setRequests] = useState<VacationRequest[]>([]);
  const [rejectComment, setRejectComment] = useState<{id: string, text: string} | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('appferias_requests');
    if (saved) setRequests(JSON.parse(saved));
  }, []);

  const handleAction = (id: string, newStatus: RequestStatus, comment?: string) => {
    const request = requests.find(r => r.id === id);
    if (!request) return;

    // Atualizar status da solicitação
    const updatedRequests = requests.map(req => 
      req.id === id ? { ...req, status: newStatus, adminComment: comment } : req
    );
    setRequests(updatedRequests);
    localStorage.setItem('appferias_requests', JSON.stringify(updatedRequests));

    // Se aprovado e for do tipo VACATION, debitar do saldo do usuário (Simulação)
    if (newStatus === RequestStatus.APPROVED && request.type === LeaveType.VACATION) {
       // Aqui em um app real buscaríamos o User específico. 
       // Simulando que o usuário atual é quem fez o pedido para ver a mudança refletida:
       const userSaved = localStorage.getItem('appferias_user');
       if (userSaved) {
         const user = JSON.parse(userSaved);
         if (user.id === request.employeeId) {
            user.vacationBalance -= request.days;
            localStorage.setItem('appferias_user', JSON.stringify(user));
            // Recarrega a página ou dispara evento para atualizar UI
            window.dispatchEvent(new Event('storage'));
         }
       }
    }
    
    setRejectComment(null);
  };

  const pendingRequests = requests.filter(r => r.status === RequestStatus.PENDING);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Painel de Aprovações</h1>
          <p className="text-slate-500 mt-2">Central de decisões de RH para ausências e licenças.</p>
        </div>
        <div className="hidden md:flex bg-amber-50 px-4 py-2 rounded-xl border border-amber-100 items-center gap-2 text-amber-700">
           <AlertCircle size={18} />
           <span className="text-sm font-bold">{pendingRequests.length} pendências</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">Aguardando Resposta</h2>
          <span className="text-xs font-black uppercase text-slate-400">Total: {pendingRequests.length}</span>
        </div>

        <div className="divide-y divide-slate-100">
          {pendingRequests.length === 0 ? (
            <div className="p-20 text-center">
              <div className="inline-flex p-6 bg-emerald-50 text-emerald-500 rounded-full mb-4">
                <Check size={40} />
              </div>
              <p className="text-slate-500 font-medium">Tudo em dia! Nenhuma solicitação pendente.</p>
            </div>
          ) : (
            pendingRequests.map(req => (
              <div key={req.id} className="p-6 flex flex-col gap-4 hover:bg-slate-50/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center font-bold shadow-sm">
                      <UserIcon size={24} />
                    </div>
                    <div>
                      <p className="font-black text-slate-800 text-lg">{req.employeeName}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${req.type === LeaveType.VACATION ? 'bg-indigo-100 text-indigo-700' : req.type === LeaveType.MEDICAL ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>
                          {req.type}
                        </span>
                        <span className="text-sm text-slate-500 flex items-center gap-1">
                          <Calendar size={14} /> 
                          {new Date(req.startDate).toLocaleDateString()} — {new Date(req.endDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => handleAction(req.id, RequestStatus.APPROVED)}
                      className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                    >
                      <Check size={18} /> Aprovar
                    </button>
                    <button 
                      onClick={() => setRejectComment({id: req.id, text: ''})}
                      className="flex items-center gap-2 px-6 py-3 bg-white text-rose-600 border-2 border-rose-600 rounded-xl font-bold hover:bg-rose-50 transition-all"
                    >
                      <X size={18} /> Rejeitar
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-sm text-slate-600 italic">
                  "{req.reason || 'O colaborador não enviou justificativa.'}"
                </div>

                {rejectComment?.id === req.id && (
                  <div className="mt-2 p-4 bg-rose-50 rounded-2xl border border-rose-100 animate-in slide-in-from-top-2">
                    <div className="flex items-center gap-2 text-rose-800 font-bold mb-2">
                      <MessageSquare size={16} />
                      <label className="text-sm">Motivo da Rejeição:</label>
                    </div>
                    <textarea 
                      className="w-full p-3 rounded-xl border border-rose-200 focus:ring-2 focus:ring-rose-500 outline-none text-sm"
                      placeholder="Explique ao colaborador por que o pedido foi negado..."
                      value={rejectComment.text}
                      onChange={(e) => setRejectComment({...rejectComment, text: e.target.value})}
                    />
                    <div className="flex justify-end gap-2 mt-3">
                       <button onClick={() => setRejectComment(null)} className="px-4 py-2 text-slate-500 font-bold text-xs uppercase">Cancelar</button>
                       <button onClick={() => handleAction(req.id, RequestStatus.REJECTED, rejectComment.text)} className="px-4 py-2 bg-rose-600 text-white rounded-lg font-bold text-xs uppercase shadow-md">Confirmar Rejeição</button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
