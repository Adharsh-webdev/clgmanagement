import React from 'react';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CheckSquare, 
  Bell, 
  Settings, 
  FileText, 
  LogOut,
  Calendar,
  CreditCard,
  FileBox
} from 'lucide-react';

interface SidebarProps {
  role: UserRole;
  activePage: string;
  onPageChange: (page: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activePage, onPageChange, onLogout }) => {
  const getMenuItems = () => {
    const common = [{ icon: <LayoutDashboard size={20} />, label: 'Dashboard', id: 'dash' }];
    
    switch (role) {
      case UserRole.ADMIN:
        return [...common, 
          { icon: <Users size={20} />, label: 'Manage Users', id: 'users' },
          { icon: <FileText size={20} />, label: 'System Logs', id: 'logs' },
          { icon: <Settings size={20} />, label: 'Settings', id: 'settings' }];
      case UserRole.PRINCIPAL:
        return [...common, 
          { icon: <Users size={20} />, label: 'Faculty List', id: 'fac' },
          { icon: <FileText size={20} />, label: 'Analytics', id: 'stats' },
          { icon: <Settings size={20} />, label: 'College Setup', id: 'setup' }];
      case UserRole.HOD:
        return [...common, 
          { icon: <Users size={20} />, label: 'Faculty Status', id: 'fac-status' },
          { icon: <CheckSquare size={20} />, label: 'Approval Queue', id: 'approvals' },
          { icon: <BookOpen size={20} />, label: 'Curriculum', id: 'cur' },
          { icon: <FileBox size={20} />, label: 'Study Materials', id: 'materials' }];
      case UserRole.STAFF:
        return [...common, 
          { icon: <CheckSquare size={20} />, label: 'Take Attendance', id: 'att' },
          { icon: <BookOpen size={20} />, label: 'Course Progress', id: 'prog' },
          { icon: <Bell size={20} />, label: 'Notifications', id: 'notif' }];
      case UserRole.STUDENT:
        return [...common, 
          { icon: <Calendar size={20} />, label: 'Timetable', id: 'time' },
          { icon: <CheckSquare size={20} />, label: 'My Attendance', id: 'my-att' },
          { icon: <CreditCard size={20} />, label: 'Fees Status', id: 'fees' }];
      default:
        return common;
    }
  };

  return (
    <div className="w-64 bg-[#1E293B] h-screen text-white flex flex-col fixed left-0 top-0 z-50 shadow-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold shadow-lg shadow-blue-500/20">E</div>
        <h1 className="text-xl font-bold tracking-tight">EduNexus</h1>
      </div>

      <nav className="flex-1 mt-4 overflow-y-auto scrollbar-hide">
        {getMenuItems().map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-all duration-200 group ${
              activePage === item.id 
              ? 'bg-blue-600 text-white' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className={`transition-colors ${activePage === item.id ? 'text-white' : 'text-slate-500 group-hover:text-white'}`}>
              {item.icon}
            </span>
            <span className="text-sm font-semibold">{item.label}</span>
            {activePage === item.id && (
              <div className="ml-auto w-1 h-4 bg-white rounded-full"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all duration-200"
        >
          <LogOut size={18} />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;