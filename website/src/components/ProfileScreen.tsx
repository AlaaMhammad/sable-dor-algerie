import { User, Mail, Phone, MapPin, Settings, Bell, Lock, HelpCircle, LogOut, Shield, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';
import profileImage from 'figma:asset/d3c7a892389691a10e4f32c5b3d1e5bb33c59e73.png';

interface ProfileScreenProps {
  onNavigate: (screen: 'privacy' | 'terms' | 'help' | 'edit') => void;
  onLogout?: () => void;
}

export function ProfileScreen({ onNavigate, onLogout }: ProfileScreenProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const userData = {
    name: 'صهيب جمال',
    email: 'demo@sabledoralgerie.site',
    phone: '+213 555 123 456',
    location: 'الجزائر العاصمة، الجزائر',
    memberSince: 'فبراير 2024'
  };

  const stats = [
    { label: 'اختبارات', value: '24', color: 'from-purple-500 to-purple-600' },
    { label: 'متوسط السرعة', value: '75 Mbps', color: 'from-blue-500 to-blue-600' },
    { label: 'أفضل نتيجة', value: '95 Mbps', color: 'from-green-500 to-green-600' }
  ];

  const menuItems = [
    { icon: Edit2, title: 'تعديل الحساب', subtitle: 'تحديث معلوماتك', color: 'from-indigo-500 to-purple-600', action: 'edit' },
    { icon: Shield, title: 'سياسة الخصوصية', subtitle: 'حماية بياناتك', color: 'from-green-500 to-green-600', action: 'privacy' },
    { icon: Lock, title: 'الشروط والأحكام', subtitle: 'اتفاقية الاستخدام', color: 'from-cyan-500 to-teal-600', action: 'terms' },
    { icon: HelpCircle, title: 'المساعدة والدعم', subtitle: 'نحن هنا لمساعدتك', color: 'from-orange-500 to-red-500', action: 'help' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1A1338] to-[#0F0B1F] pb-32" dir="rtl">
      {/* Header Banner */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-purple-900"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      {/* Profile Card - Overlapping */}
      <div className="px-6 -mt-20 relative z-10">
        <div className="bg-gradient-to-br from-purple-900/60 to-blue-900/60 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-6 shadow-2xl">
          <div className="flex items-center gap-4 mb-4">
            {/* Avatar */}
            <div className="relative">
              <img 
                src={profileImage}
                alt="صهيب جمال"
                className="w-20 h-20 rounded-full object-cover shadow-lg border-4 border-white/10"
              />
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full border-4 border-purple-900 flex items-center justify-center">
                <span className="text-xs text-white">✓</span>
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-white font-bold text-2xl mb-1">{userData.name}</h2>
              <p className="text-purple-300 text-sm font-light">عضو منذ {userData.memberSince}</p>
            </div>

            {/* Edit Button */}
            <button
              onClick={() => onNavigate('edit')}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <Edit2 className="w-5 h-5 text-purple-300" strokeWidth={1.5} />
            </button>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-purple-200">
              <Mail className="w-5 h-5 text-purple-400" strokeWidth={1.5} />
              <span className="text-sm" dir="ltr">{userData.email}</span>
            </div>
            <div className="flex items-center gap-3 text-purple-200">
              <Phone className="w-5 h-5 text-blue-400" strokeWidth={1.5} />
              <span className="text-sm" dir="ltr">{userData.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-purple-200">
              <MapPin className="w-5 h-5 text-green-400" strokeWidth={1.5} />
              <span className="text-sm">{userData.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 mt-6">
        <h2 className="text-white font-bold text-lg mb-4">إحصائياتك</h2>
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-4"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                <span className="text-white text-lg font-bold">{index + 1}</span>
              </div>
              <p className="text-white font-bold text-center mb-1">{stat.value}</p>
              <p className="text-purple-300 text-xs text-center font-light">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 mt-8">
        <h2 className="text-white font-bold text-lg mb-4">الإعدادات</h2>
        <div className="space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                className="w-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5 hover:border-purple-500/40 transition-all"
                onClick={() => {
                  if (item.action === 'privacy') {
                    onNavigate('privacy');
                  } else if (item.action === 'terms') {
                    onNavigate('terms');
                  } else if (item.action === 'help') {
                    onNavigate('help');
                  } else if (item.action === 'edit') {
                    onNavigate('edit');
                  }
                }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="text-white font-medium mb-1">{item.title}</h3>
                    <p className="text-purple-300 text-sm font-light">{item.subtitle}</p>
                  </div>
                  <span className="text-purple-400">←</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* App Info */}
      <div className="px-6 mt-6">
        <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-3">حول التطبيق</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-purple-300 font-light">الإصدار</span>
              <span className="text-white font-medium">1.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-purple-300 font-light">المطور</span>
              <span className="text-white font-medium">SABLE DOR ALGERIE</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-purple-300 font-light">آخر تحديث</span>
              <span className="text-white font-medium">فبراير 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-6 mt-6">
        <button 
          onClick={onLogout}
          className="w-full bg-gradient-to-r from-red-900/30 to-rose-900/30 backdrop-blur-sm border border-red-500/30 rounded-2xl py-4 text-white font-medium hover:border-red-500/50 transition-all flex items-center justify-center gap-3"
        >
          <LogOut className="w-5 h-5" strokeWidth={1.5} />
          <span>تسجيل الخروج</span>
        </button>
      </div>

      {/* Delete Account Button */}
      <div className="px-6 mt-4">
        <button 
          onClick={() => setShowDeleteModal(true)}
          className="w-full bg-gradient-to-r from-red-600/20 to-rose-600/20 backdrop-blur-sm border border-red-500/40 rounded-2xl py-4 text-red-400 font-medium hover:border-red-500/60 hover:bg-red-600/30 transition-all flex items-center justify-center gap-3"
        >
          <Trash2 className="w-5 h-5" strokeWidth={1.5} />
          <span>حذف الحساب</span>
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)}>
          <div 
            className="w-full max-w-[380px] bg-gradient-to-br from-[#1A1338] to-[#0F0B1F] border border-red-500/30 rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
              <Trash2 className="w-8 h-8 text-red-400" strokeWidth={1.5} />
            </div>

            {/* Title */}
            <h3 className="text-white font-bold text-2xl text-center mb-2">
              تأكيد حذف الحساب
            </h3>

            {/* Description */}
            <p className="text-purple-300 text-center text-sm font-light mb-6 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف حسابك؟ سيتم حذف جميع بياناتك بشكل دائم ولن تتمكن من استعادتها.
            </p>

            {/* Warning Box */}
            <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 mb-6">
              <p className="text-red-400 text-sm text-center font-medium">
                ⚠️ هذا الإجراء لا يمكن التراجع عنه
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium py-3 rounded-2xl hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                إلغاء
              </button>
              <button
                onClick={() => {
                  // Handle delete account logic here
                  setShowDeleteModal(false);
                  alert('تم حذف الحساب');
                }}
                className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 text-white font-medium py-3 rounded-2xl hover:shadow-lg hover:shadow-red-500/30 transition-all"
              >
                حذف الحساب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}