import React from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  GitBranch,
  BarChart3,
  BookOpen
} from 'lucide-react';

const Sidebar = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'lifecycle', label: 'Lifecycle', icon: GitBranch },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
  ];

  return (
    <aside className="w-60 bg-gradient-to-b from-vib-blue to-vib-blue-dark h-[calc(100vh-70px)] shadow-lg">
      <nav className="py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`
                w-full flex items-center gap-3 px-6 py-3 text-left transition-all
                ${isActive
                  ? 'bg-white bg-opacity-20 border-l-4 border-vib-orange text-white font-medium'
                  : 'text-white text-opacity-80 hover:bg-white hover:bg-opacity-10 border-l-4 border-transparent'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
