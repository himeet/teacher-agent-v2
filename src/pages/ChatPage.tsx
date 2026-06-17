import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Send, Loader2, Clock, BookOpen } from 'lucide-react';
import { quickQuestions } from '@/data/mockData';

export default function ChatPage() {
  const { chatMessages, isAiTyping, sendChatMessage } = useApp();
  const [input, setInput] = useState('');
  const [displayedTexts, setDisplayedTexts] = useState<Record<string, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages.length]);

  // Typewriter effect for AI messages
  useEffect(() => {
    chatMessages.forEach(msg => {
      if (msg.role === 'ai' && !displayedTexts[msg.id]) {
        const fullText = msg.content;
        let index = 0;
        const interval = setInterval(() => {
          index += 2;
          if (index >= fullText.length) {
            setDisplayedTexts(prev => ({ ...prev, [msg.id]: fullText }));
            clearInterval(interval);
          } else {
            setDisplayedTexts(prev => ({ ...prev, [msg.id]: fullText.slice(0, index) }));
          }
        }, 12);
        return () => clearInterval(interval);
      }
    });
  }, [chatMessages]);

  const handleSend = () => {
    if (!input.trim() || isAiTyping) return;
    sendChatMessage(input.trim());
    setInput('');
  };

  const handleQuickQuestion = (q: string) => {
    if (isAiTyping) return;
    sendChatMessage(q);
  };

  return (
    <div className="h-full flex flex-col bg-[#F4F6F8]">
      {/* Header */}
      <div className="shrink-0 bg-white px-4 py-3 flex items-center gap-3 border-b border-gray-100">
        <div className="relative">
          <img src="/images/instructor_shen.jpg" alt="沈羽婷" className="w-9 h-9 rounded-full object-cover" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-800">沈羽婷的AI分身</p>
          <p className="text-[10px] text-gray-500">基于《成交策略》课程训练</p>
        </div>
        <div className="text-xs text-gray-400 flex items-center gap-1">
          <Clock size={12} />
          <span>历史</span>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {chatMessages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'ai' && (
              <img src="/images/instructor_shen.jpg" alt="AI" className="w-7 h-7 rounded-full object-cover self-start mr-2 shrink-0" />
            )}
            <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-first' : ''}`}>
              <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-[#2D5AF5] text-white rounded-br-md'
                  : 'bg-white text-gray-800 rounded-bl-md shadow-sm'
              }`}>
                {msg.role === 'ai' ? (displayedTexts[msg.id] || '') : msg.content}
                {msg.role === 'ai' && !displayedTexts[msg.id] && (
                  <span className="inline-block w-1.5 h-4 bg-[#2D5AF5] ml-0.5 animate-pulse align-middle" />
                )}
              </div>
              {msg.role === 'ai' && msg.metadata?.source && displayedTexts[msg.id] === msg.content && (
                <div className="flex items-center gap-1 mt-1.5 ml-1">
                  <BookOpen size={11} className="text-[#2D5AF5]" />
                  <span className="text-[10px] text-[#2D5AF5]">{msg.metadata.source}</span>
                </div>
              )}
              <p className="text-[10px] text-gray-400 mt-1 px-1">
                {msg.timestamp.split(' ')[1]}
              </p>
            </div>
          </div>
        ))}

        {isAiTyping && (
          <div className="flex justify-start">
            <img src="/images/instructor_shen.jpg" alt="AI" className="w-7 h-7 rounded-full object-cover self-start mr-2" />
            <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
              <div className="flex items-center gap-1.5">
                <Loader2 size={14} className="text-[#2D5AF5] animate-spin" />
                <span className="text-xs text-gray-500">思考中...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Questions */}
      {!isAiTyping && (
        <div className="shrink-0 px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide">
          {quickQuestions.map(q => (
            <button
              key={q}
              onClick={() => handleQuickQuestion(q)}
              className="shrink-0 text-xs bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-[#2D5AF5] hover:text-[#2D5AF5] transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input Area */}
      <div className="shrink-0 bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="输入问题，向AI讲师请教..."
          className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2D5AF5]/30 transition-all"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isAiTyping}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            input.trim() && !isAiTyping
              ? 'bg-[#2D5AF5] text-white hover:bg-[#2548C8]'
              : 'bg-gray-200 text-gray-400'
          }`}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
