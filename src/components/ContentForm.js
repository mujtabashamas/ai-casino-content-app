'use client';

import { useState } from 'react';

export default function ContentForm({ onGenerate, loading }) {
  const [formData, setFormData] = useState({
    intent: 'compareCasinos',
    market: 'US',
    keyword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(formData);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const intentOptions = [
    {
      value: 'compareCasinos',
      label: '🎰 Compare Casinos',
      description: 'Generate comprehensive casino comparisons'
    },
    {
      value: 'fastWithdrawals',
      label: '⚡ Fast Withdrawals',
      description: 'Find casinos with quick payout times'
    }
  ];

  const marketOptions = [
    { value: 'US', label: '🇺🇸 United States', flag: '🇺🇸' },
    { value: 'NO', label: '🇳🇴 Norway', flag: '🇳🇴' },
    { value: 'SE', label: '🇸🇪 Sweden', flag: '🇸🇪' },
    { value: 'UK', label: '🇬🇧 United Kingdom', flag: '🇬🇧' }
  ];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          🚀 Content Generator
        </h2>
        <p className="text-gray-600">Generate AI-powered casino content with fallback protection</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Content Intent */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            📝 Content Intent
          </label>
          <div className="grid gap-3">
            {intentOptions.map((option) => (
              <label
                key={option.value}
                className={`relative flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${formData.intent === option.value
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:shadow-sm'
                  }`}
              >
                <input
                  type="radio"
                  name="intent"
                  value={option.value}
                  checked={formData.intent === option.value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{option.label}</div>
                  <div className="text-sm text-gray-500 mt-1">{option.description}</div>
                </div>
                {formData.intent === option.value && (
                  <div className="text-blue-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Market Selection */}
        <div>
          <label htmlFor="market" className="block text-sm font-semibold text-gray-700 mb-3">
            🌍 Target Market
          </label>
          <div className="relative">
            <select
              id="market"
              name="market"
              value={formData.market}
              onChange={handleChange}
              className="w-full p-4 pr-12 bg-white border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors appearance-none font-medium text-gray-900"
            >
              {marketOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Keyword Input */}
        <div>
          <label htmlFor="keyword" className="block text-sm font-semibold text-gray-700 mb-3">
            🔍 Target Keyword <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <div className="relative">
            <input
              type="text"
              id="keyword"
              name="keyword"
              value={formData.keyword}
              onChange={handleChange}
              placeholder="e.g., best casino bonuses, live dealer games"
              className="w-full p-4 pr-12 bg-white border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder-gray-400 text-gray-900"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 px-6 rounded-lg font-semibold text-white text-lg transition-all duration-200 ${loading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
            }`}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generating Content...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <span>✨ Generate AI Content</span>
            </div>
          )}
        </button>

        {/* Info Box */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-gray-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-sm text-gray-700">
              <p className="font-medium">Fallback Protection Enabled</p>
              <p className="mt-1">GPT-4 → Retry → GPT-3.5 → Static Template</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}