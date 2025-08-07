'use client';

import { useState } from 'react';
import ContentForm from '../components/ContentForm';
import ContentOutput from '../components/ContentOutput';

export default function Home() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Generation failed');
      }

      setContent(result);
    } catch (err) {
      setError(err.message);
      console.error('Generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                🎰 Casino AI Generator
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                Generate high-quality casino content with AI-powered fallback protection
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full border border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-700 text-sm font-medium">System Online</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Banner */}
        <div className="mb-8 bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="text-2xl font-bold text-gray-800">GPT-4</div>
              <div className="text-sm text-gray-600">Primary AI Model</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl font-bold text-gray-800">4-Layer</div>
              <div className="text-sm text-gray-600">Fallback Chain</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl font-bold text-gray-800">100%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl font-bold text-gray-800">SEO</div>
              <div className="text-sm text-gray-600">Schema Ready</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <ContentForm onGenerate={handleGenerate} loading={loading} />

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-red-800 mb-1">Generation Failed</h3>
                    <p className="text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Feature Highlights */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🚀 Platform Features</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-green-600">✅</span>
                  <span className="text-gray-700">AI-powered content generation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-green-600">✅</span>
                  <span className="text-gray-700">Multi-model fallback protection</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-green-600">✅</span>
                  <span className="text-gray-700">SEO-optimized JSON-LD schema</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-green-600">✅</span>
                  <span className="text-gray-700">Real-time generation logs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <ContentOutput
              content={content}
              logs={content?.metadata?.logs || []}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">🎰 Casino AI Content Generator - Trial Implementation</p>
            <p className="text-sm">GPT-4 → Retry → GPT-3.5 → Template Fallback Chain</p>
          </div>
        </div>
      </footer>

      {/* JSON-LD Schema Injection */}
      {content?.schemaLD && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(content.schemaLD)
          }}
        />
      )}
    </div>
  );
}
