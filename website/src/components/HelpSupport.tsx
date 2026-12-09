import { ArrowRight, HelpCircle, MessageCircle, Mail, Phone, Book, Video, FileQuestion, Clock } from 'lucide-react';
import { useState } from 'react';

interface HelpSupportProps {
  onBack: () => void;
}

export function HelpSupport({ onBack }: HelpSupportProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const categories = [
    { id: 'getting-started', name: 'البدء', icon: Book, color: 'from-purple-500 to-blue-500' },
    { id: 'speed-test', name: 'اختبار السرعة', icon: Video, color: 'from-blue-500 to-cyan-500' },
    { id: 'account', name: 'الحساب', icon: FileQuestion, color: 'from-cyan-500 to-teal-500' },
    { id: 'technical', name: 'مشاكل تقنية', icon: HelpCircle, color: 'from-teal-500 to-green-500' }
  ];

  const faqs = [
    {
      category: 'getting-started',
      question: 'كيف أبدأ باستخدام التطبيق؟',
      answer: 'بعد التسجيل، يمكنك البدء مباشرة باختبار سرعة الإنترنت من خلال النقر على أيقونة "اختبار" في القائمة السفلية. التطبيق سيقوم تلقائياً بقياس سرعة التحميل والرفع وزمن الاستجابة.'
    },
    {
      category: 'speed-test',
      question: 'ما هي مدة اختبار السرعة؟',
      answer: 'عادةً يستغرق الاختبار بين 20-30 ثانية. يتضمن ذلك قياس سرعة التحميل (Download) وسرعة الرفع (Upload) وزمن الاستجابة (Ping). يمكنك إيقاف الاختبار في أي وقت.'
    },
    {
      category: 'speed-test',
      question: 'لماذا تختلف نتائج السرعة في كل مرة؟',
      answer: 'سرعة الإنترنت تتأثر بعوامل عديدة مثل: ازدحام الشبكة، عدد الأجهزة المتصلة، المسافة من الخادم، والوقت من اليوم. للحصول على أفضل قياس، نوصي بإجراء عدة اختبارات في أوقات مختلفة.'
    },
    {
      category: 'speed-test',
      question: 'ما معنى Download و Upload و Ping؟',
      answer: 'Download: سرعة تحميل البيانات من الإنترنت (التصفح، المشاهدة). Upload: سرعة رفع البيانات إلى الإنترنت (إرسال الملفات). Ping: زمن الاستجابة بين جهازك والخادم (مهم للألعاب والمكالمات).'
    },
    {
      category: 'account',
      question: 'كيف أقوم بتغيير كلمة المرور؟',
      answer: 'اذهب إلى صفحة "الحساب"، ثم اضغط على "تعديل الحساب". من هناك يمكنك تغيير كلمة المرور الخاصة بك. ستحتاج إلى إدخال كلمة المرور الحالية للتأكيد.'
    },
    {
      category: 'account',
      question: 'هل يمكنني حذف حسابي؟',
      answer: 'نعم، يمكنك حذف حسابك من صفحة "الحساب" عبر الضغط على زر "حذف الحساب". تحذير: سيتم حذف جميع بياناتك بشكل دائم ولن يمكن استعادتها.'
    },
    {
      category: 'technical',
      question: 'التطبيق لا يعمل بشكل صحيح، ماذا أفعل؟',
      answer: 'جرب الحلول التالية: 1) أعد تحميل الصفحة 2) امسح ذاكرة التخزين المؤقت (Cache) 3) تأكد من اتصالك بالإنترنت 4) استخدم متصفح آخر. إذا استمرت المشكلة، تواصل مع الدعم الفني.'
    },
    {
      category: 'technical',
      question: 'الاختبار يتوقف في المنتصف، لماذا؟',
      answer: 'قد يحدث هذا بسبب: انقطاع مؤقت في الاتصال، مشاكل في الشبكة، أو ازدحام الخادم. حاول إعادة الاختبار مرة أخرى. إذا تكررت المشكلة، تأكد من استقرار اتصالك بالإنترنت.'
    }
  ];

  const filteredFAQs = selectedCategory 
    ? faqs.filter(faq => faq.category === selectedCategory)
    : faqs;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] py-6 px-6" dir="rtl">
      <div className="w-full max-w-[440px] mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ArrowRight className="w-5 h-5 text-white" strokeWidth={2} />
          </button>
          <h1 className="text-white font-bold text-2xl">المساعدة والدعم</h1>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/40">
            <HelpCircle className="w-10 h-10 text-white" strokeWidth={2} />
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 mb-6">
          <h2 className="text-white font-bold text-xl mb-4">تواصل معنا</h2>
          <div className="space-y-3">
            {/* Live Chat */}
            <button className="w-full bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-xl p-4 hover:border-green-500/50 transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-green-400" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-right">
                <p className="text-white font-medium">دردشة مباشرة</p>
                <p className="text-green-400 text-sm">متاح الآن</p>
              </div>
            </button>

            {/* Email */}
            <button className="w-full bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-xl p-4 hover:border-blue-500/50 transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Mail className="w-6 h-6 text-blue-400" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-right">
                <p className="text-white font-medium">البريد الإلكتروني</p>
                <p className="text-blue-400 text-sm" dir="ltr">support@sabledoralgerie.site</p>
              </div>
            </button>

            {/* Phone */}
            <button className="w-full bg-gradient-to-r from-purple-900/30 to-violet-900/30 border border-purple-500/30 rounded-xl p-4 hover:border-purple-500/50 transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Phone className="w-6 h-6 text-purple-400" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-right">
                <p className="text-white font-medium">الهاتف</p>
                <p className="text-purple-400 text-sm" dir="ltr">+213 555 123 456</p>
              </div>
            </button>
          </div>
        </div>

        {/* Support Hours */}
        <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/20 backdrop-blur-sm border border-amber-500/30 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-amber-400" strokeWidth={1.5} />
            <div>
              <p className="text-white font-medium">ساعات العمل</p>
              <p className="text-amber-300 text-sm">السبت - الخميس: 8:00 - 20:00</p>
            </div>
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="mb-6">
          <h2 className="text-white font-bold text-xl mb-4">الأسئلة الشائعة</h2>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                  className={`bg-gradient-to-br ${category.color} ${selectedCategory === category.id ? 'ring-2 ring-white/50' : ''} rounded-2xl p-4 hover:scale-105 transition-all`}
                >
                  <Icon className="w-8 h-8 text-white mb-2 mx-auto" strokeWidth={1.5} />
                  <p className="text-white font-medium text-sm">{category.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {filteredFAQs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                className="w-full p-5 text-right hover:bg-white/5 transition-all flex items-center justify-between gap-3"
              >
                <span className="text-white font-medium leading-relaxed flex-1">{faq.question}</span>
                <div className={`w-6 h-6 rounded-full bg-white/10 flex items-center justify-center transition-transform ${expandedFAQ === index ? 'rotate-180' : ''}`}>
                  <span className="text-purple-400 text-xl">↓</span>
                </div>
              </button>
              {expandedFAQ === index && (
                <div className="px-5 pb-5 pt-2 border-t border-purple-500/20">
                  <p className="text-purple-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Help Center Footer */}
        <div className="mt-6 bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-5">
          <p className="text-blue-300 text-sm text-center leading-relaxed">
            💡 لم تجد إجابة لسؤالك؟
            <br />
            <span className="text-white font-medium">تواصل مع فريق الدعم الفني</span>
          </p>
        </div>

        {/* Spacer for bottom padding */}
        <div className="h-8"></div>
      </div>
    </div>
  );
}