import React, { useState } from 'react';
import {
  HelpCircle,
  Briefcase,
  FileText,
  BookOpen,
  Folder,
  Search,
  Download,
  ExternalLink
} from 'lucide-react';

const KnowledgeBase = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'faq', name: 'FAQ', icon: HelpCircle, color: 'bg-vib-blue', count: 24 },
    { id: 'salekit', name: 'Salekit', icon: Briefcase, color: 'bg-vib-orange', count: 15 },
    { id: 'templates', name: 'Templates', icon: FileText, color: 'bg-status-completed', count: 32 },
    { id: 'guidelines', name: 'Guidelines', icon: BookOpen, color: 'bg-status-pending', count: 18 },
    { id: 'others', name: 'Other Docs', icon: Folder, color: 'bg-gray-400', count: 45 },
  ];

  const documents = [
    {
      id: 1,
      title: 'Project Initiation Template',
      category: 'templates',
      description: 'Standard template for project initiation phase',
      lastUpdated: '2024-02-01',
      downloads: 142
    },
    {
      id: 2,
      title: 'API Integration Guide',
      category: 'guidelines',
      description: 'Step-by-step guide for API integration',
      lastUpdated: '2024-01-28',
      downloads: 98
    },
    {
      id: 3,
      title: 'Customer Onboarding FAQ',
      category: 'faq',
      description: 'Frequently asked questions about customer onboarding',
      lastUpdated: '2024-02-05',
      downloads: 256
    },
    {
      id: 4,
      title: 'VIB Banking Solutions Salekit',
      category: 'salekit',
      description: 'Comprehensive sales materials and presentations',
      lastUpdated: '2024-01-15',
      downloads: 187
    },
    {
      id: 5,
      title: 'BRD Template',
      category: 'templates',
      description: 'Business Requirements Document template',
      lastUpdated: '2024-01-20',
      downloads: 213
    },
    {
      id: 6,
      title: 'Project Management Handbook',
      category: 'guidelines',
      description: 'Complete handbook for project managers',
      lastUpdated: '2024-02-03',
      downloads: 167
    },
  ];

  const filteredDocuments = selectedCategory === 'all'
    ? documents
    : documents.filter(doc => doc.category === selectedCategory);

  const getCategoryInfo = (categoryId) => {
    return categories.find(cat => cat.id === categoryId);
  };

  return (
    <div className="h-full flex flex-col p-6 overflow-hidden">
      {/* Page Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Knowledge Base</h2>
        <p className="text-sm text-gray-500">Access documents, templates, and resources</p>
      </div>

      {/* Search Bar */}
      <div className="mb-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search documents, templates, guidelines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vib-blue"
          />
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`p-4 rounded-lg border-2 transition-all ${
            selectedCategory === 'all'
              ? 'border-vib-blue bg-vib-blue-ultralight'
              : 'border-gray-200 bg-white hover:border-vib-blue-light'
          }`}
        >
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-vib-blue to-vib-orange rounded-lg flex items-center justify-center mx-auto mb-2">
              <Folder className="w-6 h-6 text-white" />
            </div>
            <p className="font-semibold text-gray-800 text-sm">All</p>
            <p className="text-xs text-gray-500 mt-1">134 docs</p>
          </div>
        </button>

        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedCategory === category.id
                  ? 'border-vib-blue bg-vib-blue-ultralight'
                  : 'border-gray-200 bg-white hover:border-vib-blue-light'
              }`}
            >
              <div className="text-center">
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-semibold text-gray-800 text-sm">{category.name}</p>
                <p className="text-xs text-gray-500 mt-1">{category.count} docs</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Documents List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
        <div className="px-5 py-3 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800">
            {selectedCategory === 'all' ? 'All Documents' : categories.find(c => c.id === selectedCategory)?.name}
          </h3>
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <div className="p-4 space-y-3">
            {filteredDocuments.map((doc) => {
              const categoryInfo = getCategoryInfo(doc.category);
              const CategoryIcon = categoryInfo?.icon;

              return (
                <div
                  key={doc.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-vib-blue hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`${categoryInfo?.color} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      {CategoryIcon && <CategoryIcon className="w-6 h-6 text-white" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-1">{doc.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{doc.description}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>Updated: {doc.lastUpdated}</span>
                            <span>•</span>
                            <span>{doc.downloads} downloads</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-vib-blue-ultralight rounded-lg transition-colors">
                            <ExternalLink className="w-4 h-4 text-vib-blue" />
                          </button>
                          <button className="p-2 hover:bg-vib-orange-pale rounded-lg transition-colors">
                            <Download className="w-4 h-4 text-vib-orange" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
