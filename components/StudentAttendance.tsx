import React from 'react';
import { CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react';

const subjects = [
  { name: 'Data Structures', total: 42, present: 38, percentage: 90.4, status: 'Safe' },
  { name: 'Discrete Math', total: 38, present: 36, percentage: 94.7, status: 'Excellent' },
  { name: 'Operating Systems', total: 40, present: 32, percentage: 80.0, status: 'Critical' },
  { name: 'Web Dev', total: 24, present: 22, percentage: 91.6, status: 'Safe' },
  { name: 'DBMS', total: 35, present: 33, percentage: 94.2, status: 'Excellent' },
];

const StudentAttendance: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Attendance Analytics</h2>
          <p className="text-slate-500 font-medium">Overall Semester Attendance: <span className="text-blue-600 font-black">90.2%</span></p>
        </div>
        <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl flex items-center gap-4">
          <AlertCircle className="text-orange-500" />
          <p className="text-sm font-bold text-orange-700">Missing 2 more classes in OS will drop you below 75% threshold.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((sub) => (
          <div key={sub.name} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-slate-900">{sub.name}</h4>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                sub.status === 'Excellent' ? 'bg-emerald-100 text-emerald-600' :
                sub.status === 'Safe' ? 'bg-blue-100 text-blue-600' :
                'bg-red-100 text-red-600'
              }`}>
                {sub.status}
              </span>
            </div>
            
            <div className="flex items-end gap-2 mb-6">
              <span className="text-4xl font-black text-slate-900">{sub.percentage}%</span>
              <span className="text-xs text-slate-400 font-bold mb-1.5 uppercase tracking-widest">Attendance</span>
            </div>

            <div className="space-y-3">
              <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${sub.percentage > 90 ? 'bg-emerald-500' : sub.percentage > 85 ? 'bg-blue-500' : 'bg-red-500'}`}
                  style={{ width: `${sub.percentage}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                <span>{sub.present} Attended</span>
                <span>{sub.total - sub.present} Missed</span>
              </div>
            </div>

            <button className="w-full mt-6 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2">
              <Info size={14} /> Full Log
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Attendance History (Oct 2023)</h3>
        <div className="grid grid-cols-7 gap-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => (
            <div key={d} className="text-center text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">{d}</div>
          ))}
          {Array.from({ length: 31 }).map((_, i) => (
            <div 
              key={i} 
              className={`aspect-square rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                i % 7 === 6 || i % 7 === 5 ? 'text-slate-300' : 
                i === 24 || i === 12 ? 'bg-red-50 text-red-500' : 
                'bg-emerald-50 text-emerald-600'
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;