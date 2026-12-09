import { Wifi, Shield, Zap, Settings, HeadphonesIcon, Wrench } from 'lucide-react';
import { useState } from 'react';

interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: any;
  image: string;
  color: string;
  features: string[];
}

interface BookingModalProps {
  service: Service | null;
  onClose: () => void;
}

function BookingModal({ service, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    date: '',
    time: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking submission
    alert('تم إرسال طلب الحجز بنجاح! سنتواصل معك قريباً.');
    onClose();
  };

  if (!service) return null;

  const Icon = service.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-6 pb-6" dir="rtl">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-[440px] bg-gradient-to-br from-[#1A1338] to-[#0F0B1F] rounded-3xl border border-purple-500/30 max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className={`bg-gradient-to-r ${service.color} p-6 rounded-t-3xl relative`}>
          <button
            onClick={onClose}
            className="absolute left-4 top-4 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-all"
          >
            ✕
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{service.title}</h2>
              <p className="text-white/80 font-medium mt-1">{service.price}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">الاسم الكامل</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="أدخل اسمك الكامل"
              className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl py-3 px-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">رقم الهاتف</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="0555 123 456"
              className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl py-3 px-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
              required
              dir="ltr"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">البريد الإلكتروني</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="example@sabledoralgerie.site"
              className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl py-3 px-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
              required
              dir="ltr"
            />
          </div>

          {/* Address */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">العنوان</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="المدينة، المنطقة"
              className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl py-3 px-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
              required
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-white text-sm font-medium mb-2 block">التاريخ</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500/60 transition-all"
                required
              />
            </div>
            <div>
              <label className="text-white text-sm font-medium mb-2 block">الوقت</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-purple-500/60 transition-all"
                required
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">ملاحظات إضافية (اختياري)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="أي تفاصيل إضافية..."
              rows={3}
              className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl py-3 px-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full py-4 rounded-xl bg-gradient-to-r ${service.color} text-white font-bold shadow-lg hover:shadow-xl transition-all active:scale-95`}
          >
            تأكيد الحجز
          </button>
        </form>
      </div>
    </div>
  );
}

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    {
      id: '1',
      title: 'تحسين سرعة الإنترنت',
      description: 'حلول متقدمة لتحسين سرعة الإنترنت وتحسين الأداء',
      price: '5,000 دج',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1562575214-da9fcf59b907?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWJlciUyMG9wdGljJTIwaW50ZXJuZXQlMjBjYWJsZXMlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjMxMjQ0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-purple-500 to-blue-500',
      features: ['فحص شامل للشبكة', 'تحسين إعدادات الراوتر', 'توصيات مخصصة']
    },
    {
      id: '2',
      title: 'تركيب وصيانة الراوتر',
      description: 'خدمات تركيب وإعداد و��يانة أجهزة الراوتر',
      price: '3,500 دج',
      icon: Wifi,
      image: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWZpJTIwcm91dGVyJTIwaG9tZSUyMG5ldHdvcmslMjBzZXR1cHxlbnwxfHx8fDE3NzIzMTI0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-blue-500 to-cyan-500',
      features: ['تركيب احترافي', 'إعداد آمن', 'تحديث البرامج الثابتة']
    },
    {
      id: '3',
      title: 'خدمات VPN وحماية',
      description: 'إعداد VPN وحماية الشبكة من الاختراق',
      price: '4,500 دج',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1603985529862-9e12198c9a60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2cG4lMjBzZWN1cml0eSUyMG5ldHdvcmslMjBwcm90ZWN0aW9ufGVufDF8fHx8MTc3MjMxMjQ0MXww&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-green-500 to-emerald-500',
      features: ['إعداد VPN', 'حماية من الاختراق', 'تشفير البيانات']
    },
    {
      id: '4',
      title: 'ترقية الشبكة المنزلية',
      description: 'ترقية البنية التحتية للشبكة المنزلية',
      price: '8,000 دج',
      icon: Settings,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY2VudGVyJTIwc2VydmVycyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcyMjIzMzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-orange-500 to-red-500',
      features: ['كوابل عالية الجودة', 'موزعات شبكة', 'تغطية كاملة للمنزل']
    },
    {
      id: '5',
      title: 'استشارات تقنية',
      description: 'استشارات متخصصة لحل مشاكل الشبكة',
      price: '2,500 دج',
      icon: HeadphonesIcon,
      image: 'https://images.unsplash.com/photo-1598327106026-d9521da673d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHw1ZyUyMG5ldHdvcmslMjBtb2JpbGUlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjMxMjQ0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-pink-500 to-rose-500',
      features: ['استشارة هاتفية', 'حلول فورية', 'دعم فني مباشر']
    },
    {
      id: '6',
      title: 'صيانة دورية',
      description: 'خطة صيانة شهرية للشبكة المنزلية',
      price: '6,500 دج/شهرياً',
      icon: Wrench,
      image: 'https://images.unsplash.com/photo-1640019758791-05769048c10f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGdlcmlhJTIwdGVsZWNvbW11bmljYXRpb25zJTIwdG93ZXIlMjBuZXR3b3JrfGVufDF8fHx8MTc3MjMxMjQzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-indigo-500 to-purple-500',
      features: ['زيارة شهرية', 'فحص شامل', 'أولوية في الدعم']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] pb-32" dir="rtl">
      {/* Header with Image */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1640019758791-05769048c10f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGdlcmlhJTIwdGVsZWNvbW11bmljYXRpb25zJTIwdG93ZXIlMjBuZXR3b3JrfGVufDF8fHx8MTc3MjMxMjQzOXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1F] via-[#0F0B1F]/70 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-6 pb-8">
          <h1 className="text-4xl font-bold text-white mb-2">خدماتنا</h1>
          <p className="text-purple-300 font-light text-lg">حلول متكاملة لجميع احتياجاتك</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-6 -mt-8 relative z-10">
        <div className="space-y-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all group"
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1F] via-transparent to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 right-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-2xl`}>
                      <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Price Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                      <p className="text-white font-bold text-sm">{service.price}</p>
                    </div>
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-purple-300 font-light mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-5">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`}></div>
                        <p className="text-purple-200 text-sm font-light">{feature}</p>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-4 rounded-2xl bg-gradient-to-r ${service.color} text-white font-medium shadow-lg hover:shadow-xl transition-all active:scale-95`}
                    onClick={() => setSelectedService(service)}
                  >
                    احجز الآن
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Section */}
      <div className="px-6 mt-8">
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-6">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-4">
              <HeadphonesIcon className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">تحتاج مساعدة؟</h3>
            <p className="text-purple-300 font-light mb-5 leading-relaxed">
              فريقنا جاهز لمساعدتك في اختيار الخدمة المناسبة
            </p>
            <div className="flex gap-3">
              <button className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium shadow-lg hover:shadow-purple-500/50 transition-all">
                اتصل بنا
              </button>
              <button className="flex-1 py-4 rounded-2xl bg-white/5 border border-purple-500/30 text-white font-medium hover:bg-white/10 transition-all">
                واتساب
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="px-6 mt-8">
        <h2 className="text-2xl font-bold text-white mb-4">لماذا تختارنا؟</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: 'خبرة +5 سنوات', icon: '⭐' },
            { title: 'فنيون معتمدون', icon: '✓' },
            { title: 'ضمان الجودة', icon: '🛡️' },
            { title: 'دعم 24/7', icon: '⏰' }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5 text-center"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="text-white font-medium text-sm">{item.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {selectedService && <BookingModal service={selectedService} onClose={() => setSelectedService(null)} />}
    </div>
  );
}