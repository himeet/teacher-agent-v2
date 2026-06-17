import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, ChatMessage, CreditTransaction, Course } from '@/data/mockData';
import { mockUser, initialChatMessages, creditTransactions as initialTransactions, courses as initialCourses, abilityScores } from '@/data/mockData';

export type FrontTab = 'home' | 'chat' | 'learn' | 'me';
export type FrontPage = FrontTab | 'generateCourse' | 'examCenter' | 'examDetail' | 'credits' | 'instructors' | 'drill' | 'courseDetail';
export type AdminPage = 'dashboard' | 'members' | 'plans' | 'courses' | 'instructors' | 'analytics' | 'settings';
export type AppMode = 'front' | 'admin';

interface AppState {
  mode: AppMode;
  user: User;
  activeTab: FrontTab;
  currentPage: FrontPage | AdminPage;
  prevPage: FrontPage | AdminPage | null;
  chatMessages: ChatMessage[];
  creditTransactions: CreditTransaction[];
  courses: Course[];
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  isAiTyping: boolean;
  selectedExamId: string | null;
  selectedCourseId: string | null;
  abilityScores: typeof abilityScores;
}

interface AppContextType extends AppState {
  navigate: (page: FrontPage | AdminPage) => void;
  goBack: () => void;
  setMode: (mode: AppMode) => void;
  setActiveTab: (tab: FrontTab) => void;
  sendChatMessage: (content: string) => void;
  addCreditTransaction: (tx: CreditTransaction) => void;
  updateUser: (updates: Partial<User>) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  setIsAiTyping: (v: boolean) => void;
  updateCourseProgress: (courseId: string, progress: number) => void;
  setSelectedExamId: (id: string | null) => void;
  setSelectedCourseId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function useApp(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

// Detect initial mode from URL
const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
const isAdminMode = urlParams?.get('mode') === 'admin';
const initialMode: AppMode = isAdminMode ? 'admin' : 'front';
const initialPage: FrontPage | AdminPage = isAdminMode ? 'dashboard' : 'home';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<AppMode>(initialMode);
  const [user, setUser] = useState<User>(mockUser);
  const [activeTab, setActiveTab] = useState<FrontTab>('home');
  const [currentPage, setCurrentPage] = useState<FrontPage | AdminPage>(initialPage);
  const [prevPage, setPrevPage] = useState<FrontPage | AdminPage | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [creditTransactions, setCreditTransactions] = useState<CreditTransaction[]>(initialTransactions);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const navigate = useCallback((page: FrontPage | AdminPage) => {
    setPrevPage(currentPage);
    setCurrentPage(page);
    if (mode === 'front') {
      const tabPages: FrontPage[] = ['home', 'chat', 'learn', 'me'];
      if (tabPages.includes(page as FrontPage)) {
        setActiveTab(page as FrontTab);
      }
    }
    window.scrollTo(0, 0);
  }, [currentPage, mode]);

  const goBack = useCallback(() => {
    if (prevPage) {
      setCurrentPage(prevPage);
      setPrevPage(null);
    } else {
      setCurrentPage(mode === 'front' ? activeTab : 'dashboard');
    }
    window.scrollTo(0, 0);
  }, [prevPage, activeTab, mode]);

  const setMode = useCallback((m: AppMode) => {
    setModeState(m);
    setCurrentPage(m === 'front' ? 'home' : 'dashboard');
    setPrevPage(null);
    window.scrollTo(0, 0);
  }, []);

  const sendChatMessage = useCallback((content: string) => {
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toLocaleString('zh-CN'),
    };
    setChatMessages(prev => [...prev, userMsg]);
    setIsAiTyping(true);

    // Simulate AI response after delay
    setTimeout(() => {
      const aiResponses: Record<string, string> = {
        '患者说隐形矫正太贵了': '遇到价格异议时，千万不要直接反驳或者说"不贵"。我建议采用"先认同、再转化"的策略：\n\n1. **认同感受**："我理解您的考虑，矫正确实是一笔不小的投入。"\n2. **价值重塑**："不过您想一下，这一口整齐的牙齿会陪伴您几十年，平均每天才几块钱..."\n3. **对比引导**："您之前了解过的矫正方案报价大概是多少呢？"\n\n关键是通过提问了解患者的真实预算和顾虑点，而不是硬推。',
        '患者说太贵了怎么回复': '价格异议处理三步法：\n\n1. **认同感受**："我完全理解，矫正确实需要一定的投入"\n2. **转化焦点**："不过我们可以换个角度想，这一口整齐的牙齿会陪伴您几十年..."\n3. **提问引导**："您之前了解的价格大概是多少呢？是什么让您觉得有差异？"\n\n切忌直接说"不贵"或立即降价，这会降低专业感和价值感。',
        '如何挖掘患者真实需求': '需求挖掘的SPIN技巧：\n\n**S - 背景问题**："您对自己牙齿最不满意的是哪方面？"\n**P - 难点问题**："这个问题对您的日常生活有什么影响吗？"\n**I - 暗示问题**："如果这个问题一直不解决，长期来看会有什么后果？"\n**N - 需求-效益问题**："如果矫正后牙齿变整齐了，对您的工作/社交会有什么帮助？"\n\n通过层层递进的提问，让患者自己意识到矫正的必要性。',
      };

      let response = '这是一个很好的问题！基于《成交策略》课程的内容，我建议您：\n\n首先，要建立共情和信任，让患者感受到您是真心为他解决问题，而不是只想成交。\n\n其次，多用提问代替陈述，通过开放式问题引导患者表达真实想法。\n\n最后，记住"没有锁定的异议，就没有成交"——一定要确认并锁定患者的核心顾虑，然后针对性解决。\n\n您还想了解哪个方面的技巧呢？';

      for (const [key, val] of Object.entries(aiResponses)) {
        if (content.includes(key) || key.includes(content.slice(0, 6))) {
          response = val;
          break;
        }
      }

      const aiMsg: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'ai',
        content: response,
        timestamp: new Date().toLocaleString('zh-CN'),
        metadata: { source: '《成交策略》相关课程' },
      };
      setChatMessages(prev => [...prev, aiMsg]);
      setIsAiTyping(false);
    }, 1500);
  }, []);

  const addCreditTransaction = useCallback((tx: CreditTransaction) => {
    setCreditTransactions(prev => [tx, ...prev]);
    setUser(prev => ({
      ...prev,
      creditBalance: tx.balance,
    }));
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updates }));
  }, []);

  const updateCourseProgress = useCallback((courseId: string, progress: number) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        const completedLessons = Math.round((progress / 100) * c.totalLessons);
        return {
          ...c,
          progress,
          completedLessons,
          status: progress === 100 ? 'completed' as const : 'in_progress' as const,
        };
      }
      return c;
    }));
  }, []);

  const value: AppContextType = {
    mode,
    user,
    activeTab,
    currentPage,
    prevPage,
    chatMessages,
    creditTransactions,
    courses,
    toast,
    isAiTyping,
    selectedExamId,
    selectedCourseId,
    abilityScores,
    navigate,
    goBack,
    setMode,
    setActiveTab,
    sendChatMessage,
    addCreditTransaction,
    updateUser,
    showToast,
    setIsAiTyping,
    updateCourseProgress,
    setSelectedExamId,
    setSelectedCourseId,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      {toast && (
        <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-xl text-sm font-medium shadow-lg transition-all ${
          toast.type === 'success' ? 'bg-emerald-500 text-white' :
          toast.type === 'error' ? 'bg-red-500 text-white' :
          'bg-[#2D5AF5] text-white'
        }`}>
          {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}
