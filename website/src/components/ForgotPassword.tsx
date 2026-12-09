import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

interface ForgotPasswordProps {
  onNavigateToLogin: () => void;
}

export function ForgotPassword({ onNavigateToLogin }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle forgot password logic
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] flex items-center justify-center px-6" dir="rtl">
        <div className="w-full max-w-[400px] text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-400" strokeWidth={1.5} />
          </div>

          {/* Success Message */}
          <h2 className="text-white font-bold text-2xl mb-3">تم الإرسال بنجاح!</h2>
          <p className="text-purple-300 font-light leading-relaxed mb-8">
            تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني
            <br />
            <span className="text-purple-400 font-medium" dir="ltr">{email}</span>
          </p>

          {/* Info Box */}
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5 mb-8 text-right">
            <p className="text-purple-300 text-sm leading-relaxed">
              💡 <span className="font-medium">ملاحظة:</span> إذا لم تجد الرسالة في صندوق الوارد، يرجى التحقق من مجلد البريد المزعج (Spam)
            </p>
          </div>

          {/* Back to Login */}
          <button
            onClick={onNavigateToLogin}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-2xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            العودة لتسجيل الدخول
          </button>

          {/* Resend Link */}
          <button
            onClick={() => setIsSubmitted(false)}
            className="mt-4 text-purple-400 text-sm hover:text-purple-300 transition-colors"
          >
            لم تستلم الرسالة؟ إعادة الإرسال
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] flex items-center justify-center px-6" dir="rtl">
      <div className="w-full max-w-[400px]">
        {/* Back Button */}
        <button
          onClick={onNavigateToLogin}
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          <span>رجوع</span>
        </button>

        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/40">
            <img src={logo} alt="Logo" className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-white font-bold text-3xl mb-2">نسيت كلمة المرور؟</h1>
          <p className="text-purple-300 font-light leading-relaxed">
            لا تقلق! أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Field */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl py-4 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                dir="ltr"
                required
              />
            </div>
          </div>

          {/* Info Message */}
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-4">
            <p className="text-purple-300 text-sm leading-relaxed">
              📧 سنرسل لك رسالة تحتوي على رابط آمن لإعادة تعيين كلمة المرور
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-2xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            إرسال رابط الاستعادة
          </button>
        </form>

        {/* Help Link */}
        <div className="mt-8 text-center">
          <p className="text-purple-300 text-sm mb-2">لا تتذكر بريدك الإلكتروني؟</p>
          <button
            className="text-purple-400 font-medium hover:text-purple-300 transition-colors text-sm"
          >
            تواصل مع الدعم الفني ←
          </button>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <p className="text-purple-400/60 text-xs">
            SABLE DOR ALGERIE © 2024
          </p>
        </div>
      </div>
    </div>
  );
}