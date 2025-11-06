import React from 'react';
import { TrendingUp, Users, CheckCircle, Clock, ExternalLink, Calendar } from 'lucide-react';

const Dashboard = () => {
  const kpiCards = [
    {
      label: 'Total Projects',
      value: '24',
      change: '+12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-vib-blue'
    },
    {
      label: 'Active Customers',
      value: '18',
      change: '+8%',
      trend: 'up',
      icon: Users,
      color: 'bg-vib-orange'
    },
    {
      label: 'Tasks Completed',
      value: '156',
      change: '+24%',
      trend: 'up',
      icon: CheckCircle,
      color: 'bg-status-completed'
    },
    {
      label: 'Upcoming Milestones',
      value: '8',
      change: '3 this week',
      trend: 'neutral',
      icon: Clock,
      color: 'bg-status-pending'
    },
  ];

  const recentProjects = [
    { name: 'Viettel Integration', status: 'On Track', progress: 85, deadline: '2024-02-28' },
    { name: 'FPT API Development', status: 'At Risk', progress: 55, deadline: '2024-03-15' },
    { name: 'Vingroup Planning', status: 'On Track', progress: 35, deadline: '2024-04-30' },
  ];

  const upcomingMilestones = [
    { title: 'UAT Sign-off - Viettel', date: '2024-02-15', priority: 'high' },
    { title: 'Technical Review - FPT', date: '2024-02-18', priority: 'medium' },
    { title: 'Project Kickoff - Masan', date: '2024-02-20', priority: 'medium' },
    { title: 'Golive - Techcombank', date: '2024-02-25', priority: 'high' },
  ];

  const getPriorityColor = (priority) => {
    return priority === 'high' ? 'text-status-overdue' : 'text-vib-orange';
  };

  const getStatusColor = (status) => {
    return status === 'On Track' ? 'text-status-completed' : 'text-status-overdue';
  };

  return (
    <div className="h-full flex flex-col p-6 overflow-hidden">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here's your project overview</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-vib-blue text-white rounded-lg hover:bg-vib-blue-dark transition-colors text-sm font-medium">
          <ExternalLink className="w-4 h-4" />
          View Full Dashboard
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        {kpiCards.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="bg-white rounded-lg p-5 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className={`${kpi.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                {kpi.trend === 'up' && (
                  <span className="text-status-completed text-xs font-semibold">
                    {kpi.change}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 mb-1">{kpi.label}</p>
              <p className="text-3xl font-bold text-gray-800">{kpi.value}</p>
              {kpi.trend === 'neutral' && (
                <p className="text-xs text-gray-500 mt-1">{kpi.change}</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Section - 2 columns */}
      <div className="grid grid-cols-3 gap-4 flex-1 overflow-hidden">
        {/* Recent Projects - Takes 2 columns */}
        <div className="col-span-2 bg-white rounded-lg p-5 shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Projects</h3>
          <div className="space-y-4 flex-1 overflow-auto custom-scrollbar">
            {recentProjects.map((project, idx) => (
              <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:border-vib-blue transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{project.name}</h4>
                    <p className={`text-sm font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Deadline</p>
                    <p className="text-sm font-medium text-gray-800">{project.deadline}</p>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-semibold text-gray-800">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-full bg-gradient-to-r from-vib-blue to-vib-orange rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Milestones - Takes 1 column */}
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Milestones</h3>
          <div className="space-y-3 flex-1 overflow-auto custom-scrollbar">
            {upcomingMilestones.map((milestone, idx) => (
              <div
                key={idx}
                className="p-3 border-l-4 border-vib-orange bg-vib-orange-pale rounded-r-lg"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 text-sm mb-1">
                      {milestone.title}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span>{milestone.date}</span>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold uppercase ${getPriorityColor(milestone.priority)}`}>
                    {milestone.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 h-48 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-vib-blue-ultralight rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-8 h-8 text-vib-blue" />
            </div>
            <p className="text-sm font-medium text-gray-600">Project Status Distribution</p>
            <p className="text-xs text-gray-400 mt-1">Chart visualization here</p>
          </div>
        </div>
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 h-48 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-vib-orange-pale rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-vib-orange" />
            </div>
            <p className="text-sm font-medium text-gray-600">Customer Lifecycle Overview</p>
            <p className="text-xs text-gray-400 mt-1">Chart visualization here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
