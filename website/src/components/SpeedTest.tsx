import { useState, useEffect } from 'react';
import { Zap, TrendingDown, TrendingUp, Activity } from 'lucide-react';
import { SpeedResult } from '../App';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

interface SpeedTestProps {
  onTestComplete: (result: SpeedResult) => void;
}

export function SpeedTest({ onTestComplete }: SpeedTestProps) {
  const [isTesting, setIsTesting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [testPhase, setTestPhase] = useState<'idle' | 'ping' | 'download' | 'upload' | 'complete'>('idle');
  
  const [results, setResults] = useState({
    ping: 0,
    download: 0,
    upload: 0
  });

  const startTest = () => {
    setIsTesting(true);
    setProgress(0);
    setTestPhase('ping');
    setResults({ ping: 0, download: 0, upload: 0 });
    
    let finalPingValue = 0;
    
    // Ping Test
    setTimeout(() => {
      finalPingValue = Math.floor(Math.random() * 20) + 1;
      setResults(prev => ({ ...prev, ping: finalPingValue }));
      setTestPhase('download');
      
      // Download Test
      let downloadProgress = 0;
      const downloadInterval = setInterval(() => {
        downloadProgress += 2;
        setProgress(downloadProgress / 2);
        const speed = Math.random() * 30 + 60;
        setCurrentSpeed(speed);
        
        if (downloadProgress >= 100) {
          clearInterval(downloadInterval);
          const finalDownload = Math.random() * 20 + 70;
          setResults(prev => ({ ...prev, download: finalDownload }));
          setTestPhase('upload');
          
          // Upload Test
          let uploadProgress = 0;
          const uploadInterval = setInterval(() => {
            uploadProgress += 2;
            setProgress(50 + uploadProgress / 2);
            const speed = Math.random() * 20 + 30;
            setCurrentSpeed(speed);
            
            if (uploadProgress >= 100) {
              clearInterval(uploadInterval);
              const finalUpload = Math.random() * 15 + 35;
              setResults(prev => ({ ...prev, upload: finalUpload }));
              setTestPhase('complete');
              setIsTesting(false);
              setProgress(100);
              
              // Save result
              const quality = finalDownload > 70 ? 'excellent' : finalDownload > 40 ? 'good' : finalDownload > 20 ? 'fair' : 'poor';
              const now = new Date();
              const result: SpeedResult = {
                id: Date.now().toString(),
                download: finalDownload,
                upload: finalUpload,
                ping: finalPingValue,
                date: now.toLocaleDateString('ar-DZ'),
                time: now.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' }),
                provider: 'Algérie Télécom',
                quality
              };
              onTestComplete(result);
            }
          }, 50);
        }
      }, 50);
    }, 1000);
  };

  const getQualityText = () => {
    if (testPhase !== 'complete') return '';
    const download = results.download;
    if (download > 70) return 'ممتازة';
    if (download > 40) return 'جيدة';
    if (download > 20) return 'متوسطة';
    return 'ضعيفة';
  };

  const getQualityColor = () => {
    if (testPhase !== 'complete') return 'from-purple-500 to-blue-500';
    const download = results.download;
    if (download > 70) return 'from-green-500 to-emerald-500';
    if (download > 40) return 'from-blue-500 to-cyan-500';
    if (download > 20) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] pb-32" dir="rtl">
      {/* Header with Background Image */}
      <div className="relative px-6 pt-12 pb-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1562575214-da9fcf59b907?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWJlciUyMG9wdGljJTIwaW50ZXJuZXQlMjBjYWJsZXMlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjMxMjQ0MHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-white">SABLE DOR</h1>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" fill="white" />
            </div>
          </div>
          <p className="text-purple-300 font-light">اختبار سرعة الإنترنت</p>
        </div>
      </div>

      {/* Speed Gauge */}
      <div className="px-6 mb-8">
        <div className="relative w-full max-w-[280px] mx-auto aspect-square">
          {/* Circular Progress */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
            {/* Background Circle */}
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="rgba(124, 58, 237, 0.2)"
              strokeWidth="12"
            />
            {/* Progress Circle */}
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="534"
              strokeDashoffset={534 - (progress / 100) * 534}
              style={{ transition: 'stroke-dashoffset 0.3s ease' }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-white text-6xl font-bold mb-2">
              {isTesting ? currentSpeed.toFixed(0) : testPhase === 'complete' ? results.download.toFixed(1) : '0'}
            </p>
            <p className="text-purple-300 text-lg font-light">Mbps</p>
            {testPhase !== 'idle' && testPhase !== 'complete' && (
              <p className="text-purple-400 text-sm mt-2">
                {testPhase === 'ping' ? 'فحص الاتصال...' : 
                 testPhase === 'download' ? 'اختبار التحميل...' : 
                 'اختبار الرفع...'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {testPhase === 'complete' && (
        <div className="px-6 mb-8 space-y-4 animate-fade-in">
          {/* Quality Card */}
          <div className={`bg-gradient-to-r ${getQualityColor()} rounded-3xl p-6 shadow-2xl`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">جودة الاتصال</p>
                <p className="text-white text-2xl font-bold">{getQualityText()}</p>
              </div>
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Activity className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center mb-3">
                <Activity className="w-5 h-5 text-purple-400" strokeWidth={1.5} />
              </div>
              <p className="text-white text-2xl font-bold mb-1">{results.ping}</p>
              <p className="text-purple-300 text-xs">ms Ping</p>
            </div>

            <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center mb-3">
                <TrendingDown className="w-5 h-5 text-blue-400" strokeWidth={1.5} />
              </div>
              <p className="text-white text-2xl font-bold mb-1">{results.download.toFixed(1)}</p>
              <p className="text-blue-300 text-xs">Mbps تحميل</p>
            </div>

            <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 backdrop-blur-xl border border-green-500/30 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center mb-3">
                <TrendingUp className="w-5 h-5 text-green-400" strokeWidth={1.5} />
              </div>
              <p className="text-white text-2xl font-bold mb-1">{results.upload.toFixed(1)}</p>
              <p className="text-green-300 text-xs">Mbps رفع</p>
            </div>
          </div>
        </div>
      )}

      {/* Start Button */}
      <div className="px-6">
        <button
          onClick={startTest}
          disabled={isTesting}
          className={`w-full py-5 rounded-3xl font-bold text-white shadow-2xl transition-all ${
            isTesting
              ? 'bg-gradient-to-r from-gray-600 to-gray-700 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-purple-500/50 active:scale-98'
          }`}
        >
          {isTesting ? 'جاري الاختبار...' : testPhase === 'complete' ? 'إعادة الاختبار' : 'ابدأ الاختبار'}
        </button>
      </div>

      {/* Quick Tip */}
      {testPhase === 'idle' && (
        <div className="px-6 mt-6">
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5">
            <p className="text-purple-300 text-sm font-light leading-relaxed">
              💡 <span className="font-medium">نصيحة:</span> للحصول على نتائج دقيقة، أغلق التطبيقات التي تستخدم الإنترنت
            </p>
          </div>
        </div>
      )}
    </div>
  );
}