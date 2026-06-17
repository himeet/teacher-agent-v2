import { useState } from 'react';
import { Search, Filter, Download, Plus, MoreHorizontal } from 'lucide-react';
import { adminMembers } from '@/data/mockData';

export default function AdminMembers() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = adminMembers.filter(m => {
    const matchSearch = !search || m.name.includes(search) || m.phone.includes(search);
    const matchStatus = statusFilter === 'all' || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map(f => f.id));
    }
  };

  return (
    <div className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">学员管理</h1>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            <Download size={14} />
            导出
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-[#2D5AF5] text-white rounded-lg text-sm hover:bg-[#2548C8]">
            <Plus size={14} />
            新增学员
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索姓名、手机号..."
            className="w-full pl-9 pr-4 py-2 bg-gray-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#2D5AF5]/20"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-gray-50 rounded-lg text-sm outline-none border-none"
        >
          <option value="all">全部状态</option>
          <option value="active">活跃</option>
          <option value="frozen">冻结</option>
          <option value="inactive">未激活</option>
        </select>
        <button className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-gray-600">
          <Filter size={16} />
        </button>
      </div>

      {/* Batch Actions */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-2 bg-[#E8EFFD] px-4 py-2 rounded-lg">
          <span className="text-sm text-[#2D5AF5]">已选择 {selectedIds.length} 人</span>
          <button className="text-xs bg-white text-gray-600 px-3 py-1.5 rounded-lg ml-2">批量冻结</button>
          <button className="text-xs bg-white text-gray-600 px-3 py-1.5 rounded-lg">批量调整限额</button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-4 py-3 text-left w-10">
                <input
                  type="checkbox"
                  checked={selectedIds.length === filtered.length && filtered.length > 0}
                  onChange={toggleAll}
                  className="rounded"
                />
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">姓名</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">部门/岗位</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">月积分</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">学习时长</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">最近登录</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">状态</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(m => (
              <tr key={m.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(m.id)}
                    onChange={() => toggleSelect(m.id)}
                    className="rounded"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
                      {m.name[0]}
                    </div>
                    <div>
                      <p className="text-sm text-gray-800">{m.name}</p>
                      <p className="text-xs text-gray-400">{m.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-gray-700">{m.department}</p>
                  <p className="text-xs text-gray-400">{m.jobTitle}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-gray-700">{m.monthlyUsed}/{m.monthlyLimit}</p>
                  <div className="w-16 h-1 bg-gray-100 rounded-full mt-1">
                    <div className="h-full bg-[#2D5AF5] rounded-full" style={{ width: `${(m.monthlyUsed / m.monthlyLimit) * 100}%` }} />
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">{m.studyHours}h</td>
                <td className="px-4 py-3 text-gray-500">{m.lastLogin || '未登录'}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    m.status === 'active' ? 'bg-emerald-50 text-emerald-600' :
                    m.status === 'frozen' ? 'bg-red-50 text-red-500' :
                    'bg-gray-100 text-gray-500'
                  }`}>
                    {m.status === 'active' ? '活跃' : m.status === 'frozen' ? '冻结' : '未激活'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">没有找到匹配的学员</div>
        )}
      </div>
    </div>
  );
}
