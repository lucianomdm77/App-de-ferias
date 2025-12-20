
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Users, 
  Calendar as CalendarIcon,
  Info,
  AlertTriangle,
  Circle
} from 'lucide-react';
import { VacationRequest, RequestStatus, LeaveType } from '../types';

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

  const getTypeColor = (type: LeaveType) => {
    switch (type) {
      case LeaveType.VACATION: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case LeaveType.MEDICAL: return 'bg-blue-100 text-blue-700 border-blue-200';
      case LeaveType.UNPAID: return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
    }
  };

  const calendarDays = [];
  const totalDays = daysInMonth(year, month);
  const startOffset = firstDayOfMonth(year, month);

  for (let i = 0; i < startOffset; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="h-24 md:h-32 bg-slate-50/30 border border-slate-50" />);
  }

  for (let d = 1; d <= totalDays; d++) {
    const dayApproved = getDayRequests(d);
    const isToday = new Date().toDateString() === new Date(year, month, d).toDateString();
    
    calendarDays.push(
      <div 
        key={d} 
        onClick={() => setSelectedDay(d)}
        className={`h-24 md:h-32 border border-slate-100 p-2 cursor-pointer transition-all hover:ring-2 hover:ring-indigo-100 group relative ${isToday ? 'bg-indigo-50/30' : 'bg-white'}`}
      >
        <span className={`text-xs font-black ${isToday ? 'text-indigo-600 bg-white shadow px-2 py-1 rounded-full' : 'text-slate-400'}`}>
          {d}
        </span>
        
        <div className="mt-2 space-y-1 overflow-hidden">
          {dayApproved.slice(0, 3).map((req, idx) => (
            <div key={idx} className={`text-[9px] px-1.5 py-0.5 rounded border truncate font-bold ${getTypeColor(req.type)}`}>
              {req.employeeName.split(' ')[0]}
            </div>
          ))}
          {dayApproved.length > 3 && (
            <div className="text-[8px] text-slate-400 font-black ml-1 uppercase">
              + {dayApproved.length - 3} outros
            </div>
          )}
        </div>

        {dayApproved.length >= 3 && (
          <div className="absolute top-2 right-2 text-rose-500 animate-pulse">
            <AlertTriangle size={12} />
          </div>
        )}
      </div>
    );
  }

  const activeToday = getDayRequests(new Date().getDate());

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Agenda de Ausências</h1>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-black tracking-widest flex items-center gap-2">
            <Circle size={8} fill="currentColor" className="text-indigo-500" />
            {monthName} {year}
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600"><ChevronLeft size={20} /></button>
          <div className="px-6 font-black text-slate-700 min-w-[140px] text-center capitalize text-sm">{monthName}</div>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600"><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-7 bg-indigo-600 text-white py-4 text-center text-[10px] font-black uppercase tracking-[0.2em]">
            <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
          </div>
          <div className="grid grid-cols-7">{calendarDays}</div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-black text-slate-800 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
              <CalendarIcon size={18} className="text-indigo-600" />
              Dia {selectedDay || 'Selecionado'}
            </h3>
            
            {!selectedDay ? (
              <div className="text-center py-10 opacity-40">
                <Info size={32} className="mx-auto mb-3" />
                <p className="text-xs font-bold px-4">Clique em um dia para ver quem estará ausente.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {getDayRequests(selectedDay).length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-4">Nenhuma ausência aprovada.</p>
                ) : (
                  getDayRequests(selectedDay).map((req, i) => (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-2xl border ${getTypeColor(req.type)}`}>
                      <div className="w-8 h-8 rounded-xl bg-white/50 flex items-center justify-center font-black text-xs">
                        {req.employeeName.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-black truncate">{req.employeeName}</p>
                        <p className="text-[9px] uppercase font-bold opacity-70">{req.type}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-2xl">
            <h4 className="font-black text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <Users size={16} className="text-indigo-400" /> Ausentes Hoje
            </h4>
            <div className="space-y-2">
               {activeToday.length === 0 ? (
                 <p className="text-xs text-slate-500 italic">Ninguém fora hoje.</p>
               ) : (
                 activeToday.map((r, i) => (
                   <div key={i} className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                      <span className="text-xs font-bold">{r.employeeName}</span>
                      <span className="text-[9px] px-1.5 py-0.5 bg-white/10 rounded uppercase">{r.type}</span>
                   </div>
                 ))
               )}
            </div>
            <div className="mt-6 pt-6 border-t border-white/5">
               <div className="flex justify-between text-xs mb-2">
                 <span className="text-slate-400">Total Ausências Mês</span>
                 <span className="font-black text-indigo-400">{requests.filter(r => r.status === RequestStatus.APPROVED).length}</span>
               </div>
               <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all mt-2">
                 Relatório Operacional
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCalendar;
