import React from 'react';
import { Clock, MapPin, User, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const schedule = [
  { time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Lab 402', teacher: 'Dr. Sarah Smith', type: 'Lecture' },
  { time: '10:45 AM - 12:15 PM', subject: 'Discrete Mathematics', room: 'Hall B', teacher: 'Prof. Wilson', type: 'Tutorial' },
  { time: '01:30 PM - 03:00 PM', subject: 'Web Technologies', room: 'Lab 101', teacher: 'Mr. Garcia', type: 'Lab' },
  { time: '03:15 PM - 04:45 PM', subject: 'Operating Systems', room: 'Room 203', teacher: 'Dr. Emily Brown', type: 'Lecture' },
];

const StudentTimetable: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Weekly Timetable</h2>
          <p className="text-slate-500 font-medium">Semester 5 - Academic Year 2023-24</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-slate-900"><ChevronLeft size={20} /></button>
          <div className="flex items-center gap-2 px-4 font-bold text-slate-800">
            <Calendar size={18} className="text-blue-500" />
            Oct 23 - Oct 28
          </div>
          <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400 hover:text-slate-900"><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => (
          <button 
            key={day}
            className={`flex-1 min-w-[100px] py-4 rounded-2xl font-bold transition-all ${idx === 0 ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'bg-white text-slate-400 border border-slate-100 hover:border-blue-200 hover:text-slate-600'}`}
          >
            {day}
            <span className="block text-[10px] opacity-60 mt-1 font-medium">{23 + idx} Oct</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {schedule.map((item, idx) => (
          <div key={idx} className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-100 transition-all flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex flex-col items-center justify-center bg-slate-50 group-hover:bg-blue-50 rounded-2xl p-4 min-w-[160px] transition-colors">
              <Clock size={20} className="text-blue-500 mb-2" />
              <span className="text-sm font-black text-slate-800 text-center">{item.time}</span>
            </div>
            
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-3">
                <h4 className="text-xl font-bold text-slate-900">{item.subject}</h4>
                <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                  item.type === 'Lab' ? 'bg-orange-100 text-orange-600' : 
                  item.type === 'Tutorial' ? 'bg-emerald-100 text-emerald-600' : 
                  'bg-blue-100 text-blue-600'
                }`}>
                  {item.type}
                </span>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-slate-400" />
                  {item.teacher}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  {item.room}
                </div>
              </div>
            </div>

            <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold text-sm hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 active:scale-95">
              View Resources
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentTimetable;