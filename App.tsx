
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import VacationForm from './components/VacationForm';
import HistoryTable from './components/HistoryTable';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/request" element={<VacationForm />} />
          <Route path="/history" element={<HistoryTable />} />
          <Route path="/assistant" element={<AIChat />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
