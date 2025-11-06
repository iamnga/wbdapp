import React, { useState } from 'react';
import { Building2, User, Calendar, TrendingUp } from 'lucide-react';

const Customers = () => {
  const [filter, setFilter] = useState('all');

  const customers = [
    {
      id: 1,
      name: 'Viettel Group',
      status: 'Golive',
      phase: 'Closing',
      pic: 'Nguyen Van A',
      startDate: '2023-10-01',
      goliveDate: '2024-01-15',
      progress: 100
    },
    {
      id: 2,
      name: 'FPT Corporation',
      status: 'In Progress',
      phase: 'Execution',
      pic: 'Tran Thi B',
      startDate: '2024-01-10',
      expectedGolive: '2024-03-30',
      progress: 60
    },
    {
      id: 3,
      name: 'Vingroup',
      status: 'In Progress',
      phase: 'Planning',
      pic: 'Le Van C',
      startDate: '2024-02-01',
      expectedGolive: '2024-05-15',
      progress: 35
    },
    {
      id: 4,
      name: 'Masan Group',
      status: 'Upcoming',
      phase: 'Initiation',
      pic: 'Pham Thi D',
      startDate: '2024-03-01',
      expectedGolive: '2024-06-30',
      progress: 15
    },
    {
      id: 5,
      name: 'BIDV',
      status: 'Golive',
      phase: 'Closing',
      pic: 'Hoang Van E',
      startDate: '2023-08-15',
      goliveDate: '2023-12-20',
      progress: 100
    },
    {
      id: 6,
      name: 'Techcombank',
      status: 'In Progress',
      phase: 'Monitor & Control',
      pic: 'Nguyen Thi F',
      startDate: '2023-11-01',
      expectedGolive: '2024-02-28',
      progress: 85
    },
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Golive': 'bg-status-completed text-white',
      'In Progress': 'bg-vib-orange text-white',
      'Upcoming': 'bg-vib-blue text-white',
    };
    return colors[status] || 'bg-gray-400 text-white';
  };

  const filteredCustomers = filter === 'all'
    ? customers
    : customers.filter(c => c.status === filter);

  return (
    <div className="h-full flex flex-col p-6 overflow-hidden">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Customer Management</h2>
        <button className="px-4 py-2 bg-vib-blue text-white rounded-lg hover:bg-vib-blue-dark transition-colors text-sm font-medium">
          + Add Customer
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        {['all', 'Golive', 'In Progress', 'Upcoming'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === tab
                ? 'bg-vib-blue text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            {tab === 'all' ? 'All Customers' : tab}
          </button>
        ))}
      </div>

      {/* Customer Cards Grid */}
      <div className="grid grid-cols-3 gap-4 overflow-auto custom-scrollbar">
        {filteredCustomers.map((customer) => (
          <div
            key={customer.id}
            className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-vib-blue to-vib-blue-dark rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{customer.name}</h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(customer.status)}`}>
                    {customer.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Phase:</span>
                <span className="font-medium text-gray-800">{customer.phase}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">PIC:</span>
                <span className="font-medium text-gray-800">{customer.pic}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">
                  {customer.status === 'Golive' ? 'Golive:' : 'Expected:'}
                </span>
                <span className="font-medium text-gray-800">
                  {customer.goliveDate || customer.expectedGolive}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-600">Progress</span>
                <span className="font-semibold text-gray-800">{customer.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-vib-blue to-vib-orange transition-all"
                  style={{ width: `${customer.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-3 border-t border-gray-100">
              <button className="flex-1 px-3 py-2 text-sm font-medium text-vib-blue border border-vib-blue rounded-lg hover:bg-vib-blue-ultralight transition-colors">
                View Details
              </button>
              <button className="flex-1 px-3 py-2 text-sm font-medium text-white bg-vib-orange rounded-lg hover:bg-vib-orange-light transition-colors">
                Update
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Customers;
