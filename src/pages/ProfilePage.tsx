import { useApp } from '@/context/AppContext';
import { ChevronRight, Star, Users, Settings, HelpCircle, Headphones, LogOut, Shield } from 'lucide-react';

export default function ProfilePage() {
  const { user, navigate, setMode } = useApp();

  const dataCards = [
    { label: '剩余积分', value: user.creditBalance?.toLocaleString() || '0', unit: '', page: 'credits' as const },
    { label: '咨询次数', value: String(user.consultCount), unit: '次' },
    { label: '学习时长', value: String(user.studyHours), unit: '小时' },
    { label: '平均分', value: String(user.avgScore), unit: '分' },
  ];

  const menuItems = [
    { icon: Star, label: '我的导师', page: 'instructors' as const, desc: '管理AI讲师' },
    { icon: Users, label: '企业后台', desc: '管理学员与培训', adminOnly: true },
    { icon: Settings, label: '设置', desc: '通知/隐私/账号' },
    { icon: HelpCircle, label: '帮助中心', desc: '使用指南' },
    { icon: Headphones, label: '联系客服', desc: '在线支持' },
  ];

  return (
    <div className="min-h-full bg-[#F4F6F8]">
      {/* Profile Card */}
      <div className="bg-[#2D5AF5] px-5 pt-6 pb-8">
        <div className="flex items-center gap-4">
          <img src={user.avatar} alt="avatar" className="w-16 h-16 rounded-full border-3 border-white/30 object-cover" />
          <div className="flex-1">
            <p className="text-white font-semibold text-lg">{user.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">
                {user.role === 'enterprise_admin' ? '企业管理员' : user.role === 'enterprise_member' ? '企业员工' : '个人用户'}
              </span>
              {user.enterpriseName && (
                <span className="text-xs text-white/70">{user.enterpriseName}</span>
              )}
            </div>
          </div>
        </div>
        <div className="mt-4 bg-white/15 backdrop-blur rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-white/70" />
            <span className="text-xs text-white/70">会员有效期至 {user.membershipExpiry}</span>
          </div>
          <span className="text-xs text-white/90 bg-white/20 px-2 py-0.5 rounded-full">
            {user.membership === 'enterprise' ? '企业版' : user.membership === 'yearly' ? '年卡' : user.membership === 'monthly' ? '月卡' : '未开通'}
          </span>
        </div>
      </div>

      {/* Data Cards */}
      <div className="mx-4 -mt-4 grid grid-cols-4 gap-2">
        {dataCards.map(card => (
          <button
            key={card.label}
            onClick={() => card.page && navigate(card.page)}
            className="bg-white rounded-xl p-3 shadow-sm text-center"
          >
            <p className="text-base font-bold text-gray-800">{card.value}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">{card.label}{card.unit}</p>
          </button>
        ))}
      </div>

      {/* Menu */}
      <div className="mx-4 mt-4 bg-white rounded-xl shadow-sm divide-y divide-gray-50">
        {menuItems.map((item, i) => {
          if (item.adminOnly && user.role !== 'enterprise_admin') return null;
          return (
            <button
              key={i}
              onClick={() => {
                if (item.label === '企业后台') {
                  setMode('admin');
                } else if (item.page) {
                  navigate(item.page);
                }
              }}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
            >
              <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                <item.icon size={16} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          );
        })}
        <button className="w-full flex items-center gap-3 px-4 py-3.5 text-left">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
            <LogOut size={16} className="text-red-400" />
          </div>
          <span className="text-sm text-red-400">退出登录</span>
        </button>
      </div>

      {/* Version */}
      <p className="text-center text-xs text-gray-400 mt-6 mb-4">齿科AI培训平台 v1.0.0</p>
    </div>
  );
}
