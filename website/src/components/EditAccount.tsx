import { ArrowRight, User, Mail, Phone, MapPin, Lock, Eye, EyeOff, Camera } from 'lucide-react';
import { useState } from 'react';
import profileImage from 'figma:asset/d3c7a892389691a10e4f32c5b3d1e5bb33c59e73.png';

interface EditAccountProps {
  onBack: () => void;
}

export function EditAccount({ onBack }: EditAccountProps) {
  const [formData, setFormData] = useState({
    name: 'صهيب جمال',
    email: 'demo@sabledoralgerie.site',
    phone: '+213 555 123 456',
    location: 'الجزائر العاصمة، الجزائر',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEditingPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        alert('كلمة المرور الجديدة غير متطابقة');
        return;
      }
      if (formData.newPassword.length < 6) {
        alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        return;
      }
    }
    
    // Handle save logic
    alert('تم حفظ التغييرات بنجاح!');
    onBack();
  };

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
          <h1 className="text-white font-bold text-2xl">تعديل الحساب</h1>
        </div>

        {/* Profile Picture Section */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-2xl shadow-purple-500/40">
              <img 
                src={profileImage} 
                alt="صهيب جمال" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg hover:scale-110 transition-all">
              <Camera className="w-5 h-5 text-white" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Personal Information Section */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <h2 className="text-white font-bold text-lg mb-4">المعلومات الشخصية</h2>
            
            {/* Name */}
            <div className="mb-4">
              <label className="text-white text-sm font-medium mb-2 block">الاسم الكامل</label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl py-3 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="text-white text-sm font-medium mb-2 block">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl py-3 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                  dir="ltr"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="text-white text-sm font-medium mb-2 block">رقم الهاتف</label>
              <div className="relative">
                <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl py-3 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                  dir="ltr"
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="text-white text-sm font-medium mb-2 block">الموقع</label>
              <div className="relative">
                <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl py-3 pr-12 pl-4 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                  required
                />
              </div>
            </div>
          </div>

          {/* Password Section */}
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-bold text-lg">تغيير كلمة المرور</h2>
              <button
                type="button"
                onClick={() => setIsEditingPassword(!isEditingPassword)}
                className="text-purple-400 text-sm hover:text-purple-300 transition-colors"
              >
                {isEditingPassword ? 'إلغاء' : 'تعديل'}
              </button>
            </div>

            {isEditingPassword && (
              <div className="space-y-4">
                {/* Current Password */}
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">كلمة المرور الحالية</label>
                  <div className="relative">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      value={formData.currentPassword}
                      onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                      placeholder="أدخل كلمة المرور الحالية"
                      className="w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl py-3 pr-12 pl-12 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                      required={isEditingPassword}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                      ) : (
                        <Eye className="w-5 h-5" strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">كلمة المرور الجديدة</label>
                  <div className="relative">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      value={formData.newPassword}
                      onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                      placeholder="أدخل كلمة المرور الجديدة"
                      className="w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl py-3 pr-12 pl-12 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                      required={isEditingPassword}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                      ) : (
                        <Eye className="w-5 h-5" strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm New Password */}
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">تأكيد كلمة المرور الجديدة</label>
                  <div className="relative">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" strokeWidth={1.5} />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      placeholder="أعد إدخال كلمة المرور الجديدة"
                      className="w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl py-3 pr-12 pl-12 text-white placeholder:text-purple-400/50 focus:outline-none focus:border-purple-500/60 transition-all"
                      required={isEditingPassword}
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

                {/* Password Requirements */}
                <div className="bg-blue-900/20 border border-blue-500/20 rounded-xl p-3">
                  <p className="text-blue-300 text-xs leading-relaxed">
                    💡 كلمة المرور يجب أن تحتوي على 6 أحرف على الأقل
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 text-purple-300 font-medium py-4 rounded-2xl hover:border-purple-500/50 hover:bg-purple-900/40 transition-all"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-2xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              حفظ التغييرات
            </button>
          </div>
        </form>

        {/* Info Note */}
        <div className="mt-6 bg-gradient-to-br from-amber-900/20 to-orange-900/20 backdrop-blur-sm border border-amber-500/20 rounded-2xl p-4">
          <p className="text-amber-300 text-sm text-center leading-relaxed">
            ⚠️ بعد تغيير البريد الإلكتروني أو كلمة المرور، سيتم تسجيل خروجك تلقائياً
          </p>
        </div>

        {/* Spacer for bottom padding */}
        <div className="h-8"></div>
      </div>
    </div>
  );
}