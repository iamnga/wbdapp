import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MyTasks from './pages/MyTasks';
import Customers from './pages/Customers';
import Lifecycle from './pages/Lifecycle';
import Reports from './pages/Reports';
import KnowledgeBase from './pages/KnowledgeBase';

function App() {
  const [activeView, setActiveView] = useState('tasks');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'tasks':
        return <MyTasks />;
      case 'customers':
        return <Customers />;
      case 'lifecycle':
        return <Lifecycle />;
      case 'reports':
        return <Reports />;
      case 'knowledge':
        return <KnowledgeBase />;
      default:
        return <MyTasks />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar activeView={activeView} setActiveView={setActiveView} />

        {/* Content */}
        <main className="flex-1 overflow-hidden">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;
