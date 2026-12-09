import { TrendingDown, TrendingUp, Activity, Calendar, Clock } from 'lucide-react';
import { SpeedResult } from '../App';

interface HistoryProps {
  results: SpeedResult[];
}

export function History({ results }: HistoryProps) {
  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'from-green-500 to-emerald-500';
      case 'good': return 'from-blue-500 to-cyan-500';
      case 'fair': return 'from-yellow-500 to-orange-500';
      case 'poor': return 'from-red-500 to-rose-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getQualityText = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'ممتازة';
      case 'good': return 'جيدة';
      case 'fair': return 'متوسطة';
      case 'poor': return 'ضعيفة';
      default: return '';
    }
  };

  const getQualityBg = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'from-green-900/30 to-emerald-800/20 border-green-500/20';
      case 'good': return 'from-blue-900/30 to-cyan-800/20 border-blue-500/20';
      case 'fair': return 'from-yellow-900/30 to-orange-800/20 border-yellow-500/20';
      case 'poor': return 'from-red-900/30 to-rose-800/20 border-red-500/20';
      default: return 'from-gray-900/30 to-gray-800/20 border-gray-500/20';
    }
  };

  const avgDownload = results.length > 0 
    ? (results.reduce((sum, r) => sum + r.download, 0) / results.length).toFixed(1)
    : '0';
  
  const avgUpload = results.length > 0
    ? (results.reduce((sum, r) => sum + r.upload, 0) / results.length).toFixed(1)
    : '0';
  
  const avgPing = results.length > 0
    ? Math.round(results.reduce((sum, r) => sum + r.ping, 0) / results.length)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] pb-32" dir="rtl">
      {/* Header with Image */}
      <div className="relative h-56 overflow-hidden mb-8">
        <img 
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVycyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcyMjIzMzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="History"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1F] via-[#0F0B1F]/70 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-6 pb-8">
          <h1 className="text-3xl font-bold text-white mb-2">سجل الاختبارات</h1>
          <p className="text-purple-300 font-light">{results.length} اختبار محفوظ</p>
        </div>
      </div>

      {/* Average Stats */}
      <div className="px-6 mb-8">
        <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
          <h2 className="text-white font-bold mb-4">المتوسط العام</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mx-auto mb-2">
                <Activity className="w-6 h-6 text-purple-400" strokeWidth={1.5} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">{avgPing}</p>
              <p className="text-purple-300 text-xs">ms Ping</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mx-auto mb-2">
                <TrendingDown className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">{avgDownload}</p>
              <p className="text-blue-300 text-xs">Mbps تحميل</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-green-400" strokeWidth={1.5} />
              </div>
              <p className="text-2xl font-bold text-white mb-1">{avgUpload}</p>
              <p className="text-green-300 text-xs">Mbps رفع</p>
            </div>
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="px-6">
        <h2 className="text-white font-bold mb-4">جميع الاختبارات</h2>
        <div className="space-y-4">
          {results.map((result) => (
            <div
              key={result.id}
              className={`bg-gradient-to-br ${getQualityBg(result.quality)} backdrop-blur-sm border rounded-2xl p-6`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getQualityColor(result.quality)}`}></div>
                  <span className="text-white font-medium">{getQualityText(result.quality)}</span>
                </div>
                <div className="flex items-center gap-2 text-purple-300 text-xs">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{result.date}</span>
                  <Clock className="w-3.5 h-3.5 mr-2" strokeWidth={1.5} />
                  <span>{result.time}</span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white mb-1">{result.ping}</p>
                  <p className="text-purple-300 text-xs">ms</p>
                  <p className="text-purple-400 text-xs mt-1">Ping</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white mb-1">{result.download.toFixed(1)}</p>
                  <p className="text-blue-300 text-xs">Mbps</p>
                  <p className="text-blue-400 text-xs mt-1">تحميل</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white mb-1">{result.upload.toFixed(1)}</p>
                  <p className="text-green-300 text-xs">Mbps</p>
                  <p className="text-green-400 text-xs mt-1">رفع</p>
                </div>
              </div>

              {/* Provider */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-purple-300 text-sm">{result.provider}</p>
              </div>
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
              <Activity className="w-10 h-10 text-purple-400" strokeWidth={1} />
            </div>
            <p className="text-purple-300 text-lg mb-2">لا توجد اختبارات محفوظة</p>
            <p className="text-purple-400 text-sm font-light">ابدأ أول اختبار لك الآن</p>
          </div>
        )}
      </div>
    </div>
  );
}
