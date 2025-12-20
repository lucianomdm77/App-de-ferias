
import React, { useState, useEffect } from 'react';
import { Calendar, Info, Send, Check, AlertCircle, FileText } from 'lucide-react';
import { VacationRequest, RequestStatus, LeaveType, User } from '../types';

const VacationForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    type: LeaveType.VACATION
  });

  useEffect(() => {
    const saved = localStorage.getItem('appferias_user');
    if (saved) setCurrentUser(JSON.parse(saved));
  }, []);

  const calculateDays = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays > 0 ? diffDays : 0;
  };

  const days = calculateDays();
  const balance = currentUser?.vacationBalance || 0;
  const isInvalid = formData.type === LeaveType.VACATION && days > balance;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (days <= 0 || isInvalid) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      const savedRequests = JSON.parse(localStorage.getItem('appferias_requests') || '[]');
      const newRequest: VacationRequest = {
        id: 'req-' + Date.now(),
        employeeId: currentUser?.id || 'unknown',
        employeeName: currentUser?.name || 'Usuário',
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: RequestStatus.PENDING,
        type: formData.type,
        days: days,
        reason: formData.reason,
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('appferias_requests', JSON.stringify([...savedRequests, newRequest]));
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
      setFormData({ startDate: '', endDate: '', reason: '', type: LeaveType.VACATION });
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Solicitar Ausência</h1>
          <p className="text-slate-500 mt-2">Escolha o tipo de licença e as datas desejadas.</p>
        </div>
        <div className="bg-white px-6 py-4 rounded-2xl border border-indigo-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-black text-indigo-400 tracking-widest">Seu Saldo Atual</p>
            <p className="text-2xl font-black text-indigo-600">{balance} <span className="text-sm font-normal text-slate-400">dias</span></p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Tipo de Solicitação</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { id: LeaveType.VACATION, label: 'Férias CLT', color: 'indigo' },
                { id: LeaveType.MEDICAL, label: 'Licença Médica', color: 'blue' },
                { id: LeaveType.UNPAID, label: 'Não Remunerada', color: 'slate' }
              ].map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFormData({...formData, type: t.id})}
                  className={`px-4 py-3 rounded-xl border-2 transition-all font-bold text-sm ${formData.type === t.id ? `bg-${t.color}-600 border-${t.color}-600 text-white` : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Data de Início</label>
              <input required type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Data de Término</label>
              <input required type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Motivo / Justificativa (Opcional)</label>
            <textarea rows={3} placeholder="Descreva brevemente o motivo..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none" value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} />
          </div>

          <div className={`p-5 rounded-2xl flex items-center justify-between transition-colors ${isInvalid ? 'bg-rose-50 border border-rose-100 text-rose-700' : 'bg-slate-50 border border-slate-100 text-slate-700'}`}>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isInvalid ? 'bg-rose-100' : 'bg-white shadow-sm'}`}>
                {isInvalid ? <AlertCircle size={20} /> : <FileText size={20} />}
              </div>
              <span className="font-bold">Total Solicitado</span>
            </div>
            <span className="text-xl font-black">{days} dias</span>
          </div>

          {isInvalid && (
            <div className="flex items-start gap-2 text-rose-600 bg-rose-50 p-4 rounded-xl border border-rose-100 animate-pulse">
              <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
              <p className="text-sm font-bold">Saldo Insuficiente! Você possui apenas {balance} dias de férias disponíveis.</p>
            </div>
          )}

          <button 
            type="submit"
            disabled={isSubmitting || days <= 0 || isInvalid}
            className={`w-full py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
              isSuccess ? 'bg-emerald-500 text-white' : 
              (isSubmitting || days <= 0 || isInvalid) ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100'
            }`}
          >
            {isSuccess ? <><Check size={20} /> Solicitação Enviada!</> : isSubmitting ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={20} /> Enviar para Aprovação</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VacationForm;
