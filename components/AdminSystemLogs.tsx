import React, { useState } from 'react';
import { 
  FileText, Search, Filter, Download, 
  Trash2, Terminal, AlertTriangle, 
  CheckCircle, RefreshCw, Clock 
} from 'lucide-react';

const mockLogs = [
  { id: 1, time: '2023-10-27 10:45:12', user: 'Admin Master', action: 'System Configuration Updated', status: 'Success', detail: 'Changed session timeout to 120 minutes' },
  { id: 2, time: '2023-10-27 10:32:05', user: 'Prof. Alan Turing', action: 'Bulk Attendance Sync', status: 'Success', detail: 'Updated 142 student records for CS301' },
  { id: 3, time: '2023-10-27 10:15:58', user: 'Dr. James Miller', action: 'Financial Report Generated', status: 'Success', detail: 'Quarterly revenue analysis exported to PDF' },
  { id: 4, time: '2023-10-27 09:55:22', user: 'System Engine', action: 'Automated Backup Initialization', status: 'Warning', detail: 'Cloud sync delayed due to network latency' },
  { id: 5, time: '2023-10-27 08:30:10', user: 'Unauthorized Node', action: 'Failed Login Attempt', status: 'Critical', detail: 'IP 192.168.1.45 blocked after 5 attempts' },
  { id: 6, time: '2023-10-27 07:12:45', user: 'Dr. Sarah Smith', action: 'New Faculty Onboarded', status: 'Success', detail: 'Account created for Prof. Richard Dawkins' },
];

const AdminSystemLogs: React.FC = () => {
  const [logs] = useState(mockLogs);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">System Activity Audit</h2>
          <p className="text-slate-500 font-medium">Global institutional event logs and security tracking.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
            <Download size={16} /> Export Logs (.CSV)
          </button>
          <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all flex items-center gap-2">
            <RefreshCw size={16} /> Refresh Stream
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/20 flex flex-col md:flex-row gap-6 items-center justify-between">
           <div className="relative w-full md:w-96">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Filter logs by user or action..."
               className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex gap-3">
             <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 shadow-sm">
                <Filter size={14} /> Severity: All
             </button>
             <button className="p-2.5 text-slate-300 hover:text-red-600 transition-colors">
                <Trash2 size={20} />
             </button>
           </div>
        </div>

        <div className="p-8 space-y-4">
          {logs.filter(l => l.user.toLowerCase().includes(searchTerm.toLowerCase()) || l.action.toLowerCase().includes(searchTerm.toLowerCase())).map((log) => (
            <div key={log.id} className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col md:flex-row gap-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                log.status === 'Critical' ? 'bg-red-50 text-red-500' :
                log.status === 'Warning' ? 'bg-orange-50 text-orange-500' :
                'bg-emerald-50 text-emerald-500'
              }`}>
                {log.status === 'Critical' ? <Terminal size={24} /> :
                 log.status === 'Warning' ? <AlertTriangle size={24} /> :
                 <CheckCircle size={24} />}
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <h4 className="text-lg font-black text-slate-900 tracking-tight">{log.action}</h4>
                    <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                      log.status === 'Critical' ? 'bg-red-500 text-white' :
                      log.status === 'Warning' ? 'bg-orange-500 text-white' :
                      'bg-emerald-500 text-white'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400">
                    <Clock size={14} />
                    {log.time}
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-4 text-sm">
                   <div className="flex items-center gap-2 text-slate-500">
                      <span className="font-bold text-slate-900">User:</span> {log.user}
                   </div>
                   <div className="flex items-center gap-2 text-slate-400 font-medium">
                      <span className="font-bold text-slate-500">Detail:</span> {log.detail}
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 text-center bg-slate-50/30 border-t border-slate-50">
           <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-colors">
              Archive Log Stream
           </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSystemLogs;