'use client';

import { useState } from 'react';

export default function ContentOutput({ content, logs }) {
  const [activeTab, setActiveTab] = useState('content');
  const [expandedSection, setExpandedSection] = useState(null);

  if (!content) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl border-2 border-dashed border-gray-300">
        <div className="text-center">
          <div className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-600 mb-2">No Content Generated Yet</h3>
          <p className="text-gray-500">Select your options and click generate to see AI-powered content appear here</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'content', label: '📄 Content', icon: '📄' },
    { id: 'schema', label: '🔍 Schema', icon: '🔍' },
    { id: 'logs', label: '📊 Logs', icon: '📊' },
    { id: 'metadata', label: '⚙️ Meta', icon: '⚙️' }
  ];

  const getSourceIcon = (source) => {
    switch (source) {
      case 'gpt-4': return '🤖';
      case 'gpt-4-retry': return '🔄';
      case 'gpt-3.5': return '⚡';
      case 'template': return '📝';
      default: return '❓';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'fallback': return '⚠️';
      case 'attempt': return '🔄';
      default: return 'ℹ️';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
      {/* Header with Tabs */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              ✨ Generated Content
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="flex items-center space-x-1">
                <span>{getSourceIcon(content.metadata.source)}</span>
                <span className="font-medium">{content.metadata.source.toUpperCase()}</span>
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-white rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-2 rounded-md font-medium text-sm transition-all ${activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'content' && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-gray-600 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">📝 Content Summary</h3>
                  <p className="text-gray-700 leading-relaxed">{content.summaryText}</p>
                </div>
              </div>
            </div>

            {/* Sections */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">📚</span>
                Content Sections
              </h3>
              <div className="space-y-3">
                {content.sections.map((section, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedSection(expandedSection === index ? null : index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-blue-600 font-bold">#{index + 1}</span>
                        <h4 className="font-semibold text-gray-800">{section.title}</h4>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSection === index ? 'rotate-180' : ''
                          }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {expandedSection === index && (
                      <div className="px-6 pb-4 border-t border-gray-200">
                        <p className="text-gray-700 mt-3 leading-relaxed">{section.content}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Filters */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">🏷️</span>
                Content Filters
              </h3>
              <div className="flex flex-wrap gap-2">
                {content.filters.map((filter, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    {filter.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">🎯</span>
                Call to Action
              </h3>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">{content.cta.title}</h4>
                  <p className="text-gray-600 text-sm mt-1">Target URL: {content.cta.url}</p>
                </div>
                <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-sm">
                  {content.cta.buttonText}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'schema' && (
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <h3 className="text-lg font-semibold text-gray-800">🔍 JSON-LD Schema</h3>
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                {content.schemaLD['@type']}
              </span>
            </div>
            <div className="bg-gray-900 rounded-xl overflow-hidden">
              <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
                <span className="text-gray-300 text-sm font-mono">schema.json</span>
                <button className="text-gray-400 hover:text-white text-sm">📋 Copy</button>
              </div>
              <pre className="p-4 text-sm text-green-400 overflow-x-auto">
                {JSON.stringify(content.schemaLD, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="mr-2">📊</span>
              Generation Logs
            </h3>
            <div className="space-y-3">
              {logs.map((log, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl border-l-4 ${log.status === 'success' ? 'bg-green-50 border-green-500 text-green-800' :
                    log.status === 'error' ? 'bg-red-50 border-red-500 text-red-800' :
                      log.status === 'fallback' ? 'bg-yellow-50 border-yellow-500 text-yellow-800' :
                        'bg-blue-50 border-blue-500 text-blue-800'
                    }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{getStatusIcon(log.status)}</span>
                      <span className="font-semibold">[{log.step}]</span>
                      <span className="capitalize font-medium">{log.status}</span>
                    </div>
                    <span className="text-xs opacity-75 font-mono">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="mt-2 ml-6">{log.message}</p>
                  {log.data && (
                    <details className="mt-2 ml-6">
                      <summary className="text-xs cursor-pointer opacity-75 hover:opacity-100">
                        View data
                      </summary>
                      <pre className="mt-1 text-xs opacity-75 bg-black bg-opacity-10 p-2 rounded">
                        {JSON.stringify(log.data, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'metadata' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
              <span className="mr-2">⚙️</span>
              Generation Metadata
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">🎯</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Intent</h4>
                    <p className="text-gray-700 capitalize">{content.metadata.intent}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">{getSourceIcon(content.metadata.source)}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Source</h4>
                    <p className="text-gray-700 uppercase font-mono">{content.metadata.source}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 md:col-span-2">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">🕒</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Generated At</h4>
                    <p className="text-gray-700 font-mono">
                      {new Date(content.metadata.generatedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}