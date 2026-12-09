import { ArrowRight, Shield } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
          <h1 className="text-white font-bold text-2xl">سياسة الخصوصية</h1>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/40">
            <Shield className="w-10 h-10 text-white" strokeWidth={2} />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Last Updated */}
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-4">
            <p className="text-purple-300 text-sm text-center">
              آخر تحديث: 2 مارس 2026
            </p>
          </div>

          {/* Introduction */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">مقدمة</h2>
            <p className="text-purple-300 leading-relaxed">
              في SABLE DOR ALGERIE، نحن ملتزمون بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك الشخصية عند استخدام تطبيقنا لاختبار سرعة الإنترنت.
            </p>
          </div>

          {/* Data Collection */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">البيانات التي نجمعها</h2>
            <ul className="space-y-3 text-purple-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed"><strong className="text-white">معلومات الحساب:</strong> الاسم، البريد الإلكتروني، رقم الهاتف</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed"><strong className="text-white">بيانات الاختبار:</strong> سرعة التحميل، سرعة الرفع، زمن الاستجابة (Ping)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed"><strong className="text-white">معلومات الجهاز:</strong> نوع الجهاز، نظام التشغيل، المتصفح</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed"><strong className="text-white">معلومات الموقع:</strong> الموقع الجغرافي التقريبي (اختياري)</span>
              </li>
            </ul>
          </div>

          {/* Data Usage */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">كيفية استخدام البيانات</h2>
            <ul className="space-y-3 text-purple-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">تحسين خدماتنا وتجربة المستخدم</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">تقديم تقارير دقيقة عن سرعة الإنترنت</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">التواصل معك بشأن التحديثات والخدمات</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">حماية تطبيقنا من الاستخدام غير المصرح به</span>
              </li>
            </ul>
          </div>

          {/* Data Security */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">حماية البيانات</h2>
            <p className="text-purple-300 leading-relaxed mb-3">
              نستخدم تدابير أمنية متقدمة لحماية بياناتك، بما في ذلك:
            </p>
            <ul className="space-y-3 text-purple-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">🔒</span>
                <span className="leading-relaxed">تشفير SSL/TLS لجميع عمليات نقل البيانات</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">🔒</span>
                <span className="leading-relaxed">تخزين آمن على خوادم محمية</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">🔒</span>
                <span className="leading-relaxed">الوصول المحدود للموظفين المصرح لهم فقط</span>
              </li>
            </ul>
          </div>

          {/* Data Sharing */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">مشاركة البيانات</h2>
            <p className="text-purple-300 leading-relaxed">
              نحن <strong className="text-white">لا نبيع أو نشارك</strong> معلوماتك الشخصية مع أطراف ثالثة لأغراض تسويقية. قد نشارك البيانات فقط في الحالات التالية:
            </p>
            <ul className="space-y-3 text-purple-300 mt-3">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed">عند الحصول على موافقتك الصريحة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed">للامتثال للمتطلبات القانونية</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed">لحماية حقوقنا وممتلكاتنا</span>
              </li>
            </ul>
          </div>

          {/* Your Rights */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">حقوقك</h2>
            <p className="text-purple-300 leading-relaxed mb-3">لديك الحق في:</p>
            <ul className="space-y-3 text-purple-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span className="leading-relaxed">الوصول إلى بياناتك الشخصية</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span className="leading-relaxed">تصحيح البيانات غير الدقيقة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span className="leading-relaxed">حذف بياناتك الشخصية</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span className="leading-relaxed">الاعتراض على معالجة بياناتك</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">→</span>
                <span className="leading-relaxed">نقل بياناتك إلى خدمة أخرى</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">تواصل معنا</h2>
            <p className="text-purple-300 leading-relaxed">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية، يمكنك التواصل معنا عبر:
            </p>
            <div className="mt-4 space-y-2">
              <p className="text-purple-400">📧 privacy@sabledoralgerie.site</p>
              <p className="text-purple-400">📞 +213 555 123 456</p>
            </div>
          </div>

          {/* Footer Note */}
          <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-4">
            <p className="text-blue-300 text-sm text-center leading-relaxed">
              💡 نحتفظ بالحق في تحديث سياسة الخصوصية هذه في أي وقت. سيتم إخطارك بأي تغييرات جوهرية.
            </p>
          </div>
        </div>

        {/* Spacer for bottom padding */}
        <div className="h-8"></div>
      </div>
    </div>
  );
}