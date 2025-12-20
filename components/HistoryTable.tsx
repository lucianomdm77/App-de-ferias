
import React, { useState, useEffect } from 'react';
import { RequestStatus, VacationRequest, LeaveType } from '../types';
import { Search, Filter, Download, MoreHorizontal, Calendar, ArrowUpRight } from 'lucide-react';

const HistoryTable: React.FC = () => {
  const [requests, setRequests] = useState<VacationRequest[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  useEffect(() => {
    const saved = localStorage.getItem('appferias_requests');
    if (saved) setRequests(JSON.parse(saved));
  }, []);

  const filtered = requests.filter(req => {
    const matchesSearch = req.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          req.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || req.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const exportCSV = () => {
    const headers = ['Funcionario', 'Inicio', 'Fim', 'Dias', 'Tipo', 'Status'];
    const rows = filtered.map(r => [
      r.employeeName,
      new Date(r.startDate).toLocaleDateString(),
      new Date(r.endDate).toLocaleDateString(),
      r.days,
      r.type,
      r.status
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `relatorio_ferias_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case RequestStatus.APPROVED:
        return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase">Aprovado</span>;
      case RequestStatus.PENDING:
        return <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-black uppercase">Pendente</span>;
      case RequestStatus.REJECTED:
        return <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-[10px] font-black uppercase">Rejeitado</span>;
      default:
        return <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-[10px] font-black uppercase">Cancelado</span>;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Histórico & Relatórios</h1>
          <p className="text-slate-500 mt-2">Visão completa de todas as movimentações de ausência.</p>
        </div>
        <button 
          onClick={exportCSV}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          <Download size={18} />
          Exportar CSV
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50/30">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar colaborador ou tipo..."
              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <select 
              className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="ALL">Todos os Status</option>
              <option value={RequestStatus.PENDING}>Pendentes</option>
              <option value={RequestStatus.APPROVED}>Aprovados</option>
              <option value={RequestStatus.REJECTED}>Rejeitados</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-xs font-black text-slate-400 uppercase tracking-widest">
                <th className="px-8 py-4">Colaborador</th>
                <th className="px-6 py-4">Período</th>
                <th className="px-6 py-4 text-center">Dias</th>
                <th className="px-6 py-4">Tipo</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                          {req.employeeName.charAt(0)}
                       </div>
                       <span className="font-bold text-slate-700">{req.employeeName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm font-medium text-slate-600 flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400" />
                      {new Date(req.startDate).toLocaleDateString()} — {new Date(req.endDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center text-sm font-black text-slate-800">
                    {req.days}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${req.type === LeaveType.VACATION ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                      {req.type}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    {getStatusBadge(req.status)}
                  </td>
                  <td className="px-6 py-5">
                    <button className="p-2 text-slate-300 hover:text-indigo-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-100">
                      <ArrowUpRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <p className="text-slate-400 font-medium">Nenhum registro encontrado para estes filtros.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryTable;
