import { ArrowRight, FileText } from 'lucide-react';

interface TermsConditionsProps {
  onBack: () => void;
}

export function TermsConditions({ onBack }: TermsConditionsProps) {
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
          <h1 className="text-white font-bold text-2xl">الشروط والأحكام</h1>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/40">
            <FileText className="w-10 h-10 text-white" strokeWidth={2} />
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
            <h2 className="text-white font-bold text-xl mb-3">مرحباً بك في SABLE DOR</h2>
            <p className="text-purple-300 leading-relaxed">
              باستخدامك لتطبيق SABLE DOR ALGERIE، فإنك توافق على الالتزام بهذه الشروط والأحكام. يرجى قراءتها بعناية قبل استخدام خدماتنا.
            </p>
          </div>

          {/* Acceptance of Terms */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">1. قبول الشروط</h2>
            <p className="text-purple-300 leading-relaxed">
              بالدخول إلى التطبيق واستخدامه، فإنك تقر بأنك قرأت وفهمت ووافقت على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يجب عليك عدم استخدام التطبيق.
            </p>
          </div>

          {/* Service Description */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">2. وصف الخدمة</h2>
            <p className="text-purple-300 leading-relaxed mb-3">
              يوفر SABLE DOR الخدمات التالية:
            </p>
            <ul className="space-y-3 text-purple-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed">اختبار سرعة الإنترنت (Download, Upload, Ping)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed">حلول ونصائح لتحسين جودة الاتصال</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed">سجل تاريخي لنتائج الاختبارات</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">•</span>
                <span className="leading-relaxed">خدمات دعم فني متخصصة</span>
              </li>
            </ul>
          </div>

          {/* User Responsibilities */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">3. مسؤوليات المستخدم</h2>
            <p className="text-purple-300 leading-relaxed mb-3">أنت توافق على:</p>
            <ul className="space-y-3 text-purple-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">تقديم معلومات دقيقة وصحيحة عند التسجيل</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">الحفاظ على سرية كلمة المرور الخاصة بك</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">عدم استخدام التطبيق لأغراض غير قانونية</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">عدم محاولة اختراق أو إتلاف التطبيق</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">✓</span>
                <span className="leading-relaxed">احترام حقوق الملكية الفكرية</span>
              </li>
            </ul>
          </div>

          {/* Accuracy of Results */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">4. دقة النتائج</h2>
            <p className="text-purple-300 leading-relaxed">
              نبذل قصارى جهدنا لتوفير نتائج دقيقة لاختبار السرعة. ومع ذلك، قد تتأثر النتائج بعوامل خارجة عن سيطرتنا مثل ازدحام الشبكة، جودة الأجهزة، والظروف البيئية. نحن <strong className="text-white">لا نضمن</strong> دقة مطلقة بنسبة 100%.
            </p>
          </div>

          {/* Prohibited Activities */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">5. الأنشطة المحظورة</h2>
            <p className="text-purple-300 leading-relaxed mb-3">يُحظر عليك:</p>
            <ul className="space-y-3 text-purple-300">
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span className="leading-relaxed">استخدام برامج آلية أو روبوتات للوصول إلى التطبيق</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span className="leading-relaxed">إجراء اختبارات مفرطة قد تؤثر على أداء الخدمة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span className="leading-relaxed">نسخ أو توزيع محتوى التطبيق دون إذن</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span className="leading-relaxed">انتحال شخصية مستخدم آخر</span>
              </li>
            </ul>
          </div>

          {/* Intellectual Property */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">6. حقوق الملكية الفكرية</h2>
            <p className="text-purple-300 leading-relaxed">
              جميع المحتويات والمواد المتاحة في التطبيق، بما في ذلك النصوص والرسومات والشعارات والأيقونات والصور، هي ملك لـ SABLE DOR ALGERIE ومحمية بموجب قوانين حقوق النشر والملكية الفكرية.
            </p>
          </div>

          {/* Limitation of Liability */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">7. إخلاء المسؤولية</h2>
            <p className="text-purple-300 leading-relaxed">
              يتم توفير التطبيق "كما هو" و"حسب التوفر". نحن لا نتحمل المسؤولية عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام التطبيق أو عدم القدرة على استخدامه. هذا يشمل، على سبيل المثال لا الحصر، فقدان البيانات أو الأرباح.
            </p>
          </div>

          {/* Service Modifications */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">8. تعديل الخدمة</h2>
            <p className="text-purple-300 leading-relaxed">
              نحتفظ بالحق في تعديل أو إيقاف الخدمة (أو أي جزء منها) مؤقتاً أو بشكل دائم، مع أو بدون إشعار مسبق. لن نكون مسؤولين تجاهك أو تجاه أي طرف ثالث عن أي تعديل أو تعليق أو إيقاف للخدمة.
            </p>
          </div>

          {/* Termination */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">9. إنهاء الحساب</h2>
            <p className="text-purple-300 leading-relaxed">
              نحتفظ بالحق في تعليق و إنهاء حسابك فوراً، دون إشعار مسبق، في حالة انتهاكك لهذه الشروط أو إذا اعتقدنا أن أفعالك قد تضر بالتطبيق أو مستخدمين آخرين.
            </p>
          </div>

          {/* Governing Law */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">10. القانون الساري</h2>
            <p className="text-purple-300 leading-relaxed">
              تخضع هذه الشروط والأحكام لقوانين الجمهورية الجزائرية الديمقراطية الشعبية وتفسر وفق��ً لها. أي نزاع ينشأ عن أو يتعلق بهذه الشروط سيكون خاضعاً للاختصاص القضائي الحصري للمحاكم الجزائرية.
            </p>
          </div>

          {/* Changes to Terms */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">11. تعديل الشروط</h2>
            <p className="text-purple-300 leading-relaxed">
              نحتفظ بالحق في تحديث هذه الشروط والأحكام في أي وقت. سيتم نشر التغييرات على هذه الصفحة مع تاريخ "آخر تحديث". استمرارك في استخدام التطبيق بعد التغييرات يعني قبولك للشروط المحدثة.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-3">12. تواصل معنا</h2>
            <p className="text-purple-300 leading-relaxed mb-3">
              إذا كان لديك أي أسئلة حول هذه الشروط والأحكام:
            </p>
            <div className="space-y-2">
              <p className="text-purple-400">📧 terms@sabledoralgerie.site</p>
              <p className="text-purple-400">📞 +213 555 123 456</p>
              <p className="text-purple-400">📍 الجزائر العاصمة، الجزائر</p>
            </div>
          </div>

          {/* Footer Note */}
          <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-4">
            <p className="text-blue-300 text-sm text-center leading-relaxed">
              ⚖️ باستخدامك لـ SABLE DOR، فإنك تقر بأنك قرأت هذه الشروط وفهمتها ووافقت عليها.
            </p>
          </div>
        </div>

        {/* Spacer for bottom padding */}
        <div className="h-8"></div>
      </div>
    </div>
  );
}