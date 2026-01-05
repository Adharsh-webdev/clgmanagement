import React from 'react';
import { MOCK_SYLLABUS } from '../constants';
import { Book, CheckCircle2, AlertCircle, FileText, ChevronRight, TrendingUp } from 'lucide-react';

const HODCurriculum: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Curriculum Tracking</h2>
          <p className="text-slate-500 font-medium">Syllabus compliance and completion monitoring</p>
        </div>
        <div className="flex gap-3">
           <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all">
              Export Syllabus Repo
           </button>
           <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-xs font-black shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all">
              Update Milestones
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {MOCK_SYLLABUS.map((item) => (
          <div key={item.subject} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 flex flex-col md:flex-row gap-8 hover:shadow-xl transition-all">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                  <Book size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">{item.subject}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sem 5 • Computer Science</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-black text-slate-500 uppercase tracking-wider">
                  <span>Syllabus Completion</span>
                  <span className="text-slate-900">{item.progress}%</span>
                </div>
                <div className="w-full h-3 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      item.progress > 80 ? 'bg-emerald-500' : item.progress > 50 ? 'bg-blue-500' : 'bg-orange-500'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <CheckCircle2 size={14} className="text-emerald-500" />
                  Unit 1-3 Verified
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <AlertCircle size={14} className="text-orange-500" />
                  Unit 4 Overdue
                </div>
              </div>
            </div>

            <div className="w-px bg-slate-100 hidden md:block"></div>

            <div className="flex flex-col justify-center gap-3">
              <button className="px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-[10px] font-black uppercase text-slate-600 tracking-widest transition-colors flex items-center justify-center gap-2">
                <FileText size={14} /> Lesson Plan
              </button>
              <button className="px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-[10px] font-black uppercase text-slate-600 tracking-widest transition-colors flex items-center justify-center gap-2">
                <TrendingUp size={14} /> Analytics
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1 space-y-4">
           <h3 className="text-2xl font-black">Curriculum Health Summary</h3>
           <p className="text-slate-400 font-medium leading-relaxed">
             Overall department syllabus completion is at <span className="text-white font-bold">63%</span>. Data Structures is leading at 85%, while Operating Systems requires immediate administrative attention.
           </p>
           <button className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">
              Audit Delayed Subjects <ChevronRight size={18} />
           </button>
        </div>
        <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
           <div className="bg-white/5 backdrop-blur-sm p-6 rounded-[2rem] border border-white/10 text-center">
              <p className="text-4xl font-black text-emerald-400">92%</p>
              <p className="text-[10px] font-black uppercase text-slate-400 mt-2 tracking-widest">Faculty Compliance</p>
           </div>
           <div className="bg-white/5 backdrop-blur-sm p-6 rounded-[2rem] border border-white/10 text-center">
              <p className="text-4xl font-black text-blue-400">14</p>
              <p className="text-[10px] font-black uppercase text-slate-400 mt-2 tracking-widest">Active Courses</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HODCurriculum;