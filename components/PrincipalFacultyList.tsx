
import React, { useState } from 'react';
import { MOCK_FACULTY } from '../constants';
import { Search, Filter, Phone, Mail, MoreHorizontal, UserCheck, Star, Users } from 'lucide-react';

const PrincipalFacultyList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');

  const depts = ['All Departments', ...new Set(MOCK_FACULTY.map(f => f.department))];

  const filteredFaculty = MOCK_FACULTY.filter(f => 
    (selectedDept === 'All Departments' || f.department === selectedDept) &&
    (f.name.toLowerCase().includes(searchTerm.toLowerCase()) || f.subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic">Institutional Faculty</h2>
          <p className="text-slate-500 font-medium">Global staff directory and performance monitoring.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-6">
              <div className="text-center">
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Total Staff</p>
                 <p className="text-2xl font-black text-slate-900 leading-tight">{MOCK_FACULTY.length}</p>
              </div>
              <div className="w-px h-10 bg-slate-100"></div>
              <div className="text-center">
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">On Leave</p>
                 <p className="text-2xl font-black text-red-500 leading-tight">{MOCK_FACULTY.filter(f => f.status === 'On Leave').length}</p>
              </div>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/20 flex flex-col md:flex-row gap-6 items-center justify-between">
           <div className="relative w-full md:w-96">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search faculty by name or subject..."
               className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/5 transition-all"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex gap-3 overflow-x-auto w-full md:w-auto">
             {depts.map(dept => (
               <button 
                key={dept}
                onClick={() => setSelectedDept(dept as string)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${selectedDept === dept ? 'bg-slate-900 text-white shadow-lg' : 'bg-white border border-slate-200 text-slate-500 hover:border-blue-300'}`}
               >
                 {dept}
               </button>
             ))}
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-slate-50">
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Academic Profile</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Department</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Subject Expertise</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Status</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px] text-right">Coordination</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredFaculty.map((faculty) => (
                <tr key={faculty.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        {faculty.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-base">{faculty.name}</p>
                        <p className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-tighter">ID: {faculty.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="font-bold text-slate-700">{faculty.department}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-slate-500 font-medium italic">
                    {faculty.subject}
                  </td>
                  <td className="px-10 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      faculty.status === 'In Class' ? 'bg-blue-100 text-blue-600' :
                      faculty.status === 'Free' ? 'bg-emerald-100 text-emerald-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {faculty.status}
                    </span>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <div className="flex items-center justify-end gap-3">
                       <button className="p-2.5 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                          <Phone size={16} />
                       </button>
                       <button className="p-2.5 bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                          <Mail size={16} />
                       </button>
                       <button className="p-2.5 bg-slate-50 text-slate-300 hover:text-slate-600 rounded-xl transition-all">
                          <MoreHorizontal size={18} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PrincipalFacultyList;
