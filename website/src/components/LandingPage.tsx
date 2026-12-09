import { ArrowRight, Download, Star, Users, Zap, Shield, TrendingUp, Mail, Phone, MapPin, Send, ExternalLink, BookOpen, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigateToBlog: () => void;
}

export function LandingPage({ onGetStarted, onNavigateToBlog }: LandingPageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const testimonials = [
    {
      name: 'أحمد بن علي',
      role: 'مدير تقني',
      company: 'شركة الاتصالات الجزائرية',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      comment: 'تطبيق رائع ودقيق للغاية! ساعدني في تشخيص مشاكل الشبكة بسرعة. الواجهة سهلة الاستخدام والنتا��ج موثوقة 100%.'
    },
    {
      name: 'فاطمة الزهراء',
      role: 'مهندسة شبكات',
      company: 'Ooredoo الجزائر',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      comment: 'أفضل تطبيق لاختبار سرعة الإنترنت استخدمته على الإطلاق. التصميم جميل والأداء سريع جداً. أنصح به بشدة!'
    },
    {
      name: 'محمد كريم',
      role: 'صاحب مقهى إنترنت',
      company: 'Cyber Café Connect',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      rating: 5,
      comment: 'استخدمه يومياً للتأكد من جودة الخدمة المقدمة لزبائني. التقارير التفصيلية مفيدة جداً لتحسين الخدمة.'
    }
  ];

  const features = [
    {
      icon: Zap,
      title: 'اختبار فوري',
      description: 'احصل على نتائج دقيقة في ثوانٍ معدودة',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Shield,
      title: 'أمان تام',
      description: 'حماية كاملة لبياناتك وخصوصيتك',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: TrendingUp,
      title: 'تقارير تفصيلية',
      description: 'تتبع أدائك وحلل سرعتك عبر الزمن',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'دعم فني 24/7',
      description: 'فريقنا جاهز لمساعدتك في أي وقت',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const stats = [
    { number: '50K+', label: 'مستخدم نشط' },
    { number: '500K+', label: 'اختبار مكتمل' },
    { number: '4.9/5', label: 'تقييم المستخدمين' },
    { number: '24/7', label: 'دعم فني' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F]" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F0B1F]/80 backdrop-blur-xl border-b border-purple-500/20">
        <div className="w-full max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="SABLE DOR" className="w-10 h-10 rounded-xl" />
              <div>
                <h1 className="text-white font-bold text-lg">SABLE DOR</h1>
                <p className="text-purple-300 text-xs">اختبار سرعة الإنترنت</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={onNavigateToBlog}
                className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                <span className="hidden md:inline">المدونة</span>
              </button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                ابدأ الآن
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="w-full max-w-[1200px] mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-purple-300 text-sm">✨ الآن متاح في الجزائر</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              اختبر سرعة إنترنتك<br />
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                بدقة وسرعة فائقة
              </span>
            </h1>
            
            <p className="text-purple-300 text-lg md:text-xl max-w-[700px] mx-auto mb-10 leading-relaxed">
              تطبيق احترافي لقياس سرعة الإنترنت وتشخيص مشاكل الشبكة مع حلول فورية وتقارير تفصيلية
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <button
                onClick={onGetStarted}
                className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                <Zap className="w-6 h-6" fill="white" />
                <span>ابدأ الاختبار مجاناً</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-3"
              >
                <span>تطوير</span>
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Hoska Dev</span>
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[900px] mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-purple-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              لماذا SABLE DOR؟
            </h2>
            <p className="text-purple-300 text-lg max-w-[600px] mx-auto">
              تطبيق متكامل مع مزايا احترافية لتجربة مثالية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 hover:border-purple-500/40 hover:scale-105 transition-all group"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">{feature.title}</h3>
                  <p className="text-purple-300 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ماذا يقول عملاؤنا
            </h2>
            <p className="text-purple-300 text-lg">
              آراء حقيقية من مستخدمين راضين
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-purple-500/30"
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-purple-300 text-sm">{testimonial.role}</p>
                    <p className="text-purple-400 text-xs">{testimonial.company}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                
                <p className="text-purple-200 leading-relaxed italic">
                  "{testimonial.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-12 text-center">
            <Download className="w-16 h-16 text-purple-400 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              حمّل التطبيق الآن
            </h2>
            <p className="text-purple-300 text-lg mb-10 max-w-[600px] mx-auto">
              متوفر قريباً على جميع المنصات - سجل الآن للحصول على إشعار عند الإطلاق
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <button className="w-full md:w-auto bg-black/50 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl font-bold hover:bg-black/70 transition-all flex items-center justify-center gap-3">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-purple-300">متوفر على</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </button>
              
              <button className="w-full md:w-auto bg-black/50 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl font-bold hover:bg-black/70 transition-all flex items-center justify-center gap-3">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-purple-300">احصل عليه من</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              تواصل معنا
            </h2>
            <p className="text-purple-300 text-lg">
              نحن هنا للإجابة على استفساراتك
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8">
                <h3 className="text-white font-bold text-2xl mb-6">معلومات الاتصال</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-purple-300 text-sm mb-1">البريد الإلكتروني</div>
                      <a href="mailto:support@sabledoralgerie.site" className="text-white hover:text-purple-400 transition-colors" dir="ltr">
                        support@sabledoralgerie.site
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-purple-300 text-sm mb-1">الهاتف</div>
                      <a href="tel:+213555000111" className="text-white hover:text-purple-400 transition-colors" dir="ltr">
                        +213 555 000 111
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-purple-300 text-sm mb-1">العنوان</div>
                      <p className="text-white">
                        الجزائر العاصمة، الجزائر
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-purple-500/20">
                  <p className="text-purple-300 mb-4">تطوير بواسطة</p>
                  <a
                    href="https://hoskadev.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                  >
                    <span>Hoska Dev</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-3">تم الإرسال بنجاح!</h3>
                  <p className="text-purple-300">سنتواصل معك قريباً</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-purple-300 mb-2 text-sm">الاسم الكامل</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full bg-purple-900/20 border border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-400/50 focus:border-purple-500/60 focus:outline-none transition-colors"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-300 mb-2 text-sm">البريد الإلكتروني</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full bg-purple-900/20 border border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-400/50 focus:border-purple-500/60 focus:outline-none transition-colors"
                      placeholder="example@email.com"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-300 mb-2 text-sm">رقم الهاتف</label>
                    <input
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full bg-purple-900/20 border border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-400/50 focus:border-purple-500/60 focus:outline-none transition-colors"
                      placeholder="+213 555 000 111"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-300 mb-2 text-sm">الرسالة</label>
                    <textarea
                      required
                      rows={5}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full bg-purple-900/20 border border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-400/50 focus:border-purple-500/60 focus:outline-none transition-colors resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                  >
                    <Send className="w-5 h-5" />
                    <span>إرسال الرسالة</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                مدونتنا التقنية
              </h2>
              <p className="text-purple-300 text-lg">
                مقالات حصرية عن البرمجة والتطوير
              </p>
            </div>
            <button
              onClick={onNavigateToBlog}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center gap-2"
            >
              <span>جميع المقالات</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'تطوير تطبيقات الويب الحديثة مع React',
                excerpt: 'دليل شامل لبناء تطبيقات ويب احترافية باستخدام أحدث تقنيات React...',
                date: '15 فبراير 2024',
                readTime: '10 دقائق'
              },
              {
                title: 'اختبار الأداء وتحسين تجربة المستخدم',
                excerpt: 'كيفية قياس وتحسين أداء تطبيقات الويب لتجربة مستخدم مثالية...',
                date: '10 فبراير 2024',
                readTime: '12 دقيقة'
              },
              {
                title: 'الأمان السيبراني وحماية البيانات',
                excerpt: 'أفضل الممارسات لتأمين تطبيقاتك وحماية بيانات المستخدمين...',
                date: '5 فبراير 2024',
                readTime: '15 دقيقة'
              }
            ].map((post, index) => (
              <div
                key={index}
                onClick={onNavigateToBlog}
                className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/40 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 text-purple-400 text-sm mb-4">
                  <BookOpen className="w-4 h-4" />
                  <span>{post.readTime}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-white font-bold text-xl mb-3 group-hover:text-purple-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-purple-300 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-purple-400 font-medium">
                  <span>اقرأ المزيد</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-purple-500/20">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="SABLE DOR" className="w-10 h-10 rounded-xl" />
                <div>
                  <h3 className="text-white font-bold">SABLE DOR</h3>
                  <p className="text-purple-300 text-xs">اختبار سرعة الإنترنت</p>
                </div>
              </div>
              <p className="text-purple-300 text-sm leading-relaxed">
                تطبيق احترافي لقياس سرعة الإنترنت وتشخيص مشاكل الشبكة
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-purple-300 text-sm">
                <li><button onClick={onGetStarted} className="hover:text-white transition-colors">الرئيسية</button></li>
                <li><button onClick={onNavigateToBlog} className="hover:text-white transition-colors">المدونة</button></li>
                <li><a href="#contact" className="hover:text-white transition-colors">تواصل معنا</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">الشركة المطورة</h4>
              <ul className="space-y-2 text-purple-300 text-sm">
                <li>
                  <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                    <span>Hoska Dev</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Twitter
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">القانونية</h4>
              <ul className="space-y-2 text-purple-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-purple-500/20 text-center">
            <p className="text-purple-400 text-sm">
              © 2024 SABLE DOR ALGERIE. جميع الحقوق محفوظة. تطوير بواسطة{' '}
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:text-white font-medium transition-colors">
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
