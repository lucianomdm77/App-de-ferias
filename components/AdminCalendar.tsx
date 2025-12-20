
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Users, 
  Calendar as CalendarIcon,
  Info,
  AlertTriangle
} from 'lucide-react';
import { VacationRequest, RequestStatus } from '../types';

const AdminCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [requests, setRequests] = useState<VacationRequest[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('appferias_requests');
    if (saved) setRequests(JSON.parse(saved));
  }, []);

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const monthName = currentDate.toLocaleString('pt-BR', { month: 'long' });
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));

  const getDayRequests = (day: number) => {
    const date = new Date(year, month, day);
    return requests.filter(req => {
      const start = new Date(req.startDate);
      const end = new Date(req.endDate);
      return date >= start && date <= end && req.status === RequestStatus.APPROVED;
    });
  };

  const getPendingDayRequests = (day: number) => {
    const date = new Date(year, month, day);
    return requests.filter(req => {
      const start = new Date(req.startDate);
      const end = new Date(req.endDate);
      return date >= start && date <= end && req.status === RequestStatus.PENDING;
    });
  };

  const calendarDays = [];
  const totalDays = daysInMonth(year, month);
  const startOffset = firstDayOfMonth(year, month);

  // Fill empty days
  for (let i = 0; i < startOffset; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="h-24 md:h-32 bg-slate-50/50 border border-slate-100" />);
  }

  // Fill actual days
  for (let d = 1; d <= totalDays; d++) {
    const dayApproved = getDayRequests(d);
    const dayPending = getPendingDayRequests(d);
    const isToday = new Date().toDateString() === new Date(year, month, d).toDateString();
    
    calendarDays.push(
      <div 
        key={d} 
        onClick={() => setSelectedDay(d)}
        className={`h-24 md:h-32 border border-slate-100 p-2 cursor-pointer transition-all hover:bg-indigo-50/30 group relative ${isToday ? 'bg-indigo-50/50' : 'bg-white'}`}
      >
        <span className={`text-sm font-bold ${isToday ? 'text-indigo-600 bg-white w-6 h-6 flex items-center justify-center rounded-full shadow-sm' : 'text-slate-400'}`}>
          {d}
        </span>
        
        <div className="mt-1 space-y-1 overflow-hidden">
          {dayApproved.slice(0, 2).map((req, idx) => (
            <div key={idx} className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200 truncate font-medium">
              {req.employeeName}
            </div>
          ))}
          {dayPending.slice(0, 1).map((req, idx) => (
            <div key={idx} className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded border border-amber-200 truncate font-medium italic">
              (Pendente) {req.employeeName}
            </div>
          ))}
          {dayApproved.length + dayPending.length > 3 && (
            <div className="text-[9px] text-slate-400 font-bold ml-1">
              + {dayApproved.length + dayPending.length - 3} mais
            </div>
          )}
        </div>

        {dayApproved.length >= 3 && (
          <div className="absolute bottom-1 right-1 text-rose-500" title="Alerta de sobreposição alta">
            <AlertTriangle size={12} />
          </div>
        )}
      </div>
    );
  }

  const selectedDayInfo = selectedDay ? {
    approved: getDayRequests(selectedDay),
    pending: getPendingDayRequests(selectedDay)
  } : null;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Agenda de Férias</h1>
          <p className="text-slate-500 mt-1 uppercase text-xs font-bold tracking-widest">{monthName} {year}</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600">
            <ChevronLeft size={20} />
          </button>
          <div className="px-4 font-bold text-slate-700 min-w-[120px] text-center capitalize">
            {monthName}
          </div>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Calendário Principal */}
        <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-7 bg-indigo-600 text-white py-4 text-center text-xs font-black uppercase tracking-widest">
            <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
          </div>
          <div className="grid grid-cols-7">
            {calendarDays}
          </div>
        </div>

        {/* Painel Lateral de Detalhes */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CalendarIcon size={18} className="text-indigo-600" />
              Detalhes do Dia {selectedDay || ''}
            </h3>
            
            {!selectedDay ? (
              <div className="text-center py-8">
                <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
                  <Info size={20} />
                </div>
                <p className="text-sm text-slate-400">Selecione um dia no calendário para ver quem está de férias.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase text-emerald-600 tracking-wider">Aprovados</p>
                  {selectedDayInfo?.approved.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">Ninguém ausente.</p>
                  ) : (
                    selectedDayInfo?.approved.map((req, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                        <div className="w-8 h-8 rounded-lg bg-emerald-200 flex items-center justify-center text-emerald-700 font-bold text-xs">
                          {req.employeeName.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-emerald-900 truncate">{req.employeeName}</p>
                          <p className="text-[9px] text-emerald-600">Até {new Date(req.endDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-50">
                  <p className="text-[10px] font-black uppercase text-amber-600 tracking-wider">Pendentes</p>
                  {selectedDayInfo?.pending.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">Nenhuma pendência.</p>
                  ) : (
                    selectedDayInfo?.pending.map((req, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100 opacity-80">
                        <div className="w-8 h-8 rounded-lg bg-amber-200 flex items-center justify-center text-amber-700 font-bold text-xs">
                          {req.employeeName.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-amber-900 truncate">{req.employeeName}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="bg-indigo-900 p-6 rounded-3xl text-white">
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <Users size={18} /> Resumo Equipe
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-indigo-300">Hoje ausentes:</span>
                <span className="font-bold">{getDayRequests(new Date().getDate()).length}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-indigo-300">Próxima semana:</span>
                <span className="font-bold">2</span>
              </div>
            </div>
            <button className="w-full mt-6 bg-white/10 hover:bg-white/20 py-3 rounded-xl text-xs font-bold transition-all">
              Gerar Relatório Mensal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCalendar;
