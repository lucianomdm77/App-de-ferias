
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
  LogOut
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

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Solicitar Férias', icon: <CalendarDays size={20} />, path: '/request' },
    { name: 'Meus Pedidos', icon: <History size={20} />, path: '/history' },
    { name: 'Assistente RH', icon: <MessageSquareMore size={20} />, path: '/assistant' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-indigo-900 text-white flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg text-white">
            <Palmtree size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">AppFerias</span>
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path
                  ? 'bg-indigo-700 text-white shadow-lg'
                  : 'text-indigo-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-800">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
              <UserIcon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate capitalize">{user.name}</p>
              <p className="text-xs text-indigo-300 truncate">Colaborador</p>
            </div>
            <button 
              onClick={onLogout}
              className="text-indigo-300 hover:text-rose-400 transition-colors"
              title="Sair"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <aside className="w-64 h-full bg-indigo-900 text-white flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palmtree size={24} />
                <span className="font-bold">AppFerias</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24}/></button>
            </div>
            <nav className="flex-1 px-4 space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                    location.pathname === item.path ? 'bg-indigo-700 text-white' : 'text-indigo-200'
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>
            <div className="p-6 border-t border-indigo-800">
              <button onClick={onLogout} className="flex items-center gap-3 text-indigo-200 hover:text-white w-full">
                <LogOut size={20} />
                <span>Sair da conta</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-indigo-900 p-4 flex items-center justify-between text-white shadow-md">
           <div className="flex items-center gap-2">
             <Palmtree size={24} />
             <span className="font-bold">AppFerias</span>
           </div>
           <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 bg-white/10 rounded-lg">
             <Menu size={20}/>
           </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
