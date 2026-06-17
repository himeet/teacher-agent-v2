import { useApp } from '@/context/AppContext';
import { ArrowLeft, CheckCircle, Plus, Users, BookOpen } from 'lucide-react';
import { instructors } from '@/data/mockData';

export default function InstructorsPage() {
  const { goBack, showToast } = useApp();

  const handleAdd = (inst: typeof instructors[0]) => {
    showToast(`已添加导师：${inst.name}`, 'success');
  };

  return (
    <div className="min-h-full bg-[#F4F6F8]">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 flex items-center px-4 py-3 border-b border-gray-100">
        <button onClick={goBack} className="w-8 h-8 flex items-center justify-center -ml-2">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-base font-semibold text-gray-800">我的导师</span>
        </h1>
      </div>

      <div className="p-4 space-y-4">
        {/* My Instructors */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-3">已购导师</h3>
          {instructors.filter(i => i.isPurchased).map(inst => (
            <div key={inst.id} className="bg-white rounded-xl p-4 shadow-sm mb-3">
              <div className="flex items-center gap-3">
                <img src={inst.avatar} alt={inst.name} className="w-14 h-14 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-base font-semibold text-gray-800">{inst.name}</p>
                    <CheckCircle size={14} className="text-emerald-500" />
                  </div>
                  <p className="text-xs text-gray-500">{inst.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{inst.specialty} · {inst.courses}门课程</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-3 leading-relaxed">{inst.description}</p>
            </div>
          ))}
        </div>

        {/* Available Instructors */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-3">可添加导师</h3>
          {instructors.filter(i => !i.isPurchased).map(inst => (
            <div key={inst.id} className="bg-white rounded-xl p-4 shadow-sm mb-3">
              <div className="flex items-center gap-3">
                <img src={inst.avatar} alt={inst.name} className="w-14 h-14 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="text-base font-semibold text-gray-800">{inst.name}</p>
                  <p className="text-xs text-gray-500">{inst.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-400 flex items-center gap-0.5">
                      <BookOpen size={10} /> {inst.courses}门课
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-0.5">
                      <Users size={10} /> {inst.students}学员
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-3 leading-relaxed">{inst.description}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-sm font-bold text-[#2D5AF5]">{inst.price > 0 ? `${inst.price}元/年` : '免费'}</span>
                <button
                  onClick={() => handleAdd(inst)}
                  className="bg-[#2D5AF5] text-white text-xs px-4 py-2 rounded-full flex items-center gap-1"
                >
                  <Plus size={12} />
                  添加
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
