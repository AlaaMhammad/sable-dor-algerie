import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User, Phone } from 'lucide-react';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

interface SignupProps {
  onSignup: () => void;
  onNavigateToLogin: () => void;
}

export function Signup({ onSignup, onNavigateToLogin }: SignupProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }
    if (!acceptTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }
    // Handle signup logic
    onSignup();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] py-10 px-6" dir="rtl">
      <div className="w-full max-w-[400px] mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-3 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/40">
            <img src={logo} alt="Logo" className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-white font-bold text-2xl mb-1">إنشاء حساب جديد</h1>
          <p className="text-purple-300 font-light text-sm">انضم إلى SABLE DOR</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">الاسم الكامل</label>
            <div className="relative">
              <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أدخل اسمك الكامل"
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl py-3.5 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                required
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@email.com"
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl py-3.5 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                dir="ltr"
                required
              />
            </div>
          </div>

          {/* Phone Field */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">رقم الهاتف</label>
            <div className="relative">
              <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+213 555 123 456"
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl py-3.5 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                dir="ltr"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl py-3.5 pr-12 pl-12 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-300 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password Field */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">تأكيد كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl py-3.5 pr-12 pl-12 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-300 transition-colors"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start gap-3 pt-2">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="w-5 h-5 mt-0.5 rounded-lg bg-purple-900/30 border border-purple-500/30 checked:bg-gradient-to-br checked:from-purple-600 checked:to-blue-600 cursor-pointer"
              required
            />
            <label className="text-purple-300 text-xs leading-relaxed">
              أوافق على{' '}
              <span className="text-purple-400 hover:text-purple-300 cursor-pointer font-medium">الشروط والأحكام</span>
              {' و '}
              <span className="text-purple-400 hover:text-purple-300 cursor-pointer font-medium">سياسة الخصوصية</span>
              {' الخاصة بـ SABLE DOR'}
            </label>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-2xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-[1.02] active:scale-[0.98] transition-all mt-6"
          >
            إنشاء الحساب
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
          <span className="text-purple-400 text-sm">أو</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
        </div>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-purple-300 text-sm mb-2">لديك حساب بالفعل؟</p>
          <button
            onClick={onNavigateToLogin}
            className="text-purple-400 font-medium hover:text-purple-300 transition-colors"
          >
            تسجيل الدخول ←
          </button>
        </div>
      </div>
    </div>
  );
}