import { useState } from 'react';
import { Plus, CalendarDays, Users, Target, MoreHorizontal } from 'lucide-react';
import { trainingPlans } from '@/data/mockData';

export default function AdminPlans() {
  const [showCreate, setShowCreate] = useState(false);
  const [createStep, setCreateStep] = useState(1);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">培训计划</h1>
        <button
          onClick={() => { setShowCreate(true); setCreateStep(1); }}
          className="flex items-center gap-1.5 px-3 py-2 bg-[#2D5AF5] text-white rounded-lg text-sm hover:bg-[#2548C8]"
        >
          <Plus size={14} />
          创建计划
        </button>
      </div>

      {showCreate ? (
        <div className="bg-white rounded-xl p-6 border border-gray-100 max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map(s => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                  s === createStep ? 'bg-[#2D5AF5] text-white' :
                  s < createStep ? 'bg-emerald-500 text-white' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {s < createStep ? '✓' : s}
                </div>
                {s < 5 && <div className={`flex-1 h-0.5 ${s < createStep ? 'bg-emerald-500' : 'bg-gray-100'}`} />}
              </div>
            ))}
          </div>

          {createStep === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-800">基本信息</h3>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">计划名称</label>
                <input placeholder="例如：6月正畸专项培训" className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200 focus:border-[#2D5AF5]" />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">培训目标</label>
                <textarea placeholder="描述本次培训的目标..." rows={3} className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200 focus:border-[#2D5AF5] resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">开始日期</label>
                  <input type="date" defaultValue="2026-06-15" className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">结束日期</label>
                  <input type="date" defaultValue="2026-07-15" className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
                </div>
              </div>
            </div>
          )}
          {createStep === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-800">选择目标学员</h3>
              {['全部子账号', '按部门筛选', '按角色筛选', '指定人员'].map((opt, i) => (
                <label key={i} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="target" defaultChecked={i === 0} className="text-[#2D5AF5]" />
                  <span className="text-sm text-gray-700">{opt}</span>
                </label>
              ))}
            </div>
          )}
          {createStep === 3 && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-800">配置培训内容</h3>
              <div className="space-y-2">
                {['平台预设课程', '企业自主课程', '仅指定讲师智能体答疑'].map((src, i) => (
                  <label key={i} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" defaultChecked={i === 0} className="rounded text-[#2D5AF5]" />
                    <span className="text-sm text-gray-700">{src}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {createStep === 4 && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-800">考核标准</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">考试及格线</label>
                  <input type="number" defaultValue={80} className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">完成时限（天/课程）</label>
                  <input type="number" defaultValue={7} className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
                </div>
              </div>
            </div>
          )}
          {createStep === 5 && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-800">发布确认</h3>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                <p className="text-gray-700"><span className="text-gray-500">计划名称：</span>新员工入职培训-第3期</p>
                <p className="text-gray-700"><span className="text-gray-500">目标学员：</span>全部子账号（24人）</p>
                <p className="text-gray-700"><span className="text-gray-500">培训周期：</span>2026-06-15 至 2026-07-15</p>
                <p className="text-gray-700"><span className="text-gray-500">预计消耗：</span>约 4,800 积分</p>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 mt-6">
            {createStep > 1 && (
              <button onClick={() => setCreateStep(s => s - 1)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                上一步
              </button>
            )}
            {createStep < 5 ? (
              <button onClick={() => setCreateStep(s => s + 1)} className="px-4 py-2 bg-[#2D5AF5] text-white rounded-lg text-sm hover:bg-[#2548C8]">
                下一步
              </button>
            ) : (
              <button onClick={() => { setShowCreate(false); }} className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600">
                发布计划
              </button>
            )}
            <button onClick={() => setShowCreate(false)} className="px-4 py-2 text-sm text-gray-400 hover:text-gray-600">
              取消
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {trainingPlans.map(plan => (
            <div key={plan.id} className="bg-white rounded-xl p-5 border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-base font-semibold text-gray-800">{plan.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">{plan.description}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  plan.status === 'in_progress' ? 'bg-[#E8EFFD] text-[#2D5AF5]' :
                  'bg-gray-100 text-gray-500'
                }`}>
                  {plan.status === 'in_progress' ? '进行中' : '未开始'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <CalendarDays size={13} className="text-gray-400" />
                  <span className="text-xs text-gray-500">{plan.startDate} - {plan.endDate}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users size={13} className="text-gray-400" />
                  <span className="text-xs text-gray-500">{plan.completedCount}/{plan.targetCount}人</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Target size={13} className="text-gray-400" />
                  <span className="text-xs text-gray-500">完成率 {plan.progress}%</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-gray-100 rounded-full">
                  <div className="h-full bg-[#2D5AF5] rounded-full" style={{ width: `${plan.progress}%` }} />
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
