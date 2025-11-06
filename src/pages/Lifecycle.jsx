import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';

const Lifecycle = () => {
  const [selectedCustomer, setSelectedCustomer] = useState('Viettel Group');
  const [currentPhase, setCurrentPhase] = useState('Execution');

  const phases = [
    {
      id: 'lead',
      name: 'Lead',
      deliverables: ['Initial Contact', 'Interest Assessment']
    },
    {
      id: 'contact',
      name: 'Contact',
      deliverables: ['First Meeting', 'Needs Analysis']
    },
    {
      id: 'initiation',
      name: 'Initiation',
      deliverables: ['Project Scope', 'Contract & Legal', 'NDA', 'Virtual Account']
    },
    {
      id: 'planning',
      name: 'Planning',
      deliverables: ['Requirements', 'Technical Spec', 'PM Plan', 'BRD']
    },
    {
      id: 'execution',
      name: 'Execution',
      deliverables: ['Connection Setup', 'Testing', 'Integration', 'API Dev', 'UAT']
    },
    {
      id: 'monitor',
      name: 'Monitor & Control',
      deliverables: ['SIT/UAT Results', 'Project Updates', 'Risk Management']
    },
    {
      id: 'closing',
      name: 'Closing',
      deliverables: ['Acceptance Doc', 'Golive Checklist', 'User Guideline']
    },
    {
      id: 'golive',
      name: 'Golive',
      deliverables: ['Production Deployment', 'Support Handover']
    }
  ];

  const customers = ['Viettel Group', 'FPT Corporation', 'Vingroup', 'Masan Group', 'BIDV', 'Techcombank'];

  const isPhaseCompleted = (phaseId) => {
    const phaseIndex = phases.findIndex(p => p.id === phaseId);
    const currentIndex = phases.findIndex(p => p.name === currentPhase);
    return phaseIndex < currentIndex;
  };

  const isCurrentPhase = (phaseName) => {
    return phaseName === currentPhase;
  };

  return (
    <div className="h-full flex flex-col p-6 overflow-hidden">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Customer Lifecycle</h2>
        <select
          value={selectedCustomer}
          onChange={(e) => setSelectedCustomer(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vib-blue text-sm"
        >
          {customers.map((customer) => (
            <option key={customer} value={customer}>
              {customer}
            </option>
          ))}
        </select>
      </div>

      {/* Customer Info Card */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 mb-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{selectedCustomer}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>Current Phase: <span className="font-semibold text-vib-blue">{currentPhase}</span></span>
              <span>•</span>
              <span>PIC: <span className="font-medium">Nguyen Van A</span></span>
              <span>•</span>
              <span>Start Date: <span className="font-medium">2024-01-10</span></span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 mb-1">Overall Progress</p>
            <p className="text-3xl font-bold text-vib-blue">60%</p>
          </div>
        </div>
      </div>

      {/* Pipeline Visualization */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex-1 overflow-auto custom-scrollbar">
        <div className="flex items-start gap-1 min-w-max pb-4">
          {phases.map((phase, index) => {
            const isCompleted = isPhaseCompleted(phase.id);
            const isCurrent = isCurrentPhase(phase.name);

            return (
              <React.Fragment key={phase.id}>
                {/* Phase Step */}
                <div className="flex flex-col items-center" style={{ minWidth: '200px' }}>
                  {/* Circle with number/check */}
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center font-semibold mb-3 transition-all
                    ${isCompleted
                      ? 'bg-status-completed text-white'
                      : isCurrent
                        ? 'bg-vib-orange text-white ring-4 ring-vib-orange ring-opacity-30'
                        : 'bg-gray-200 text-gray-500'
                    }
                  `}>
                    {isCompleted ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>

                  {/* Phase Name */}
                  <h4 className={`
                    font-semibold text-sm mb-3 text-center
                    ${isCurrent ? 'text-vib-orange' : isCompleted ? 'text-status-completed' : 'text-gray-600'}
                  `}>
                    {phase.name}
                  </h4>

                  {/* Deliverables Box */}
                  <div className={`
                    w-full rounded-lg p-3 border-2 transition-all
                    ${isCurrent
                      ? 'border-vib-orange bg-vib-orange-pale'
                      : isCompleted
                        ? 'border-status-completed bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }
                  `}>
                    <p className="text-xs font-semibold text-gray-700 mb-2">Deliverables:</p>
                    <ul className="space-y-1">
                      {phase.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-start gap-1">
                          <span className={`
                            inline-block w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0
                            ${isCompleted ? 'bg-status-completed' : isCurrent ? 'bg-vib-orange' : 'bg-gray-400'}
                          `}></span>
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Arrow connector */}
                {index < phases.length - 1 && (
                  <div className="flex items-start pt-6">
                    <ChevronRight className={`
                      w-6 h-6 mt-0.5
                      ${isCompleted ? 'text-status-completed' : 'text-gray-300'}
                    `} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-status-completed"></div>
          <span className="text-gray-600">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-vib-orange"></div>
          <span className="text-gray-600">In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-gray-200"></div>
          <span className="text-gray-600">Upcoming</span>
        </div>
      </div>
    </div>
  );
};

export default Lifecycle;
