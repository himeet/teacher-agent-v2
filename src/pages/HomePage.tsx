import { useApp } from '@/context/AppContext';
import { Sparkles, Trophy, Shield, Mic, MessageSquare } from 'lucide-react';

export default function HomePage() {
  const { user, navigate } = useApp();

  // Greeting based on time
  const hour = new Date().getHours();
  let greeting = '早上好';
  if (hour >= 12 && hour < 18) greeting = '下午好';
  if (hour >= 18) greeting = '晚上好';

  const quickEntries = [
    {
      icon: Sparkles,
      iconBg: 'bg-[#F0E6FF]',
      iconColor: 'text-[#8B5CF6]',
      title: '生成课程',
      desc: '老师懂你的薄弱点',
      page: 'generateCourse' as const,
    },
    {
      icon: Shield,
      iconBg: 'bg-[#DBEAFE]',
      iconColor: 'text-[#2563EB]',
      title: '情景对练',
      desc: '挑选客户标签开始',
      page: 'drill' as const,
    },
    {
      icon: Trophy,
      iconBg: 'bg-[#FEF3C7]',
      iconColor: 'text-[#D97706]',
      title: '我的考试',
      desc: '本月考卷已生成',
      page: 'examCenter' as const,
    },
    {
      icon: Mic,
      iconBg: 'bg-[#FEE2E2]',
      iconColor: 'text-[#DC2626]',
      title: '沟通策略',
      desc: '上传录音获取报告',
      page: undefined,
    },
  ];

  return (
    <div className="min-h-full bg-white pb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <div className="flex items-center gap-2.5">
          <img
            src={user.avatar}
            alt="avatar"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-100"
          />
          <span className="text-sm font-medium text-gray-800">{user.name}</span>
        </div>
        <button className="w-9 h-9 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2D5AF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2C7.5 2 4 5.5 4 10c0 2.5 1 4.5 2.5 6l-1.5 4 5-2c.5.1 1 .2 1.5.2" />
            <path d="M16 18c3.5 0 6-3.5 6-8s-3.5-8-8-8" />
            <path d="M12 14v-2" />
            <path d="M12 8h.01" />
            <path d="M9 16c-1.5 1.5-3 2-4.5 2" />
          </svg>
        </button>
      </div>

      {/* Greeting Section */}
      <div className="px-5 pt-4 pb-5">
        <h1 className="text-2xl font-bold text-[#2D5AF5] leading-snug">
          {greeting}，{user.name}同学。<br />
          今天我们从哪里开始？
        </h1>
        <button
          onClick={() => navigate('learn')}
          className="mt-4 inline-flex items-center gap-1 px-5 py-2.5 border border-[#2D5AF5]/30 text-[#2D5AF5] text-sm font-medium rounded-full hover:bg-[#E8EFFD] transition-all"
        >
          查看我的进度
        </button>
      </div>

      {/* Hero Card - Instructor CTA */}
      <div className="mx-5 mb-5">
        <button
          onClick={() => navigate('chat')}
          className="w-full relative rounded-2xl overflow-hidden shadow-lg active:scale-[0.98] transition-transform"
        >
          {/* Background Image */}
          <img
            src="/images/instructor_shen.jpg"
            alt="咨询沈老师"
            className="w-full h-72 object-cover object-center"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D5AF5]/90 via-[#2D5AF5]/30 to-transparent" />
          {/* Online Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-[10px] font-medium text-gray-700">ONLINE NOW</span>
          </div>
          {/* Chat Icon */}
          <div className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md">
            <MessageSquare size={16} className="text-[#2D5AF5]" />
          </div>
          {/* Text Content */}
          <div className="absolute bottom-4 left-4 text-left">
            <h2 className="text-lg font-bold text-white">咨询沈老师</h2>
            <p className="text-xs text-white/80 mt-0.5">针对您的弱项提供 1:1 指导</p>
          </div>
        </button>
      </div>

      {/* Quick Entry Grid - 2x2 */}
      <div className="mx-5 grid grid-cols-2 gap-3">
        {quickEntries.map((item) => (
          <button
            key={item.title}
            onClick={() => item.page && navigate(item.page)}
            className="bg-white border border-gray-100 rounded-2xl p-4 text-left shadow-sm hover:shadow-md hover:border-gray-200 active:scale-[0.97] transition-all"
          >
            <div className={`w-10 h-10 ${item.iconBg} rounded-xl flex items-center justify-center mb-3`}>
              <item.icon size={20} className={item.iconColor} />
            </div>
            <h3 className="text-sm font-semibold text-gray-800">{item.title}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
          </button>
        ))}
      </div>

      {/* Spacing at bottom */}
      <div className="h-4" />
    </div>
  );
}
