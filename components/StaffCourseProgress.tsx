import React from 'react';
import { BookOpen, CheckCircle, Clock, BarChart3, TrendingUp, AlertCircle, FileText } from 'lucide-react';

const courses = [
  { 
    id: 'CS301', 
    name: 'Data Structures', 
    progress: 72, 
    lastUpdate: '2 days ago', 
    topics: ['Linked Lists', 'Trees', 'Graphs'], 
    avgScore: 84,
    status: 'On Track'
  },
  { 
    id: 'CS305', 
    name: 'Operating Systems', 
    progress: 45, 
    lastUpdate: '5 hours ago', 
    topics: ['Process Management', 'CPU Scheduling'], 
    avgScore: 76,
    status: 'Delayed'
  },
  { 
    id: 'CS402', 
    name: 'Web Technologies', 
    progress: 88, 
    lastUpdate: 'Just now', 
    topics: ['React Hooks', 'API Integration', 'Security'], 
    avgScore: 91,
    status: 'Ahead'
  },
];

const StaffCourseProgress: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Course Portfolio</h2>
          <p className="text-slate-500 font-medium">Curriculum management & outcome tracking</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all">
          <FileText size={18} /> Generate Course Report
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col overflow-hidden group">
            <div className="p-8 pb-4">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black group-hover:scale-110 transition-transform">
                  {course.id.slice(0, 2)}
                </div>
                <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                  course.status === 'Ahead' ? 'bg-emerald-100 text-emerald-600' :
                  course.status === 'On Track' ? 'bg-blue-100 text-blue-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  {course.status}
                </span>
              </div>
              
              <h3 className="text-xl font-black text-slate-900 mb-1">{course.name}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{course.id}</p>
            </div>

            <div className="p-8 pt-4 space-y-6 flex-1">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-black text-slate-500 uppercase tracking-wider">
                  <span>Syllabus Progress</span>
                  <span className="text-slate-900">{course.progress}%</span>
                </div>
                <div className="w-full h-3 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      course.progress > 80 ? 'bg-emerald-500' : course.progress > 50 ? 'bg-blue-500' : 'bg-orange-500'
                    }`}
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-400 mb-1">
                    <TrendingUp size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Avg. Score</span>
                  </div>
                  <p className="text-xl font-black text-slate-900">{course.avgScore}%</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-400 mb-1">
                    <Clock size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Update</span>
                  </div>
                  <p className="text-sm font-black text-slate-900">{course.lastUpdate}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recently Completed</p>
                <div className="flex flex-wrap gap-2">
                  {course.topics.map(t => (
                    <span key={t} className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-[10px] font-bold text-slate-600">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button className="w-full py-5 bg-slate-900 text-white font-black text-sm hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
              Manage Lesson Plan <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col lg:flex-row items-center gap-8">
        <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-3xl flex items-center justify-center flex-shrink-0">
          <AlertCircle size={40} />
        </div>
        <div className="flex-1 text-center lg:text-left">
          <h4 className="text-xl font-black text-slate-900">Resource Optimization Needed</h4>
          <p className="text-slate-500 mt-2 font-medium">Your course <span className="text-slate-900 font-bold">CS305 Operating Systems</span> is falling behind the standard timeline. Consider scheduling an extra laboratory session to cover 'Memory Management'.</p>
        </div>
        <button className="px-8 py-4 bg-orange-500 text-white rounded-2xl font-black text-sm shadow-xl shadow-orange-500/20 hover:bg-orange-600 transition-all active:scale-95">
          Request Extra Lab
        </button>
      </div>
    </div>
  );
};

// Local ChevronRight to avoid import confusion if needed
const ChevronRight: React.FC<{size?: number; className?: string}> = ({size=20, className=""}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default StaffCourseProgress;