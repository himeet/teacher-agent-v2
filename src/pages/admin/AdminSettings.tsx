import { useState } from 'react';
import { Building2, CreditCard, Users, Bell, Shield, Save } from 'lucide-react';

export default function AdminSettings() {
  const [activeSection, setActiveSection] = useState('enterprise');

  const sections = [
    { key: 'enterprise', label: '企业信息', icon: Building2 },
    { key: 'credits', label: '积分管理', icon: CreditCard },
    { key: 'members', label: '子账号设置', icon: Users },
    { key: 'notifications', label: '通知模板', icon: Bell },
    { key: 'permissions', label: '权限管理', icon: Shield },
  ];

  return (
    <div className="p-6 flex gap-6">
      {/* Sidebar */}
      <div className="w-48 shrink-0 space-y-1">
        {sections.map(s => (
          <button
            key={s.key}
            onClick={() => setActiveSection(s.key)}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all ${
              activeSection === s.key
                ? 'bg-[#E8EFFD] text-[#2D5AF5] font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <s.icon size={16} />
            {s.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 bg-white rounded-xl p-6 border border-gray-100">
        {activeSection === 'enterprise' && (
          <div className="space-y-4 max-w-lg">
            <h3 className="text-base font-semibold text-gray-800">企业信息</h3>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">企业名称</label>
              <input defaultValue="美齿口腔连锁" className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">所属行业</label>
              <input defaultValue="口腔医疗服务" className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">企业规模</label>
              <select className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200">
                <option>10-50人</option>
                <option>50-200人</option>
                <option>200人以上</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">管理员</label>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 rounded-lg">
                <img src="/images/admin_avatar.jpg" alt="admin" className="w-6 h-6 rounded-full" />
                <span className="text-sm text-gray-700">李管理者</span>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'credits' && (
          <div className="space-y-4 max-w-lg">
            <h3 className="text-base font-semibold text-gray-800">积分管理</h3>
            <div className="bg-[#E8EFFD] rounded-xl p-4">
              <p className="text-sm text-gray-600">当前积分池余额</p>
              <p className="text-2xl font-bold text-[#2D5AF5] mt-1">28,600</p>
              <div className="flex gap-4 mt-2 text-xs text-gray-500">
                <span>总充值：50,000</span>
                <span>总消耗：21,400</span>
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">充值金额</label>
              <div className="flex gap-2">
                {['1000', '5000', '10000', '20000'].map(amt => (
                  <button key={amt} className="flex-1 py-2.5 bg-gray-50 rounded-lg text-sm text-gray-700 hover:bg-[#E8EFFD] hover:text-[#2D5AF5] transition-all border border-gray-200">
                    {amt}元
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'members' && (
          <div className="space-y-4 max-w-lg">
            <h3 className="text-base font-semibold text-gray-800">子账号全局设置</h3>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">默认月积分限额</label>
              <input type="number" defaultValue={500} className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <div>
                <p className="text-sm text-gray-700">新账号自动加入默认培训计划</p>
                <p className="text-xs text-gray-400">开启后新创建的子账号将自动加入当前进行中的培训计划</p>
              </div>
              <button className="w-10 h-6 bg-[#2D5AF5] rounded-full relative">
                <span className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
              </button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm text-gray-700">仅允许企业微信登录</p>
                <p className="text-xs text-gray-400">开启后子账号只能通过企业微信扫码登录</p>
              </div>
              <button className="w-10 h-6 bg-gray-200 rounded-full relative">
                <span className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
              </button>
            </div>
          </div>
        )}

        {activeSection === 'notifications' && (
          <div className="space-y-4 max-w-lg">
            <h3 className="text-base font-semibold text-gray-800">通知模板设置</h3>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">培训计划下发通知</label>
              <textarea
                defaultValue={`您有新的培训计划「{plan_name}」待完成，请在 {end_date} 前完成学习。`}
                rows={3}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200 resize-none"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">学习催办频率</label>
              <select className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200">
                <option>每天</option>
                <option>每3天</option>
                <option>每周</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">积分不足提醒阈值</label>
              <input type="number" defaultValue={50} className="w-full px-4 py-2.5 bg-gray-50 rounded-lg text-sm outline-none border border-gray-200" />
              <p className="text-xs text-gray-400 mt-1">当学员积分低于此值时发送提醒</p>
            </div>
          </div>
        )}

        {activeSection === 'permissions' && (
          <div className="space-y-4 max-w-lg">
            <h3 className="text-base font-semibold text-gray-800">权限管理</h3>
            <div className="space-y-2">
              {[
                { name: '李管理者', role: '主管理员', email: 'admin@meichi.com' },
                { name: '王副管', role: '副管理员', email: 'sub@meichi.com' },
              ].map(admin => (
                <div key={admin.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-[#2D5AF5] rounded-full flex items-center justify-center text-white text-xs">
                    {admin.name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{admin.name}</p>
                    <p className="text-xs text-gray-400">{admin.email}</p>
                  </div>
                  <span className="text-xs bg-[#E8EFFD] text-[#2D5AF5] px-2 py-0.5 rounded-full">{admin.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2D5AF5] text-white rounded-lg text-sm hover:bg-[#2548C8]">
            <Save size={14} />
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
}
