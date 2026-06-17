import { useApp } from '@/context/AppContext';
import { Home, MessageCircle, BookOpen, User } from 'lucide-react';

const tabs = [
  { key: 'home' as const, label: '首页', Icon: Home },
  { key: 'chat' as const, label: '咨询', Icon: MessageCircle },
  { key: 'learn' as const, label: '学习', Icon: BookOpen },
  { key: 'me' as const, label: '我的', Icon: User },
];

export default function BottomTab() {
  const { activeTab, navigate } = useApp();

  return (
    <nav className="shrink-0 h-16 bg-white border-t border-gray-100 z-50 flex items-center justify-around select-none">
      {tabs.map(t => {
        const isActive = activeTab === t.key;
        return (
          <button
            key={t.key}
            onClick={() => navigate(t.key)}
            className="flex flex-col items-center justify-center gap-0.5 w-16 h-full relative"
          >
            <div className={`relative ${isActive ? 'text-[#2D5AF5]' : 'text-gray-400'}`}>
              <t.Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && (
                <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-[#2D5AF5] rounded-full" />
              )}
            </div>
            <span className={`text-[10px] ${isActive ? 'text-[#2D5AF5] font-semibold' : 'text-gray-400'}`}>
              {t.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
