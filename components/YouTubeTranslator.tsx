import React, { useState } from 'react';
import { getAndTranslateTranscript, TranscriptResult } from '../services/youtubeTranscriptService';
import { YouTubeIcon, TranslateIcon, CopyIcon, CheckIcon } from './icons';

const YouTubeTranslator: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [result, setResult] = useState<TranscriptResult | null>(null);
  const [activeTab, setActiveTab] = useState<'original' | 'translated'>('translated');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || isLoading) return;

    setIsLoading(true);
    setResult(null);
    setStatus('');

    try {
      const transcriptResult = await getAndTranslateTranscript(url, setStatus);
      setResult(transcriptResult);
      if (transcriptResult.success) {
        setActiveTab('translated');
      }
    } catch (error) {
      setResult({
        success: false,
        error: 'Došlo k neočekávané chybě. Zkuste to prosím znovu.',
      });
    } finally {
      setIsLoading(false);
      setStatus('');
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const getCurrentText = () => {
    if (!result) return '';
    return activeTab === 'translated'
      ? result.translatedTranscript || result.transcript || ''
      : result.transcript || '';
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <YouTubeIcon className="h-6 w-6 text-red-600" />
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            YouTube Překladač
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Vložte YouTube URL..."
            className="flex-grow px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !url.trim()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <TranslateIcon className="h-5 w-5" />
            {isLoading ? 'Zpracovávám...' : 'Přeložit'}
          </button>
        </form>

        {/* Status message */}
        {status && (
          <div className="mt-3 text-sm text-blue-600 dark:text-blue-400 flex items-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            {status}
          </div>
        )}

        {/* Error message */}
        {result && !result.success && (
          <div className="mt-3 p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">
            {result.error}
          </div>
        )}
      </div>

      {/* Results */}
      {result && result.success && (
        <div className="flex-grow flex flex-col min-h-0">
          {/* Tabs */}
          <div className="flex-shrink-0 flex border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('translated')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'translated'
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              Český překlad
            </button>
            <button
              onClick={() => setActiveTab('original')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'original'
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              Původní přepis
            </button>
          </div>

          {/* Copy button */}
          <div className="flex-shrink-0 p-2 flex justify-end border-b border-gray-100 dark:border-gray-700/50">
            <button
              onClick={() => handleCopy(getCurrentText())}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-4 w-4 text-green-500" />
                  Zkopírováno!
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  Kopírovat
                </>
              )}
            </button>
          </div>

          {/* Transcript content */}
          <div className="flex-grow overflow-y-auto p-4">
            {result.videoTitle && (
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
                {result.videoTitle}
              </h3>
            )}
            <div className="prose dark:prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 font-sans leading-relaxed">
                {getCurrentText()}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!result && !isLoading && (
        <div className="flex-grow flex items-center justify-center p-8">
          <div className="text-center text-gray-500 dark:text-gray-400">
            <YouTubeIcon className="h-16 w-16 mx-auto mb-4 opacity-30" />
            <p className="text-lg mb-2">Vložte YouTube URL pro získání přepisu</p>
            <p className="text-sm">Přepis bude automaticky přeložen do češtiny</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default YouTubeTranslator;
