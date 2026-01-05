
import React from 'react';
import { BookOpen, Calendar, Clock, CreditCard, Award, ChevronRight } from 'lucide-react';

const timetable = [
  { time: '09:00 AM', subject: 'Data Structures', room: 'Lab 402', teacher: 'Dr. Sarah Smith' },
  { time: '11:00 AM', subject: 'Discrete Math', room: 'Hall B', teacher: 'Prof. Wilson' },
  { time: '02:00 PM', subject: 'Web Dev', room: 'Lab 101', teacher: 'Mr. Garcia' },
];

const DashboardStudent: React.FC = () => {
  return (
    <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-700">
      {/* Left Column: Stats & Performance */}
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between gap-6 shadow-xl shadow-blue-500/20 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold">Hello, Alice Thompson!</h2>
            <p className="text-indigo-100 mt-2">Computer Science - 3rd Year (Semester 5)</p>
            <div className="flex gap-4 mt-8">
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-[10px] uppercase font-bold text-indigo-200">Current GPA</p>
                <p className="text-2xl font-bold">3.82</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-[10px] uppercase font-bold text-indigo-200">Attendance</p>
                <p className="text-2xl font-bold">92%</p>
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-0 opacity-10 -mr-10 -mt-10">
            <BookOpen size={300} />
          </div>
          <div className="relative z-10 bg-white/10 p-6 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm border border-white/20">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-100 mb-2">Upcoming Exam</p>
            <p className="text-lg font-bold">Data Structures</p>
            <p className="text-2xl font-black mt-2">Oct 30</p>
            <button className="mt-4 bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold text-xs hover:bg-indigo-50 transition-colors">
              Study Plan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Timetable */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Calendar size={20} className="text-blue-500" />
                Today's Schedule
              </h3>
            </div>
            <div className="space-y-4">
              {timetable.map((slot, i) => (
                <div key={i} className="flex gap-4 p-4 hover:bg-slate-50 rounded-xl transition-colors group cursor-default">
                  <div className="flex flex-col items-center justify-center min-w-[70px] border-r border-slate-100 pr-4">
                    <Clock size={16} className="text-slate-400 mb-1" />
                    <span className="text-xs font-bold text-slate-700">{slot.time}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{slot.subject}</p>
                    <p className="text-xs text-slate-500">{slot.room} • {slot.teacher}</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 self-center" />
                </div>
              ))}
            </div>
          </div>

          {/* Results/Certificates */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Award size={20} className="text-yellow-500" />
              Certifications & Badges
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2">
                  <Sparkles size={24} />
                </div>
                <p className="text-xs font-bold">Top Scorer</p>
                <p className="text-[10px] text-slate-500">CS 201 Section A</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
                  <UserCheck size={24} />
                </div>
                <p className="text-xs font-bold">100% Attendance</p>
                <p className="text-[10px] text-slate-500">Month of September</p>
              </div>
            </div>
            <button className="w-full mt-6 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
              View All Results
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Fees & Notifications */}
      <div className="space-y-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <CreditCard size={20} className="text-emerald-500" />
            Fees Status
          </h3>
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 mb-4">
             <p className="text-xs font-bold text-emerald-600 uppercase">Paid for current sem</p>
             <p className="text-2xl font-black text-emerald-900 mt-1">$4,500.00</p>
             <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-emerald-700 bg-white/50 w-fit px-2 py-0.5 rounded">
               INV-2023-CS-122
             </div>
          </div>
          <p className="text-xs text-slate-500">Next due date: <span className="font-bold text-slate-700">Jan 15, 2024</span></p>
          <button className="w-full mt-4 bg-slate-900 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-slate-900/10">
            Download Invoice
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-6">Recent Alerts</h3>
          <div className="space-y-4">
            <div className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded-r-xl">
              <p className="text-xs font-bold text-blue-700">Workshop Registration</p>
              <p className="text-[10px] text-slate-600 mt-1">AWS Cloud Practitioner workshop starts next week. Register now.</p>
            </div>
            <div className="p-3 border-l-4 border-red-500 bg-red-50 rounded-r-xl">
              <p className="text-xs font-bold text-red-700">Attendance Alert</p>
              <p className="text-[10px] text-slate-600 mt-1">You were marked ABSENT for Physics 101 on Oct 26.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Sparkles: React.FC<{size?: number; className?: string}> = ({size=20, className=""}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
  </svg>
);

const UserCheck: React.FC<{size?: number; className?: string}> = ({size=20, className=""}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <polyline points="16 11 18 13 22 9" />
  </svg>
);

export default DashboardStudent;
