
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  History, 
  MessageSquareMore, 
  Menu,
  X,
  Palmtree,
  User as UserIcon,
  LogOut,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = user.role === 'HR_ADMIN' ? [
    { name: 'Aprovações', icon: <ShieldCheck size={20} />, path: '/' },
    { name: 'Agenda RH', icon: <Calendar size={20} />, path: '/calendar' },
    { name: 'Histórico Geral', icon: <History size={20} />, path: '/history' },
    { name: 'Consultoria RH', icon: <MessageSquareMore size={20} />, path: '/assistant' },
  ] : [
    { name: 'Meu Painel', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Pedir Férias', icon: <CalendarDays size={20} />, path: '/request' },
    { name: 'Meus Pedidos', icon: <History size={20} />, path: '/history' },
    { name: 'Assistente RH', icon: <MessageSquareMore size={20} />, path: '/assistant' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <aside className="w-64 bg-indigo-900 text-white flex flex-col hidden md:flex border-r border-indigo-800/50 shadow-2xl">
        <div className="p-8 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-500/20">
            <Palmtree size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">AppFerias</span>
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                location.pathname === item.path
                  ? 'bg-white/10 text-white shadow-inner backdrop-blur-md'
                  : 'text-indigo-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-semibold">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-800/50">
          <div className="flex items-center gap-3 px-4 py-4 bg-indigo-950/50 rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center font-bold text-white shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate capitalize">{user.name}</p>
              <p className="text-[10px] text-indigo-400 uppercase tracking-widest font-bold">
                {user.role === 'HR_ADMIN' ? 'Gestor RH' : 'Colaborador'}
              </p>
            </div>
            <button 
              onClick={onLogout}
              className="p-2 text-indigo-300 hover:text-rose-400 transition-colors"
              title="Sair"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="md:hidden bg-indigo-900 p-5 flex items-center justify-between text-white shadow-xl z-20">
           <div className="flex items-center gap-2">
             <Palmtree size={24} className="text-indigo-400" />
             <span className="font-bold">AppFerias</span>
           </div>
           <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 bg-white/10 rounded-xl">
             <Menu size={24}/>
           </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <aside className="w-72 h-full bg-indigo-900 text-white flex flex-col animate-in slide-in-from-left duration-300" onClick={e => e.stopPropagation()}>
            <div className="p-8 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palmtree size={28} />
                <span className="text-xl font-bold">AppFerias</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white/10 rounded-lg">
                <X size={24}/>
              </button>
            </div>
            <nav className="flex-1 px-4 space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-2xl ${
                    location.pathname === item.path ? 'bg-white/10 text-white' : 'text-indigo-200'
                  }`}
                >
                  {item.icon}
                  <span className="font-bold">{item.name}</span>
                </Link>
              ))}
            </nav>
            <div className="p-8 border-t border-indigo-800">
              <button onClick={onLogout} className="flex items-center gap-3 text-indigo-200 hover:text-rose-400 font-bold w-full transition-colors">
                <LogOut size={20} />
                <span>Encerrar Sessão</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Layout;
