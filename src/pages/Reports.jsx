import React from 'react';
import { BarChart3, PieChart, TrendingUp, Download, ExternalLink } from 'lucide-react';

const Reports = () => {
  const reportCategories = [
    {
      id: 1,
      title: 'Project Status Report',
      description: 'Overview of all project statuses and progress',
      icon: BarChart3,
      color: 'bg-vib-blue',
      lastGenerated: '2024-02-05'
    },
    {
      id: 2,
      title: 'Customer Analytics',
      description: 'Customer lifecycle and engagement metrics',
      icon: PieChart,
      color: 'bg-vib-orange',
      lastGenerated: '2024-02-04'
    },
    {
      id: 3,
      title: 'Performance Metrics',
      description: 'Team and project performance indicators',
      icon: TrendingUp,
      color: 'bg-status-completed',
      lastGenerated: '2024-02-03'
    },
  ];

  return (
    <div className="h-full flex flex-col p-6 overflow-hidden">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Reports</h2>
          <p className="text-sm text-gray-500 mt-1">Generate and access project reports</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-vib-blue text-white rounded-lg hover:bg-vib-blue-dark transition-colors text-sm font-medium">
          <ExternalLink className="w-4 h-4" />
          Open Power BI Dashboard
        </button>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-3 gap-5 mb-5">
        {reportCategories.map((report) => {
          const Icon = report.icon;
          return (
            <div
              key={report.id}
              className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className={`${report.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{report.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{report.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-500">Last: {report.lastGenerated}</span>
                <button className="p-2 hover:bg-vib-blue-ultralight rounded-lg transition-colors">
                  <Download className="w-4 h-4 text-vib-blue" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Power BI Embed Placeholder */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-vib-blue to-vib-orange rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Power BI Dashboard</h3>
          <p className="text-sm text-gray-600 mb-4 max-w-md">
            Interactive Power BI dashboard will be embedded here for detailed analytics and reporting
          </p>
          <button className="px-6 py-3 bg-vib-blue text-white rounded-lg hover:bg-vib-blue-dark transition-colors font-medium">
            Load Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
