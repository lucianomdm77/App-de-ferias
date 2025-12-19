
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  History, 
  MessageSquareMore, 
  Settings,
  LogOut,
  Palmtree,
  User
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Solicitar Férias', icon: <CalendarDays size={20} />, path: '/request' },
    { name: 'Meus Pedidos', icon: <History size={20} />, path: '/history' },
    { name: 'Assistente RH', icon: <MessageSquareMore size={20} />, path: '/assistant' },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 text-white flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Palmtree className="text-white" size={24} />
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
              <User size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Ana Silva</p>
              <p className="text-xs text-indigo-300 truncate">Engenharia</p>
            </div>
            <button className="text-indigo-300 hover:text-white">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col">
        {/* Header Mobile Only */}
        <header className="md:hidden bg-indigo-900 p-4 flex items-center justify-between text-white">
           <div className="flex items-center gap-2">
             <Palmtree size={24} />
             <span className="font-bold">AppFerias</span>
           </div>
           <button className="p-2"><Settings size={20}/></button>
        </header>

        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
