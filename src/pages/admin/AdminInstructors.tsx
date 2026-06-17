import { useState } from 'react';
import { Bot, Plus, MessageCircle, ThumbsUp, ThumbsDown, TrendingUp } from 'lucide-react';
import { instructors } from '@/data/mockData';

export default function AdminInstructors() {
  const [tab, setTab] = useState<'platform' | 'private'>('platform');
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">讲师智能体</h1>
        {tab === 'private' && (
          <button
            onClick={() => setShowCreate(!showCreate)}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#2D5AF5] text-white rounded-lg text-sm hover:bg-[#2548C8]"
          >
            <Plus size={14} />
            新建智能体
          </button>
        )}
      </div>

      {showCreate && (
        <div className="bg-white rounded-xl p-5 border border-gray-100 space-y-4">
          <h3 className="text-sm font-semibold text-gray-800">新建企业私有讲师</h3>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
            <p className="text-sm text-gray-600">上传讲师资料（PPT/PDF/视频/文字）</p>
            <button className="mt-2 px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg">选择文件</button>
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">问答风格</label>
            <div className="flex gap-2">
              {['严谨', '亲和', '幽默'].map(s => (
                <button key={s} className="flex-1 py-2 bg-gray-50 rounded-lg text-sm text-gray-600 hover:bg-[#E8EFFD] hover:text-[#2D5AF5] transition-all">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowCreate(false)} className="px-4 py-2 text-sm text-gray-400">取消</button>
            <button onClick={() => setShowCreate(false)} className="px-4 py-2 bg-[#2D5AF5] text-white rounded-lg text-sm">提交训练</button>
          </div>
        </div>
      )}

      <div className="flex gap-0 bg-white rounded-xl p-1 border border-gray-100 w-fit">
        {[
          { key: 'platform' as const, label: '平台签约讲师' },
          { key: 'private' as const, label: '企业私有讲师' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              tab === t.key ? 'bg-[#2D5AF5] text-white' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'platform' && (
        <div className="space-y-3">
          {instructors.map(inst => (
            <div key={inst.id} className="bg-white rounded-xl p-5 border border-gray-100">
              <div className="flex items-start gap-4">
                <img src={inst.avatar} alt={inst.name} className="w-14 h-14 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-gray-800">{inst.name}</h3>
                      <p className="text-xs text-gray-500">{inst.title}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      inst.isPurchased ? 'bg-emerald-50 text-emerald-600' : 'bg-[#E8EFFD] text-[#2D5AF5]'
                    }`}>
                      {inst.isPurchased ? '已选购' : '未选购'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{inst.description}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-xs text-gray-500">{inst.specialty}</span>
                    <span className="text-xs text-gray-500">{inst.courses}门课程</span>
                    <span className="text-xs text-gray-500">{inst.students}学员</span>
                    <span className="text-xs text-gray-500">服务{Math.floor(inst.students / 100)}家企业</span>
                  </div>
                </div>
              </div>
              {/* Usage Stats */}
              {inst.isPurchased && (
                <div className="mt-4 pt-4 border-t border-gray-50 grid grid-cols-4 gap-4">
                  <div className="flex items-center gap-1.5">
                    <MessageCircle size={13} className="text-[#2D5AF5]" />
                    <span className="text-xs text-gray-600">本月调用 328次</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ThumbsUp size={13} className="text-emerald-500" />
                    <span className="text-xs text-gray-600">好评率 94%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ThumbsDown size={13} className="text-red-400" />
                    <span className="text-xs text-gray-600">差评率 6%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp size={13} className="text-amber-500" />
                    <span className="text-xs text-gray-600">较上月 +12%</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'private' && (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-200">
          <Bot size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">暂无企业私有讲师</p>
          <p className="text-xs text-gray-400 mt-1">点击"新建智能体"创建您自己的AI讲师</p>
        </div>
      )}
    </div>
  );
}
