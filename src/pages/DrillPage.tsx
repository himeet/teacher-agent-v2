import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, Target, User, Clock, Zap, Send, X, MessageCircle, BookOpen } from 'lucide-react';

const scenes = [
  { id: 's1', name: '隐形矫正初诊接待', category: '初诊', difficulty: '中等', icon: '👋' },
  { id: 's2', name: '种植牙方案解读', category: '方案解读', difficulty: '困难', icon: '🦷' },
  { id: 's3', name: '价格异议处理', category: '客诉', difficulty: '困难', icon: '💰' },
  { id: 's4', name: '复诊患者跟进', category: '复诊', difficulty: '简单', icon: '📅' },
  { id: 's5', name: '未成交客户回访', category: '未成交追踪', difficulty: '中等', icon: '📞' },
  { id: 's6', name: '老客户激活', category: '老客户激活', difficulty: '简单', icon: '⭐' },
];

const drillMessages = [
  { role: 'patient' as const, content: '你好，我想了解一下隐形矫正，但是听说挺贵的？' },
  { role: 'patient' as const, content: '我朋友在其他地方做的才一万多，你们这边怎么要两万多？' },
  { role: 'patient' as const, content: '那这个矫正需要多长时间啊？我工作比较忙，不想老往医院跑。' },
];

export default function DrillPage() {
  const { goBack, user, showToast } = useApp();
  const [step, setStep] = useState<'select' | 'config' | 'drill' | 'report'>('select');
  const [selectedScene, setSelectedScene] = useState<typeof scenes[0] | null>(null);
  const [role, setRole] = useState<'医生' | '现场咨询' | '客服' | '网电咨询'>('现场咨询');
  type DrillMsg = { role: 'patient' | 'user'; content: string };
  const [messages, setMessages] = useState<DrillMsg[]>([]);
  const [input, setInput] = useState('');
  const [drillScore, setDrillScore] = useState(0);

  const handleStartDrill = () => {
    if ((user.creditBalance || 0) < 100) {
      showToast('积分不足，请充值', 'error');
      return;
    }
    setStep('drill');
    setMessages([{ role: 'patient', content: drillMessages[0].content }]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: DrillMsg = { role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    // Simulate patient response
    setTimeout(() => {
      const patientCount = messages.filter(m => m.role === 'patient').length;
      const nextIdx = patientCount;
      if (nextIdx < drillMessages.length) {
        setMessages(prev => [...prev, { role: 'patient', content: drillMessages[nextIdx].content }]);
      } else {
        // End drill
        setTimeout(() => {
          setDrillScore(82);
          setStep('report');
        }, 1000);
      }
    }, 1500);
  };

  if (step === 'report') {
    const dimensions = [
      { name: '沟通逻辑', score: 88 },
      { name: '专业度', score: 85 },
      { name: '成交导向', score: 76 },
      { name: '情绪管理', score: 90 },
      { name: '需求挖掘', score: 72 },
    ];

    return (
      <div className="min-h-full bg-[#F4F6F8]">
        <div className="sticky top-0 bg-white z-10 flex items-center px-4 py-3 border-b border-gray-100">
          <button onClick={goBack} className="w-8 h-8 flex items-center justify-center -ml-2">
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-base font-semibold text-gray-800">对练报告</span>
          </h1>
        </div>

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <p className="text-4xl font-bold text-gray-800">{drillScore}</p>
            <p className="text-sm text-gray-500 mt-1">综合评分</p>
            <div className="flex justify-center gap-4 mt-4">
              {dimensions.map(d => (
                <div key={d.name} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-[#E8EFFD] flex items-center justify-center mx-auto mb-1">
                    <span className="text-xs font-bold text-[#2D5AF5]">{d.score}</span>
                  </div>
                  <p className="text-[10px] text-gray-500">{d.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="text-sm font-semibold text-gray-800 mb-3">话术优化建议</h4>
            <div className="space-y-2">
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="text-xs text-red-600 line-through">"这个很便宜的，效果很好的"</p>
                <p className="text-xs text-emerald-600 mt-1">→ "您之前了解的价格是多少呢？我们可以根据您的预算推荐合适的方案。"</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <p className="text-xs text-amber-700">建议：在回答价格问题前，先确认患者的真实预算范围和核心需求。</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="text-sm font-semibold text-gray-800 mb-3">推荐学习</h4>
            <div className="flex gap-3">
              <button className="flex-1 flex items-center gap-2 p-3 bg-[#E8EFFD] rounded-lg">
                <BookOpen size={16} className="text-[#2D5AF5]" />
                <span className="text-xs text-[#2D5AF5]">价格异议处理课程</span>
              </button>
              <button className="flex-1 flex items-center gap-2 p-3 bg-emerald-50 rounded-lg">
                <MessageCircle size={16} className="text-emerald-500" />
                <span className="text-xs text-emerald-600">相关问答</span>
              </button>
            </div>
          </div>

          <button
            onClick={goBack}
            className="w-full bg-[#2D5AF5] text-white py-3.5 rounded-xl text-sm font-semibold"
          >
            完成
          </button>
        </div>
      </div>
    );
  }

  if (step === 'drill') {
    return (
      <div className="h-full flex flex-col bg-[#F4F6F8]">
        <div className="shrink-0 bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100">
          <button onClick={() => setStep('select')}>
            <X size={20} className="text-gray-600" />
          </button>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-800">{selectedScene?.name}</p>
            <p className="text-[10px] text-gray-500">{role}角色</p>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock size={12} />
            <span>不限时</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'patient' && (
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-2 shrink-0 self-start">
                  <User size={14} className="text-amber-600" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                msg.role === 'user'
                  ? 'bg-[#2D5AF5] text-white rounded-br-md'
                  : 'bg-white text-gray-800 rounded-bl-md shadow-sm'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        <div className="shrink-0 bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="输入回复..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className={`w-9 h-9 rounded-full flex items-center justify-center ${
              input.trim() ? 'bg-[#2D5AF5] text-white' : 'bg-gray-200 text-gray-400'
            }`}
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    );
  }

  if (step === 'config') {
    return (
      <div className="min-h-full bg-[#F4F6F8]">
        <div className="sticky top-0 bg-white z-10 flex items-center px-4 py-3 border-b border-gray-100">
          <button onClick={() => setStep('select')} className="w-8 h-8 flex items-center justify-center -ml-2">
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-base font-semibold text-gray-800">角色设定</span>
          </h1>
        </div>

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">您的角色</h3>
            <div className="grid grid-cols-2 gap-2">
              {(['医生', '现场咨询', '客服', '网电咨询'] as const).map(r => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`py-2.5 rounded-xl text-sm transition-all ${
                    role === r ? 'bg-[#2D5AF5] text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">AI患者设定</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">患者画像</label>
                <select className="w-full px-3 py-2 bg-gray-50 rounded-lg text-sm border border-gray-200">
                  <option>28岁女性 · 牙齿不齐 · 关注美观</option>
                  <option>35岁男性 · 缺牙 · 关注功能</option>
                  <option>16岁学生 · 家长陪同 · 关注价格</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">复杂程度</label>
                <div className="flex gap-2">
                  {['简单', '中等', '困难'].map(d => (
                    <button key={d} className="flex-1 py-2 bg-gray-50 rounded-lg text-xs text-gray-600 hover:bg-[#E8EFFD] hover:text-[#2D5AF5]">
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600">消耗积分</span>
              <span className="text-sm font-bold text-[#2D5AF5]">100 积分</span>
            </div>
            <button
              onClick={handleStartDrill}
              className="w-full bg-[#2D5AF5] text-white py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Zap size={16} />
              开始对练
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Scene selection
  return (
    <div className="min-h-full bg-[#F4F6F8]">
      <div className="sticky top-0 bg-white z-10 flex items-center px-4 py-3 border-b border-gray-100">
        <button onClick={goBack} className="w-8 h-8 flex items-center justify-center -ml-2">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-base font-semibold text-gray-800">情景对练</span>
        </h1>
      </div>

      <div className="p-4">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
          {['全部', '初诊', '复诊', '方案解读', '客诉', '未成交追踪', '老客户激活'].map(cat => (
            <button
              key={cat}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs transition-all ${
                cat === '全部' ? 'bg-[#2D5AF5] text-white' : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Scene Cards */}
        <div className="space-y-3">
          {scenes.map(scene => (
            <button
              key={scene.id}
              onClick={() => { setSelectedScene(scene); setStep('config'); }}
              className="w-full bg-white rounded-xl p-4 shadow-sm text-left flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-[#E8EFFD] rounded-xl flex items-center justify-center text-xl">
                <Target size={20} className="text-[#2D5AF5]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{scene.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{scene.category}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                    scene.difficulty === '简单' ? 'bg-emerald-50 text-emerald-600' :
                    scene.difficulty === '中等' ? 'bg-amber-50 text-amber-600' :
                    'bg-red-50 text-red-500'
                  }`}>
                    {scene.difficulty}
                  </span>
                </div>
              </div>
              <ArrowLeft size={16} className="text-gray-300 rotate-180" />
            </button>
          ))}
        </div>

        {/* Custom Scene */}
        <button className="w-full mt-4 bg-white rounded-xl p-4 shadow-sm border-2 border-dashed border-gray-200 text-center">
          <p className="text-sm text-gray-500">自定义场景（高级功能）</p>
          <p className="text-xs text-gray-400 mt-0.5">消耗 150 积分</p>
        </button>
      </div>
    </div>
  );
}
