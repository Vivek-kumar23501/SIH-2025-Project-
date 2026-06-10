import React, { useState } from 'react';
import { RefreshCw, CheckCircle, AlertTriangle, Activity } from 'lucide-react';
import { apiService } from '../services/api';

const DailyCheck = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleDailyCheck = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await apiService.runDailyCheck();
      setResult(response);
      console.log('Daily Check SUCCESS:', response);
    } catch (err) {
      console.error('Daily Check ERROR:', err);
      setError('Failed to run daily check. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 py-16 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-teal-300/15 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-200/10 rounded-full blur-3xl"></div>

      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Card */}
        <div className="w-full bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-slate-200/50 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-12 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 px-5 py-2.5 rounded-full mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="text-white text-sm font-medium">
                System Health Monitor
              </span>
            </div>
            
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                <Activity className="w-9 h-9 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Daily Outbreak Check
            </h1>
            <p className="text-teal-50 text-lg max-w-2xl mx-auto">
              Analyze all outbreak records and update alerts based on the latest data
            </p>
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-12 space-y-8">
            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="group flex items-center gap-3 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl px-5 py-4 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-slate-900 font-semibold text-sm">Automated Analysis</div>
                  <div className="text-slate-500 text-xs">Real-time data processing</div>
                </div>
              </div>
              
              <div className="group flex items-center gap-3 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl px-5 py-4 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-slate-900 font-semibold text-sm">Secure & Accurate</div>
                  <div className="text-slate-500 text-xs">Data integrity ensured</div>
                </div>
              </div>
            </div>

            {/* Run Button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={handleDailyCheck}
                disabled={loading}
                className="group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
                <span>{loading ? 'Running Check...' : 'Run Daily Check'}</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Results Section */}
            <div className="space-y-4 pt-4">
              {/* Success Result */}
              {result && (
                <div className="bg-green-50 border border-green-300 p-6 rounded-xl flex items-start gap-4 shadow-sm">
                  <div className="bg-green-500 rounded-full p-2 mt-0.5">
                    <CheckCircle className="text-white w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-green-700 text-lg mb-1">Daily Check Completed</h3>
                    <p className="text-green-700">
                      {result.message || 'Outbreak records successfully updated.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-300 p-6 rounded-xl flex items-start gap-4 shadow-sm">
                  <div className="bg-red-500 rounded-full p-2 mt-0.5">
                    <AlertTriangle className="text-white w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-red-700 text-lg mb-1">Error Running Check</h3>
                    <p className="text-red-700">{error}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Info */}
            <div className="pt-6 border-t border-slate-200">
              <p className="text-center text-slate-500 text-sm">
                Daily audits ensure outbreak records are accurate and alerts are updated automatically
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyCheck;
