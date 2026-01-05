import React, { useState } from 'react';
import { MOCK_STUDENTS } from '../constants';
import { UserCheck, Search, Users, Filter, Calendar, ChevronDown } from 'lucide-react';

const StaffAttendance: React.FC = () => {
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [submitted, setSubmitted] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleAttendance = (id: string) => {
    setStudents(prev => prev.map(s => 
      s.id === id ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' } : s
    ));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-6 animate-fade-in relative">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Daily Attendance</h2>
          <div className="flex flex-wrap items-center gap-3 mt-2">
             <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-xl text-xs font-bold border border-blue-100 flex items-center gap-2">
                <Calendar size={14} /> Oct 27, 2023
             </div>
             <div className="bg-slate-100 text-slate-600 px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-2">
                CS 301 • Section A <ChevronDown size={14} />
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-8">
             <div className="text-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Present</p>
                <p className="text-2xl font-black text-emerald-600 leading-tight">{students.filter(s => s.status === 'Present').length}</p>
             </div>
             <div className="w-px h-10 bg-slate-100"></div>
             <div className="text-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Absent</p>
                <p className="text-2xl font-black text-red-500 leading-tight">{students.filter(s => s.status === 'Absent').length}</p>
             </div>
          </div>
          <button 
             onClick={handleSubmit}
             className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all active:scale-95"
           >
             Submit Session
           </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/30 flex flex-col md:flex-row gap-6 items-center justify-between">
           <div className="relative w-full md:w-96">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search student name or ID..."
               className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex gap-3">
             <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                <Filter size={14} /> Filters
             </button>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white border border-blue-600 rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/10">
                <Users size={14} /> Mark Bulk
             </button>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-slate-50">
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Student Identity</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Academic Year</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Overall Attendance</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px] text-center">Current Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-all shadow-sm ${
                        student.status === 'Present' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-500 border border-red-100'
                      }`}>
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-base">{student.name}</p>
                        <p className="text-xs font-mono text-slate-400 font-bold uppercase tracking-tighter">{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest">Year {student.year}</span>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                       <div className="flex-1 min-w-[100px] h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${student.attendance > 85 ? 'bg-emerald-500' : student.attendance > 75 ? 'bg-blue-500' : 'bg-red-500'}`} 
                            style={{ width: `${student.attendance}%` }}
                          ></div>
                       </div>
                       <span className="font-black text-slate-700 w-10">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center justify-center">
                      <button 
                        onClick={() => toggleAttendance(student.id)}
                        className={`min-w-[120px] py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95 ${
                          student.status === 'Present' 
                          ? 'bg-emerald-500 text-white border border-emerald-500 shadow-emerald-500/20' 
                          : 'bg-red-500 text-white border border-red-500 shadow-red-500/20'
                        }`}
                      >
                        {student.status}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {submitted && (
        <div className="fixed bottom-10 right-10 bg-slate-900 text-white p-6 rounded-[2.5rem] shadow-2xl flex items-center gap-6 animate-slide-in-right z-50 border border-white/10">
          <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <UserCheck size={28} />
          </div>
          <div>
            <p className="font-black text-xl leading-tight">Sync Completed</p>
            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Attendance records updated in cloud</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffAttendance;