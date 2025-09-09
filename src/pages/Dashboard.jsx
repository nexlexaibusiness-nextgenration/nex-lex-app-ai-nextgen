import React, { useState } from 'react';
import { LayoutDashboard, Users, FileText, Bot, BarChart2 } from 'lucide-react';

import AIChatWindow from '../components/AIChatWindow';
import CRM from './CRM'; 
import Documents from './Documents';
import Analytics from './Analytics';
import DataInputForm from '../components/DataInputForm';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('overview');
  const [isChatExpanded, setIsChatExpanded] = useState(false);
  
  const [salesRecords, setSalesRecords] = useState([
    { month: 'January', revenue: 65000 },
    { month: 'February', revenue: 59000 },
    { month: 'March', revenue: 80000 },
    { month: 'April', revenue: 81000 },
    { month: 'May', revenue: 56000 },
    { month: 'June', revenue: 55000 },
    { month: 'July', revenue: 40000 },
  ]);

  const handleAddData = (newData) => {
    setSalesRecords(prevRecords => [...prevRecords, newData]);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'overview':
        return (
          <div className="p-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2 font-display">Welcome to Your Dashboard</h1>
              <p className="text-lg mb-4 text-gray-400">Your central hub for business management powered by AI.</p>
            </div>
            <DataInputForm onDataSubmit={handleAddData} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start text-left">
              <div className="bg-slate-800 p-4 rounded-lg shadow-xl themed-border border border-gray-700">
                <h2 className="text-xl font-semibold mb-1 text-cyan-400">AI Assistant</h2>
                <p className="text-gray-300 text-sm">Interact with your AI for quick answers and task automation.</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg shadow-xl themed-border border border-gray-700">
                <h2 className="text-xl font-semibold mb-1 text-cyan-400">CRM Hub</h2>
                <p className="text-gray-300 text-sm">Manage your business contacts and relationships securely.</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg shadow-xl themed-border border border-gray-700">
                <h2 className="text-xl font-semibold mb-1 text-cyan-400">Documents</h2>
                <p className="text-gray-300 text-sm">Organize and access your important files from anywhere.</p>
              </div>
            </div>
          </div>
        );
      case 'crm':
        return <CRM />;
      case 'documents':
        return <Documents />;
      case 'analytics':
        return <Analytics salesData={salesRecords} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex themed-bg-page themed-text-primary font-sans">
      <aside className={`w-64 bg-slate-900 shadow-lg p-6 flex-col items-center border-r border-gray-700 ${isChatExpanded ? 'hidden' : 'flex'}`}>
        <div className="flex-shrink-0 mb-8">
          <h1 className="text-2xl font-extrabold text-cyan-400 font-display">NEXIS LEXIS</h1>
        </div>
        <nav className="space-y-4 w-full">
          <button
            onClick={() => setActiveView('overview')}
            className={`w-full flex items-center py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 ${activeView === 'overview' ? 'bg-cyan-600 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
          >
            <LayoutDashboard size={20} className="mr-3" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveView('crm')}
            className={`w-full flex items-center py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 ${activeView === 'crm' ? 'bg-cyan-600 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
          >
            <Users size={20} className="mr-3" />
            CRM Hub
          </button>
          <button
            onClick={() => setActiveView('documents')}
            className={`w-full flex items-center py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 ${activeView === 'documents' ? 'bg-cyan-600 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
          >
            <FileText size={20} className="mr-3" />
            Documents
          </button>
          <button
            onClick={() => setActiveView('analytics')}
            className={`w-full flex items-center py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 ${activeView === 'analytics' ? 'bg-cyan-600 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
          >
            <BarChart2 size={20} className="mr-3" />
            Analytics
          </button>
        </nav>
      </aside>

      <main className="flex-1 flex overflow-hidden">
        <div className={`flex-1 p-6 overflow-y-auto ${isChatExpanded ? 'hidden' : ''}`}>
          {renderContent()}
        </div>

        <div className={`p-4 themed-bg-page flex-shrink-0 ${isChatExpanded ? 'w-full' : 'w-96'}`}>
          <AIChatWindow isChatExpanded={isChatExpanded} onToggleExpand={() => setIsChatExpanded(!isChatExpanded)} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;