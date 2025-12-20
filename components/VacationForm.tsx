
import React, { useState } from 'react';
import { Calendar, Info, Send, Check, AlertCircle } from 'lucide-react';
import { MOCK_EMPLOYEES, CURRENT_USER_ID } from '../constants';
import { VacationRequest, RequestStatus } from '../types';

const VacationForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    abonoPecuniario: false
  });

  const calculateDays = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays > 0 ? diffDays : 0;
  };

  const days = calculateDays();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (days <= 0) return;
    
    setIsSubmitting(true);
    
    // Simular salvamento
    setTimeout(() => {
      const savedRequests = JSON.parse(localStorage.getItem('appferias_requests') || '[]');
      const newRequest: VacationRequest = {
        id: 'req-' + Date.now(),
        employeeId: 'current',
        employeeName: 'Você',
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: RequestStatus.PENDING,
        days: days,
        reason: formData.reason,
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('appferias_requests', JSON.stringify([...savedRequests, newRequest]));
      
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
      setFormData({ startDate: '', endDate: '', reason: '', abonoPecuniario: false });
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Solicitar Férias</h1>
        <p className="text-slate-500 mt-2">Preencha os detalhes e envie para aprovação do RH.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar size={24} />
            <h2 className="text-xl font-semibold">Novo Pedido</h2>
          </div>
          <div className="text-right">
            <p className="text-xs text-indigo-100 uppercase font-bold tracking-widest">Seu Saldo</p>
            <p className="text-2xl font-bold">12 dias</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Início</label>
              <input 
                required
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Fim</label>
              <input 
                required
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Justificativa</label>
            <textarea 
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
            />
          </div>

          <div className={`p-4 rounded-xl flex items-center justify-between ${days > 12 ? 'bg-rose-50 text-rose-700' : 'bg-indigo-50 text-indigo-700'}`}>
            <span className="font-semibold">Dias Solicitados:</span>
            <span className="text-lg font-bold">{days} dias</span>
          </div>

          {days > 12 && (
            <p className="text-rose-600 text-sm font-bold flex items-center gap-2">
              <AlertCircle size={16} /> Saldo insuficiente.
            </p>
          )}

          <button 
            type="submit"
            disabled={isSubmitting || days <= 0 || days > 12}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              isSuccess ? 'bg-emerald-500 text-white' : 
              (isSubmitting || days <= 0 || days > 12) ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
            }`}
          >
            {isSuccess ? <><Check size={20} /> Pedido Enviado!</> : isSubmitting ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={20} /> Enviar para o RH</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VacationForm;
