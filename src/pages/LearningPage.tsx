import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { BookOpen, Clock, Target, TrendingUp, Award, FileText, MessageCircle, GraduationCap, Dumbbell } from 'lucide-react';
import { courses, learningRecords } from '@/data/mockData';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function LearningPage() {
  const { abilityScores, navigate } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'courses' | 'records' | 'portrait'>('courses');

  const overallScore = Math.round(abilityScores.reduce((s, a) => s + a.score, 0) / abilityScores.length);

  const stats = {
    consults: 156,
    courses: 8,
    drills: 24,
    exams: 12,
    hours: 48,
  };

  const weakPoints = abilityScores.filter(a => a.score < 75).sort((a, b) => a.score - b.score);

  const getRecordIcon = (type: string) => {
    switch (type) {
      case 'consult': return <MessageCircle size={14} className="text-[#2D5AF5]" />;
      case 'course': return <BookOpen size={14} className="text-emerald-500" />;
      case 'drill': return <Dumbbell size={14} className="text-amber-500" />;
      case 'exam': return <GraduationCap size={14} className="text-rose-500" />;
      default: return <FileText size={14} className="text-gray-400" />;
    }
  };

  const getRecordTypeLabel = (type: string) => {
    switch (type) {
      case 'consult': return 'AI答疑';
      case 'course': return '生成课程';
      case 'drill': return '情景对练';
      case 'exam': return '考试';
      default: return type;
    }
  };

  return (
    <div className="min-h-full bg-[#F4F6F8]">
      {/* Quick Entries */}
      <div className="bg-white p-4 pb-3">
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: '生成课程', icon: BookOpen, color: 'bg-[#E8EFFD]', iconColor: 'text-[#2D5AF5]', page: 'generateCourse' as const },
            { label: '情景对练', icon: Target, color: 'bg-emerald-50', iconColor: 'text-emerald-500', page: 'drill' as const },
            { label: '我的考试', icon: GraduationCap, color: 'bg-amber-50', iconColor: 'text-amber-500', page: 'examCenter' as const },
            { label: '沟通策略', icon: MessageCircle, color: 'bg-gray-100', iconColor: 'text-gray-400' },
          ].map(item => (
            <button
              key={item.label}
              onClick={() => item.page && navigate(item.page)}
              className="flex flex-col items-center gap-1.5"
              disabled={!item.page}
            >
              <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center`}>
                <item.icon size={18} className={item.iconColor} />
              </div>
              <span className="text-xs text-gray-700">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="bg-white px-4 pb-3 flex gap-0 border-b border-gray-100">
        {[
          { key: 'courses' as const, label: '我的课程' },
          { key: 'records' as const, label: '学习记录' },
          { key: 'portrait' as const, label: '能力画像' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveSubTab(tab.key)}
            className={`flex-1 py-2 text-sm font-medium text-center transition-all relative ${
              activeSubTab === tab.key ? 'text-[#2D5AF5]' : 'text-gray-500'
            }`}
          >
            {tab.label}
            {activeSubTab === tab.key && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#2D5AF5] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeSubTab === 'courses' && (
          <div className="space-y-3">
            {courses.map(course => (
              <div key={course.id} className="bg-white rounded-xl p-3 shadow-sm">
                <div className="flex gap-3">
                  <img src={course.cover} alt={course.title} className="w-20 h-14 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-800 truncate">{course.title}</p>
                      {course.type === 'enterprise' && (
                        <span className="shrink-0 text-[10px] bg-[#E8EFFD] text-[#2D5AF5] px-1.5 py-0.5 rounded">企业</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{course.instructorName} · {course.totalLessons}节课</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full">
                        <div className="h-full bg-[#2D5AF5] rounded-full" style={{ width: `${course.progress}%` }} />
                      </div>
                      <span className="text-xs text-gray-500">{course.progress}%</span>
                    </div>
                  </div>
                </div>
                {course.planName && (
                  <p className="text-[10px] text-amber-600 mt-2 bg-amber-50 px-2 py-1 rounded">
                    来自：{course.planName} · 截止 {course.dueDate}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {activeSubTab === 'records' && (
          <div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: '累计答疑', value: stats.consults, unit: '轮', icon: MessageCircle, color: 'text-[#2D5AF5]' },
                { label: '生成课程', value: stats.courses, unit: '套', icon: BookOpen, color: 'text-emerald-500' },
                { label: '完成对练', value: stats.drills, unit: '场', icon: Dumbbell, color: 'text-amber-500' },
                { label: '完成考试', value: stats.exams, unit: '次', icon: GraduationCap, color: 'text-rose-500' },
                { label: '学习时长', value: stats.hours, unit: '小时', icon: Clock, color: 'text-purple-500' },
                { label: '能力提升', value: '+23', unit: '%', icon: TrendingUp, color: 'text-cyan-500' },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-xl p-3 text-center">
                  <s.icon size={18} className={`mx-auto mb-1 ${s.color}`} />
                  <p className="text-lg font-bold text-gray-800">{s.value}</p>
                  <p className="text-[10px] text-gray-500">{s.label}（{s.unit}）</p>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-800 mb-3">学习轨迹</h4>
              <div className="space-y-0">
                {learningRecords.slice(0, 8).map((rec, i) => (
                  <div key={rec.id} className="flex gap-3 relative">
                    {i < 7 && <div className="absolute left-[13px] top-6 bottom-0 w-px bg-gray-100" />}
                    <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center shrink-0 z-10">
                      {getRecordIcon(rec.type)}
                    </div>
                    <div className="pb-3 flex-1">
                      <p className="text-sm text-gray-700">{rec.content}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-gray-400">{rec.date}</span>
                        <span className="text-[10px] text-gray-400">{getRecordTypeLabel(rec.type)}</span>
                        <span className="text-[10px] text-gray-400">{rec.duration}分钟</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'portrait' && (
          <div className="space-y-4">
            {/* Overall Score */}
            <div className="bg-white rounded-xl p-4 shadow-sm text-center">
              <p className="text-sm text-gray-500 mb-1">综合能力评分</p>
              <div className="flex items-center justify-center gap-2">
                <Award size={20} className="text-amber-500" />
                <span className="text-3xl font-bold text-gray-800">{overallScore}</span>
                <span className="text-sm text-gray-400">/100</span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs px-3 py-1 rounded-full">
                <Award size={12} />
                黄金等级
              </div>
            </div>

            {/* Radar Chart */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-800 mb-3">五维能力雷达</h4>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={abilityScores}>
                    <PolarGrid stroke="#E5E7EB" />
                    <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: '#666B73' }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="当前能力"
                      dataKey="score"
                      stroke="#2D5AF5"
                      fill="#2D5AF5"
                      fillOpacity={0.15}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Weak Points */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-800 mb-3">能力短板</h4>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weakPoints} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis dataKey="dimension" type="category" tick={{ fontSize: 11 }} width={70} />
                    <Tooltip formatter={(v: number) => [`${v}分`, '得分']} />
                    <Bar dataKey="score" fill="#2D5AF5" radius={[0, 4, 4, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {weakPoints.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {weakPoints.map(wp => (
                    <span key={wp.dimension} className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full">
                      {wp.dimension} {wp.score}分 · 待提升
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Trend */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-gray-800 mb-3">近30天趋势</h4>
              <div className="flex items-center gap-4">
                <div className="flex-1 text-center p-3 bg-emerald-50 rounded-xl">
                  <TrendingUp size={16} className="text-emerald-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-emerald-600">+12%</p>
                  <p className="text-[10px] text-gray-500">成交能力</p>
                </div>
                <div className="flex-1 text-center p-3 bg-[#E8EFFD] rounded-xl">
                  <TrendingUp size={16} className="text-[#2D5AF5] mx-auto mb-1" />
                  <p className="text-lg font-bold text-[#2D5AF5]">+8%</p>
                  <p className="text-[10px] text-gray-500">沟通技巧</p>
                </div>
                <div className="flex-1 text-center p-3 bg-amber-50 rounded-xl">
                  <TrendingUp size={16} className="text-amber-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-amber-600">+5%</p>
                  <p className="text-[10px] text-gray-500">异议处理</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
