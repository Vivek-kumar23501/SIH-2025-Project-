import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { apiService } from '../services/api';
import { DISTRICTS, DISEASES } from '../utils/constants';

const CheckOutbreak = () => {
  const [district, setDistrict] = useState('');
  const [disease, setDisease] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkOutbreak = async () => {
    if (!district || !disease) {
      alert('Please select both district and disease');
      return;
    }
    setLoading(true);
    try {
      const data = await apiService.checkOutbreak(district, disease);
      setResult(data);
    } catch (error) {
      console.error('Error checking outbreak:', error);
    }
    setLoading(false);
  };

  const getAlertHeaderStyle = (level) => {
    switch (level) {
      case 'NORMAL':
        return 'bg-green-600';
      case 'CRITICAL':
        return 'bg-red-600';
      case 'MODERATE':
        return 'bg-orange-500';
      default:
        return 'bg-gradient-to-r from-[#00796b] to-[#00acc1]';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 py-16 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-teal-300/15 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-200/10 rounded-full blur-3xl"></div>

      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Card */}
        <div className="w-full bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-slate-200/50 overflow-hidden space-y-8">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-8 py-12 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 px-5 py-2.5 rounded-full mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="text-white text-sm font-medium">
                Outbreak Monitoring System
              </span>
            </div>

            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                <AlertTriangle className="w-9 h-9 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Check Outbreak Status
            </h1>
            <p className="text-teal-50 text-lg max-w-2xl mx-auto">
              Select district and disease to view current outbreak alerts and statistics
            </p>
          </div>

          {/* Input Section */}
          <div className="p-8 md:p-12 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* District */}
              <div>
                <label className="block text-sm font-medium text-[#004d40] mb-2">
                  Select District
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-4 py-3 border border-[#00acc1]/30 rounded-lg focus:ring-2 focus:ring-[#00acc1] focus:border-transparent"
                >
                  <option value="">Choose District</option>
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Disease */}
              <div>
                <label className="block text-sm font-medium text-[#004d40] mb-2">
                  Select Disease
                </label>
                <select
                  value={disease}
                  onChange={(e) => setDisease(e.target.value)}
                  className="w-full px-4 py-3 border border-[#00acc1]/30 rounded-lg focus:ring-2 focus:ring-[#00acc1] focus:border-transparent"
                >
                  <option value="">Choose Disease</option>
                  {DISEASES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={checkOutbreak}
                disabled={loading}
                className="group w-full md:w-auto flex justify-center items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-lg py-4 px-10 rounded-xl shadow-lg transition-all duration-300 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? 'Checking...' : 'Check Outbreak Status'}
              </button>
            </div>

            {/* Result Section */}
            {result && result.status === 'success' && result.data && (
              <div className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-3xl border border-slate-200/50 p-8 space-y-6 mt-6">

                {/* Alert Header */}
                <div className={`${getAlertHeaderStyle(result.data.alertLevel)} text-white rounded-xl p-6 shadow-md flex justify-between items-center`}>
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{result.data.alertLevel} ALERT</h3>
                    <p className="text-lg">{district} - {disease}</p>
                  </div>
                  <AlertTriangle className="w-16 h-16" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: 'Current Cases', value: result.data.currentCases },
                    { label: 'Average Cases', value: result.data.averageCases },
                    { label: 'Outbreak Status', value: result.data.isOutbreak ? 'YES' : 'NO' }
                  ].map((item, i) => (
                    <div key={i} className="bg-[#e0f7fa] rounded-xl p-5 shadow-sm text-center">
                      <p className="text-sm text-[#004d40]">{item.label}</p>
                      <p className="text-2xl font-bold text-[#00796b]">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Alert Message */}
                <div className="bg-[#00acc1]/15 border border-[#00acc1]/30 rounded-xl p-4">
                  <p className="whitespace-pre-line text-[#004d40]">{result.data.alertMessage}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOutbreak;
