import React from 'react';
import { 
  Users, 
  BookOpen, 
  Bell, 
  TrendingUp, 
  Clock, 
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const DashboardStaff: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Academic Overview</h2>
          <p className="text-slate-500 font-medium">Dr. Merlin Ambrosius • Computer Science Dept</p>
        </div>
        <div className="bg-emerald-50 text-emerald-700 px-5 py-3 rounded-2xl border border-emerald-100 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-sm font-black uppercase tracking-widest">Active Session: CS301</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <Users className="text-blue-500" />, label: 'Students Assigned', val: '142', sub: '+3 from last sem', color: 'blue' },
          { icon: <Clock className="text-orange-500" />, label: 'Hours Taught', val: '48', sub: 'Monthly Goal: 60', color: 'orange' },
          { icon: <TrendingUp className="text-emerald-500" />, label: 'Avg Attendance', val: '86%', sub: 'Target: >80%', color: 'emerald' },
          { icon: <CheckCircle2 className="text-indigo-500" />, label: 'Approvals Done', val: '12', sub: '3 Pending Requests', color: 'indigo' },
        ].map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              {s.icon}
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{s.label}</p>
            <h4 className="text-3xl font-black text-slate-900 mt-1 mb-2">{s.val}</h4>
            <p className="text-[10px] font-bold text-slate-500">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900">Today's Lectures</h3>
              <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1">Full Timetable <ChevronRight size={14} /></button>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { time: '09:00 - 10:30', code: 'CS301', title: 'Data Structures', room: 'Lab 402', status: 'Ongoing' },
                { time: '11:00 - 12:30', code: 'CS305', title: 'Operating Systems', room: 'Room 203', status: 'Upcoming' },
                { time: '14:00 - 15:30', code: 'CS402', title: 'Web Tech Lab', room: 'Lab 101', status: 'Upcoming' },
              ].map((l, i) => (
                <div key={i} className="p-8 hover:bg-slate-50/50 transition-colors flex items-center justify-between">
                  <div className="flex gap-6 items-center">
                    <div className="text-center min-w-[100px]">
                      <p className="text-xs font-black text-slate-900">{l.time}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Morning</p>
                    </div>
                    <div className="w-px h-10 bg-slate-100"></div>
                    <div>
                      <p className="text-lg font-black text-slate-900">{l.title}</p>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{l.code} • {l.room}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${l.status === 'Ongoing' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-10">
            <div className="absolute top-0 right-0 p-20 bg-blue-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                   <AlertCircle size={20} className="text-orange-400" />
                </div>
                <h4 className="text-lg font-black tracking-tight">Syllabus Synchronization</h4>
              </div>
              <p className="text-slate-400 font-medium leading-relaxed">
                Unit 4 for "Operating Systems" is due for completion by Friday. Automated syllabus tracking indicates you are 2 days behind schedule.
              </p>
              <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
                Update Course Status <ArrowRight size={18} />
              </button>
            </div>
            <div className="w-40 h-40 relative flex-shrink-0">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="15" fill="transparent" className="text-white/5" />
                 <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="15" fill="transparent" strokeDasharray={440} strokeDashoffset={440 * (1 - 0.45)} className="text-blue-500" />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black">45%</span>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Done</span>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-black text-slate-900">Notifications</h3>
               <div className="w-6 h-6 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center animate-pulse">2</div>
            </div>
            <div className="space-y-6">
              {[
                { title: 'Department Meeting', sender: 'HOD', time: '15m ago', color: 'red' },
                { title: 'Portal Maintenance', sender: 'System', time: '2h ago', color: 'blue' },
              ].map((n, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className={`w-1 h-10 rounded-full transition-all group-hover:h-12 ${n.color === 'red' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                  <div className="flex-1">
                    <p className="font-black text-slate-900 group-hover:text-blue-600 transition-colors">{n.title}</p>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{n.sender}</p>
                      <p className="text-[10px] text-slate-300 font-bold">{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 bg-slate-50 hover:bg-slate-100 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] transition-colors">
              View Inbox
            </button>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[2.5rem] text-white shadow-xl">
             <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20">
                <TrendingUp size={24} />
             </div>
             <h4 className="text-xl font-black mb-2">Internal Performance</h4>
             <p className="text-indigo-100 text-sm font-medium mb-6">Class CS301 (Sec A) has shown a <span className="text-white font-black">+12% growth</span> in average test scores this week.</p>
             <button className="w-full py-3 bg-white text-indigo-700 rounded-xl font-black text-xs hover:bg-indigo-50 transition-colors shadow-lg">
                View Performance Analytics
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStaff;