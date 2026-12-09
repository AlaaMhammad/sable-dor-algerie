import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import logo from 'figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png';

interface LoginProps {
  onLogin: () => void;
  onNavigateToSignup: () => void;
  onNavigateToForgotPassword: () => void;
  onBackToWebsite?: () => void;
}

export function Login({ onLogin, onNavigateToSignup, onNavigateToForgotPassword, onBackToWebsite }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] flex items-center justify-center px-6" dir="rtl">
      {/* Back to Website Button */}
      {onBackToWebsite && (
        <button
          onClick={onBackToWebsite}
          className="fixed top-6 right-6 z-50 flex items-center gap-2 text-purple-300 hover:text-white transition-colors bg-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-full px-5 py-3 hover:border-purple-500/60"
        >
          <ArrowRight className="w-5 h-5" />
          <span className="font-medium">العودة للموقع</span>
        </button>
      )}

      <div className="w-full max-w-[400px]">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/40">
            <img src={logo} alt="Logo" className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-white font-bold text-3xl mb-2">SABLE DOR</h1>
          <p className="text-purple-300 font-light">مرحباً بعودتك</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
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

          {/* Password Field */}
          <div>
            <label className="text-white text-sm font-medium mb-2 block">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl py-4 pr-12 pl-12 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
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

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-5 h-5 rounded-lg bg-purple-900/30 border border-purple-500/30 checked:bg-gradient-to-br checked:from-purple-600 checked:to-blue-600 cursor-pointer"
              />
              <span className="text-purple-300 text-sm">تذكرني</span>
            </label>
            <button
              type="button"
              onClick={onNavigateToForgotPassword}
              className="text-purple-400 text-sm hover:text-purple-300 transition-colors"
            >
              نسيت كلمة المرور؟
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-2xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            تسجيل الدخول
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
          <span className="text-purple-400 text-sm">أو</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
        </div>

        {/* Signup Link */}
        <div className="text-center">
          <p className="text-purple-300 text-sm mb-2">ليس لديك حساب؟</p>
          <button
            onClick={onNavigateToSignup}
            className="text-purple-400 font-medium hover:text-purple-300 transition-colors"
          >
            إنشاء حساب جديد ←
          </button>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <p className="text-purple-400/60 text-xs">
            بتسجيل الدخول، أنت توافق على
            <br />
            <span className="text-purple-400 hover:text-purple-300 cursor-pointer">الشروط والأحكام</span>
            {' و '}
            <span className="text-purple-400 hover:text-purple-300 cursor-pointer">سياسة الخصوصية</span>
          </p>
        </div>
      </div>
    </div>
  );
}