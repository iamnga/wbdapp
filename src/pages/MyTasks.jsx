import React, { useState } from 'react';
import { Filter, MoreVertical } from 'lucide-react';

const MyTasks = () => {
  const [selectedPhase, setSelectedPhase] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Demo data
  const tasks = [
    {
      id: 1,
      name: 'Project Scope Document',
      phase: 'Initiation',
      status: 'Completed',
      progress: 100,
      pic: 'Nguyen Van A',
      startDate: '2024-01-15',
      endDate: '2024-01-20'
    },
    {
      id: 2,
      name: 'Requirements Gathering',
      phase: 'Planning',
      status: 'In Progress',
      progress: 65,
      pic: 'Tran Thi B',
      startDate: '2024-01-22',
      endDate: '2024-02-05'
    },
    {
      id: 3,
      name: 'API Development',
      phase: 'Execution',
      status: 'In Progress',
      progress: 45,
      pic: 'Le Van C',
      startDate: '2024-02-01',
      endDate: '2024-02-28'
    },
    {
      id: 4,
      name: 'Contract & Legal Review',
      phase: 'Initiation',
      status: 'Pending',
      progress: 0,
      pic: 'Pham Thi D',
      startDate: '2024-02-10',
      endDate: '2024-02-15'
    },
    {
      id: 5,
      name: 'UAT Testing',
      phase: 'Execution',
      status: 'Overdue',
      progress: 30,
      pic: 'Nguyen Van A',
      startDate: '2024-01-25',
      endDate: '2024-02-03'
    },
    {
      id: 6,
      name: 'Technical Specification',
      phase: 'Planning',
      status: 'Completed',
      progress: 100,
      pic: 'Hoang Van E',
      startDate: '2024-01-10',
      endDate: '2024-01-18'
    },
  ];

  const summaryCards = [
    { label: 'Total Tasks', value: '24', color: 'bg-vib-blue', icon: '📋' },
    { label: 'Completed', value: '12', color: 'bg-status-completed', icon: '✓' },
    { label: 'In Progress', value: '8', color: 'bg-vib-orange', icon: '⟳' },
    { label: 'Overdue', value: '4', color: 'bg-status-overdue', icon: '⚠' },
  ];

  const phases = ['all', 'Initiation', 'Planning', 'Execution', 'Monitor & Control', 'Closing'];
  const statuses = ['all', 'Completed', 'In Progress', 'Pending', 'Overdue'];

  const getStatusColor = (status) => {
    const colors = {
      'Completed': 'bg-status-completed text-white',
      'In Progress': 'bg-vib-orange text-white',
      'Overdue': 'bg-status-overdue text-white',
      'Pending': 'bg-status-pending text-white',
    };
    return colors[status] || 'bg-gray-400 text-white';
  };

  const getProgressColor = (status) => {
    if (status === 'Completed') return 'bg-status-completed';
    if (status === 'Overdue') return 'bg-status-overdue';
    return 'bg-vib-orange';
  };

  return (
    <div className="h-full flex flex-col p-6 overflow-hidden">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">My Tasks</h2>
        <div className="flex gap-3">
          {/* Phase Filter */}
          <select
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vib-blue text-sm"
          >
            {phases.map((phase) => (
              <option key={phase} value={phase}>
                {phase === 'all' ? 'All Phases' : phase}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vib-blue text-sm"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Status' : status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{card.label}</p>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              </div>
              <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center text-2xl`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tasks Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="overflow-auto custom-scrollbar flex-1">
          <table className="w-full">
            <thead className="bg-vib-blue-ultralight sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Task Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Phase
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Progress
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  PIC
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Start Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  End Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-vib-blue-ultralight transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">
                    {task.name}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {task.phase}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full ${getProgressColor(task.status)} transition-all`}
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-gray-600 w-10 text-right">
                        {task.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {task.pic}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {task.startDate}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {task.endDate}
                  </td>
                  <td className="px-4 py-3">
                    <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-3 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium">1</span> to <span className="font-medium">6</span> of{' '}
            <span className="font-medium">24</span> results
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-1 bg-vib-blue text-white rounded text-sm">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              3
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyTasks;
