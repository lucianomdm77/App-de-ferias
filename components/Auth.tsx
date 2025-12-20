
import React, { useState } from 'react';
import { Palmtree, Mail, Lock, User as UserIcon, ArrowRight, ShieldCheck, Users, Calendar, Briefcase } from 'lucide-react';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<'EMPLOYEE' | 'HR_ADMIN'>('EMPLOYEE');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    hireDate: new Date().toISOString().split('T')[0],
    position: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: isLogin ? (formData.email.split('@')[0]) : formData.name,
      email: formData.email,
      role: role,
      hireDate: formData.hireDate,
      position: formData.position || (role === 'HR_ADMIN' ? 'Gestor de RH' : 'Colaborador'),
      vacationBalance: 30, // Política padrão: 30 dias ao ano
      department: 'Geral'
    };

    onLogin(newUser);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-in border border-white/10">
        <div className="bg-indigo-600 p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Palmtree size={120} />
          </div>
          <div className="inline-flex p-3 bg-white/20 rounded-2xl mb-4 backdrop-blur-sm">
            <Palmtree size={32} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">AppFerias</h1>
          <p className="text-indigo-100 mt-1 opacity-80 text-sm">Gestão Inteligente de Recursos Humanos</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
            <button
              type="button"
              onClick={() => setRole('EMPLOYEE')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-black uppercase transition-all ${role === 'EMPLOYEE' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Users size={14} /> Colaborador
            </button>
            <button
              type="button"
              onClick={() => setRole('HR_ADMIN')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-black uppercase transition-all ${role === 'HR_ADMIN' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <ShieldCheck size={14} /> Gestor / RH
            </button>
          </div>

          {!isLogin && (
            <>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input required type="text" placeholder="Nome Completo" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input required type="date" title="Data de Admissão" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.hireDate} onChange={e => setFormData({...formData, hireDate: e.target.value})} />
                </div>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input required type="text" placeholder="Cargo" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})} />
                </div>
              </div>
            </>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input required type="email" placeholder="E-mail corporativo" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input required type="password" placeholder="Senha" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 mt-2">
            {isLogin ? 'Entrar' : 'Finalizar Cadastro'}
            <ArrowRight size={18} />
          </button>

          <p className="text-center text-sm text-slate-500 mt-4">
            {isLogin ? 'Novo por aqui?' : 'Já tem acesso?'}
            <button type="button" onClick={() => setIsLogin(!isLogin)} className="ml-1 text-indigo-600 font-bold hover:underline">
              {isLogin ? 'Criar Conta' : 'Fazer login'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Auth;
