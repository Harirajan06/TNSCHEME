import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Loader2, FileText } from 'lucide-react';
import { searchSchemeDetails } from '../services/geminiService';
import { t } from '../translations';
import ReactMarkdown from 'react-markdown';

export default function SchemeDetailsModal({ isOpen, onClose, query, language }) {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const lang = t[language];

  useEffect(() => {
    if (!isOpen || !query) return;

    let isMounted = true;
    setLoading(true);
    setContent('');
    setError('');

    const fetchDetails = async () => {
      try {
        const result = await searchSchemeDetails(query, language);
        if (isMounted) {
          setContent(result);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error(err);
          setError("I'm sorry, I couldn't find the scheme details right now. Please try again later.");
          setLoading(false);
        }
      }
    };

    fetchDetails();

    return () => {
      isMounted = false;
    };
  }, [isOpen, query, language]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-gray-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-[#003366] to-[#004080] text-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-lg">
                <FileText className="w-5 h-5 text-[#FFD700]" />
              </div>
              <div className="max-w-md md:max-w-xl">
                <h3 className="text-lg font-bold capitalize truncate" title={query || 'Scheme Details'}>
                  {query || 'Scheme Details'}
                </h3>
                <p className="text-xs text-blue-100">
                  {language === 'en' ? 'Details & Requirements' : 'விவரங்கள் & தேவைகள்'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 text-white/80 hover:text-white rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-48 space-y-4">
                <Loader2 className="w-10 h-10 text-[#003366] animate-spin" />
                <p className="text-[#003366] font-medium animate-pulse">
                  {language === 'en' ? 'Fetching scheme details...' : 'திட்ட விவரங்களை பெறுகிறது...'}
                </p>
              </div>
            ) : error ? (
              <div className="text-center p-6 bg-red-50 border border-red-100 rounded-xl text-red-600">
                <p>{error}</p>
              </div>
            ) : (
              <div className="prose prose-sm md:prose-base max-w-none prose-headings:text-[#003366] prose-a:text-[#003366] hover:prose-a:text-[#FFD700] prose-li:text-gray-700 prose-p:text-gray-700">
                <ReactMarkdown>{content}</ReactMarkdown>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-100/50 border-t border-gray-100 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#003366] focus:ring-offset-2 transition-colors"
            >
              {language === 'en' ? 'Close' : 'மூடு'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
