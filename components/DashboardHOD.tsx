
import React, { useState } from 'react';
import { MOCK_FACULTY, MOCK_APPROVALS, MOCK_SYLLABUS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Check, X, Eye, TrendingUp, Users, BookOpen, ClipboardCheck } from 'lucide-react';

const performanceData = [
  { name: 'Section A', score: 85 },
  { name: 'Section B', score: 78 },
  { name: 'Section C', score: 82 },
  { name: 'Section D', score: 91 },
];

const DashboardHOD: React.FC = () => {
  const [approvals, setApprovals] = useState(MOCK_APPROVALS);

  const handleAction = (id: string, status: 'Approved' | 'Rejected') => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">Welcome, HOD Computer Science</h2>
          <p className="text-slate-500">Department overview and pending academic tasks.</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="p-2 bg-green-100 text-green-600 rounded-lg">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Attendance Today</p>
            <p className="text-lg font-bold text-slate-900">88% <span className="text-sm font-normal text-red-500 ml-1">(-2%)</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Card 1: Faculty Status */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Users size={20} className="text-blue-500" />
              Faculty Status
            </h3>
            <button className="text-xs font-semibold text-blue-500 hover:text-blue-700">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Subject</th>
                  <th className="pb-3 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {MOCK_FACULTY.map(faculty => (
                  <tr key={faculty.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 font-medium text-slate-700">{faculty.name}</td>
                    <td className="py-4 text-slate-500">{faculty.subject}</td>
                    <td className="py-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        faculty.status === 'In Class' ? 'bg-blue-100 text-blue-600' :
                        faculty.status === 'Free' ? 'bg-green-100 text-green-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {faculty.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Card 2: Performance Graph */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-6">Internal Exam Performance</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="score" fill="#3B82F6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 3: Approval Queue */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
            <ClipboardCheck size={20} className="text-orange-500" />
            Approval Queue
          </h3>
          <div className="space-y-4">
            {approvals.map(req => (
              <div key={req.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="font-semibold text-slate-900">{req.requester}</p>
                  <p className="text-xs text-slate-500">{req.type} - {req.reason}</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">{req.date}</p>
                </div>
                <div className="flex gap-2">
                  {req.status === 'Pending' ? (
                    <>
                      <button 
                        onClick={() => handleAction(req.id, 'Approved')}
                        className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all hover:scale-105"
                        title="Approve"
                      >
                        <Check size={16} />
                      </button>
                      <button 
                        onClick={() => handleAction(req.id, 'Rejected')}
                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all hover:scale-105"
                        title="Reject"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      req.status === 'Approved' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {req.status}
                    </span>
                  )}
                  <button className="p-2 bg-white border border-slate-200 text-slate-400 rounded-lg hover:text-slate-600 transition-colors">
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 4: Syllabus Progress */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <BookOpen size={20} className="text-indigo-500" />
            Syllabus Completion
          </h3>
          <div className="grid grid-cols-2 gap-6">
            {MOCK_SYLLABUS.map(subject => (
              <div key={subject.subject} className="flex flex-col items-center text-center p-4 border border-slate-50 rounded-xl bg-slate-50/30">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="40" cy="40" r="34"
                      stroke="currentColor" strokeWidth="8" fill="transparent"
                      className="text-slate-200"
                    />
                    <circle
                      cx="40" cy="40" r="34"
                      stroke="currentColor" strokeWidth="8" fill="transparent"
                      strokeDasharray={213.6}
                      strokeDashoffset={213.6 - (213.6 * subject.progress) / 100}
                      className="text-indigo-500 transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <span className="absolute text-sm font-bold text-slate-800">{subject.progress}%</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-700">{subject.subject}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHOD;
