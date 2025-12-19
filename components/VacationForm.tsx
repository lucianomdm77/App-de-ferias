
import React, { useState } from 'react';
import { Calendar, Info, Send, Check } from 'lucide-react';
import { MOCK_EMPLOYEES, CURRENT_USER_ID } from '../constants';

const VacationForm: React.FC = () => {
  const currentUser = MOCK_EMPLOYEES.find(e => e.id === CURRENT_USER_ID);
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
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
      setFormData({ startDate: '', endDate: '', reason: '', abonoPecuniario: false });
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Solicitar Férias</h1>
        <p className="text-slate-500 mt-2">Preencha o formulário abaixo para enviar seu pedido à equipe de RH.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar size={24} />
            <h2 className="text-xl font-semibold">Novo Requerimento</h2>
          </div>
          <div className="text-right">
            <p className="text-xs text-indigo-100 uppercase tracking-wider font-bold">Saldo Disponível</p>
            <p className="text-2xl font-bold">{currentUser?.vacationBalance} dias</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Data de Início</label>
              <input 
                required
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Data de Término</label>
              <input 
                required
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Motivo (Opcional)</label>
            <textarea 
              rows={3}
              placeholder="Descreva brevemente o motivo da solicitação..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
            />
          </div>

          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
            <input 
              type="checkbox" 
              id="abono"
              className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
              checked={formData.abonoPecuniario}
              onChange={(e) => setFormData({...formData, abonoPecuniario: e.target.checked})}
            />
            <label htmlFor="abono" className="text-sm font-medium text-slate-700 flex items-center gap-2">
              Desejo converter 1/3 das férias em abono pecuniário (venda de 10 dias)
              <Info size={14} className="text-slate-400" />
            </label>
          </div>

          <div className={`p-4 rounded-xl flex items-center justify-between ${days > (currentUser?.vacationBalance || 0) ? 'bg-rose-50 text-rose-700' : 'bg-indigo-50 text-indigo-700'}`}>
            <div className="flex items-center gap-2">
              <Info size={20} />
              <span className="font-semibold">Resumo da solicitação</span>
            </div>
            <span className="text-lg font-bold">{days} dias solicitados</span>
          </div>

          {days > (currentUser?.vacationBalance || 0) && (
            <p className="text-rose-600 text-sm font-medium flex items-center gap-2">
              <AlertCircle size={14} />
              Atenção: A quantidade de dias solicitada é superior ao seu saldo disponível.
            </p>
          )}

          <button 
            type="submit"
            disabled={isSubmitting || days <= 0 || days > (currentUser?.vacationBalance || 0)}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              isSuccess ? 'bg-emerald-500 text-white' : 
              (isSubmitting || days <= 0 || days > (currentUser?.vacationBalance || 0)) ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
            }`}
          >
            {isSuccess ? (
              <>
                <Check size={20} />
                Enviado com Sucesso!
              </>
            ) : isSubmitting ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Send size={20} />
                Enviar Solicitação
              </>
            )}
          </button>
        </form>
      </div>

      <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4">
        <div className="p-2 bg-amber-100 rounded-lg h-fit">
          <Info className="text-amber-600" size={20} />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold text-amber-800">Dica do RH</p>
          <p className="text-sm text-amber-700 leading-relaxed">
            Lembre-se que as férias devem ser solicitadas com pelo menos 30 dias de antecedência. 
            A aprovação final depende da escala da equipe e do gestor direto.
          </p>
        </div>
      </div>
    </div>
  );
};

const AlertCircle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
);

export default VacationForm;
