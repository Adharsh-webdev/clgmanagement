import React from 'react';
import { Bell, Info, AlertTriangle, CheckCircle, Search, Mail, Filter, Trash2, MoreVertical } from 'lucide-react';

const notifications = [
  { 
    id: 1, 
    type: 'alert', 
    sender: 'HOD Computer Science', 
    title: 'Department Meeting: Curriculum Review', 
    desc: 'Mandatory meeting for all faculty members in Conference Hall A at 4:00 PM today.', 
    time: '15 mins ago', 
    unread: true 
  },
  { 
    id: 2, 
    type: 'info', 
    sender: 'System Admin', 
    title: 'Portal Maintenance Scheduled', 
    desc: 'The EduNexus portal will be down for maintenance this Sunday from 2:00 AM to 6:00 AM.', 
    time: '2 hours ago', 
    unread: true 
  },
  { 
    id: 3, 
    type: 'success', 
    sender: 'Principal Office', 
    title: 'Approval of Research Grant', 
    desc: 'Your application for the AI Research Grant (REQ-122) has been approved. Please visit the office for documentation.', 
    time: 'Yesterday', 
    unread: false 
  },
  { 
    id: 4, 
    type: 'alert', 
    sender: 'Exam Cell', 
    title: 'Question Paper Submission Deadline', 
    desc: 'Reminder to submit final question papers for the Semester 5 Mid-term exams by tomorrow 5:00 PM.', 
    time: 'Oct 25', 
    unread: false 
  },
];

const StaffNotifications: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Academic Inbox</h2>
          <p className="text-slate-500 font-medium">Internal announcements & system alerts</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
              <CheckCircle size={18} className="text-emerald-500" /> Mark All Read
           </button>
           <button className="p-3 bg-red-50 text-red-500 border border-red-100 rounded-2xl hover:bg-red-100 transition-all">
              <Trash2 size={20} />
           </button>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-slate-50/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search in messages..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/5"
            />
          </div>
          <div className="flex items-center gap-2">
            {['All', 'Unread', 'System', 'Direct'].map((f, i) => (
              <button 
                key={f} 
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'bg-white border border-slate-200 text-slate-400 hover:text-slate-600'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-50">
          {notifications.map((notif) => (
            <div key={notif.id} className={`p-8 hover:bg-slate-50/50 transition-all flex gap-6 group cursor-pointer ${notif.unread ? 'bg-blue-50/10' : ''}`}>
              <div className={`w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-105 ${
                notif.type === 'alert' ? 'bg-red-50 text-red-500' :
                notif.type === 'info' ? 'bg-blue-50 text-blue-500' :
                'bg-emerald-50 text-emerald-500'
              }`}>
                {notif.type === 'alert' ? <AlertTriangle size={24} /> :
                 notif.type === 'info' ? <Info size={24} /> :
                 <CheckCircle size={24} />}
              </div>

              <div className="flex-1 space-y-1 relative">
                {notif.unread && <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-600 rounded-full"></div>}
                <div className="flex items-center justify-between">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{notif.sender}</p>
                   <span className="text-[10px] font-bold text-slate-400">{notif.time}</span>
                </div>
                <h4 className={`text-lg font-black tracking-tight ${notif.unread ? 'text-slate-900' : 'text-slate-600'}`}>
                  {notif.title}
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
                  {notif.desc}
                </p>
                
                <div className="pt-3 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="text-[10px] font-black uppercase text-blue-600 tracking-widest hover:underline">View Attachment</button>
                   <button className="text-[10px] font-black uppercase text-slate-400 tracking-widest hover:text-red-500">Delete</button>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <button className="p-2 text-slate-300 hover:text-slate-600 rounded-full transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-8 text-center bg-slate-50/30 border-t border-slate-50">
          <button className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-colors">
            Load Older Notifications
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffNotifications;