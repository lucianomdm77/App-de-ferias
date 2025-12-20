
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import VacationForm from './components/VacationForm';
import HistoryTable from './components/HistoryTable';
import AIChat from './components/AIChat';
import Auth from './components/Auth';
import AdminDashboard from './components/AdminDashboard';
import AdminCalendar from './components/AdminCalendar';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('appferias_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('appferias_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('appferias_user');
  };

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-indigo-900 text-white">
      <div className="animate-pulse flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />
        <span className="font-bold">Carregando AppFerias...</span>
      </div>
    </div>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/" /> : <Auth onLogin={handleLogin} />} 
        />
        
        <Route
          path="/*"
          element={
            user ? (
              <Layout user={user} onLogout={handleLogout}>
                <Routes>
                  {user.role === 'HR_ADMIN' ? (
                    <>
                      <Route path="/" element={<AdminDashboard />} />
                      <Route path="/calendar" element={<AdminCalendar />} />
                      <Route path="/history" element={<HistoryTable />} />
                      <Route path="/assistant" element={<AIChat />} />
                      <Route path="*" element={<Navigate to="/" />} />
                    </>
                  ) : (
                    <>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/request" element={<VacationForm />} />
                      <Route path="/history" element={<HistoryTable />} />
                      <Route path="/assistant" element={<AIChat />} />
                      <Route path="*" element={<Navigate to="/" />} />
                    </>
                  )}
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
