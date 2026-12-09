import { Zap, Wifi, TrendingUp, Activity, ArrowRight, Shield, Settings } from 'lucide-react';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

export function Home() {
  const quickStats = [
    { label: 'آخر اختبار', value: '85.5 Mbps', icon: Activity, color: 'text-purple-400' },
    { label: 'متوسط السرعة', value: '75 Mbps', icon: TrendingUp, color: 'text-blue-400' },
    { label: 'الاختبارات', value: '24', icon: Zap, color: 'text-green-400' }
  ];

  const quickActions = [
    {
      title: 'اختبار السرعة',
      description: 'قس سرعة إنترنتك الآن',
      icon: Zap,
      iconColor: 'text-purple-400',
      link: 'test'
    },
    {
      title: 'خدماتنا',
      description: 'تصفح جميع الخدمات المتاحة',
      icon: Settings,
      iconColor: 'text-blue-400',
      link: 'services'
    },
    {
      title: 'الحماية والأمان',
      description: 'احمِ شبكتك من الاختراق',
      icon: Shield,
      iconColor: 'text-green-400',
      link: 'services'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] pb-32" dir="rtl">
      {/* Hero Section with Background Image */}
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1562575214-da9fcf59b907?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWJlciUyMG9wdGljJTIwaW50ZXJuZXQlMjBjYWJsZXMlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjMxMjQ0MHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0B1F]/50 via-[#0F0B1F]/70 to-[#0F0B1F]"></div>
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col justify-center px-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-6 shadow-2xl">
            <Wifi className="w-8 h-8 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
            SABLE DOR<br/>ALGERIE
          </h1>
          <p className="text-purple-300 text-lg font-light mb-8 leading-relaxed">
            اختبر سرعة إنترنتك واحصل على<br/>أفضل الحلول لشبكتك
          </p>
          <button className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl text-white font-bold shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all active:scale-98 flex items-center justify-center gap-3">
            <Zap className="w-6 h-6" fill="white" strokeWidth={2} />
            <span>ابدأ الاختبار الآن</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 -mt-20 relative z-10 mb-8">
        <div className="bg-gradient-to-br from-purple-900/60 to-blue-900/60 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-white font-bold text-lg mb-4">إحصائياتك السريعة</h2>
          <div className="grid grid-cols-3 gap-3">
            {quickStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <Icon className={`w-6 h-6 ${stat.color}`} strokeWidth={1.5} />
                  </div>
                  <p className="text-white font-bold text-sm mb-1">{stat.value}</p>
                  <p className="text-purple-300 text-xs font-light">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-8">
        <h2 className="text-white font-bold text-xl mb-4">الخدمات السريعة</h2>
        <div className="space-y-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className="w-full bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-6 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Icon className={`w-7 h-7 ${action.iconColor}`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="text-white font-bold text-lg mb-1">{action.title}</h3>
                    <p className="text-purple-300 font-light text-sm">{action.description}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-purple-400 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Features Grid */}
      <div className="px-6 mb-8">
        <h2 className="text-white font-bold text-xl mb-4">لماذا SABLE DOR؟</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: 'اختبار دقيق', description: 'نتائج موثوقة 100%', emoji: '🎯' },
            { title: 'خدمات متكاملة', description: 'حلول لكل المشاكل', emoji: '🛠️' },
            { title: 'دعم فني 24/7', description: 'نحن معك دائماً', emoji: '💬' },
            { title: 'خبرة +5 سنوات', description: 'فريق محترف', emoji: '⭐' }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all"
            >
              <div className="text-3xl mb-3">{feature.emoji}</div>
              <h3 className="text-white font-bold mb-1">{feature.title}</h3>
              <p className="text-purple-300 text-sm font-light">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Latest News/Tips */}
      <div className="px-6">
        <h2 className="text-white font-bold text-xl mb-4">نصائح وأخبار</h2>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">💡</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold mb-2">نصيحة اليوم</h3>
                <p className="text-purple-300 font-light text-sm leading-relaxed">
                  لتحسين سرعة الإنترنت، ضع الراوتر في مكان مرتفع ومركزي في المنزل وتجنب وضعه بالقرب من الأجهزة الإلكترونية الأخرى.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 backdrop-blur-xl border border-green-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🎉</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold mb-2">عرض خاص</h3>
                <p className="text-green-300 font-light text-sm leading-relaxed">
                  احصل على خصم 20% على جميع خدمات الصيانة عند الحجز هذا الأسبوع!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}