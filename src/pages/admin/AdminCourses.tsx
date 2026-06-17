import { useState } from 'react';
import { Plus, BookOpen, Users, Star, Upload } from 'lucide-react';
import { courses, instructors } from '@/data/mockData';

export default function AdminCourses() {
  const [tab, setTab] = useState<'enterprise' | 'purchased'>('enterprise');
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">课程库</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowUpload(!showUpload)}
            className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
          >
            <Upload size={14} />
            上传资料
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-[#2D5AF5] text-white rounded-lg text-sm hover:bg-[#2548C8]">
            <Plus size={14} />
            新建课程
          </button>
        </div>
      </div>

      {showUpload && (
        <div className="bg-white rounded-xl p-5 border border-gray-100 border-dashed-2">
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
            <Upload size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-600 mb-1">拖拽文件到此处，或点击上传</p>
            <p className="text-xs text-gray-400">支持 PPT、PDF、Word、视频</p>
            <button className="mt-3 px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg hover:bg-gray-200">
              选择文件
            </button>
          </div>
        </div>
      )}

      <div className="flex gap-0 bg-white rounded-xl p-1 border border-gray-100 w-fit">
        {[
          { key: 'enterprise' as const, label: '企业私有课程' },
          { key: 'purchased' as const, label: '采购课程' },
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

      <div className="grid grid-cols-2 gap-4">
        {courses.map(course => (
          <div key={course.id} className="bg-white rounded-xl p-4 border border-gray-100 flex gap-4">
            <img src={course.cover} alt={course.title} className="w-24 h-16 rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-gray-800 truncate">{course.title}</h3>
                {course.type === 'enterprise' && (
                  <span className="shrink-0 text-[10px] bg-[#E8EFFD] text-[#2D5AF5] px-1.5 py-0.5 rounded">企业</span>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{course.instructorName} · {course.totalLessons}节课</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-gray-400 flex items-center gap-0.5">
                  <BookOpen size={10} /> {course.completedLessons}/{course.totalLessons}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-0.5">
                  <Users size={10} /> 24人学习中
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-0.5">
                  <Star size={10} className="text-amber-400" /> 4.8
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {tab === 'purchased' && (
        <div className="grid grid-cols-2 gap-4">
          {instructors.filter(i => !i.isEnterprise).map(inst => (
            <div key={inst.id} className="bg-white rounded-xl p-4 border border-gray-100 flex gap-4">
              <img src={inst.avatar} alt={inst.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-800">{inst.name}</h3>
                <p className="text-xs text-gray-500">{inst.title}</p>
                <p className="text-xs text-gray-400 mt-1">{inst.courses}门课程 · {inst.students}学员</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-400">{inst.specialty}</span>
                  <button className="text-xs bg-[#2D5AF5] text-white px-3 py-1 rounded-full">
                    {inst.isPurchased ? '已采购' : '选购'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
