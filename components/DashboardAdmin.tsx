
import React from 'react';
import { Shield, Activity, HardDrive, Database, Settings, UserPlus } from 'lucide-react';

const logs = [
  { time: '10:45 AM', user: 'Admin', action: 'Modified System Settings', status: 'Success' },
  { time: '10:32 AM', user: 'Dr. Sarah (Staff)', action: 'Attendance Submission - CS301', status: 'Success' },
  { time: '10:15 AM', user: 'Principal', action: 'Generated Monthly Revenue Report', status: 'Success' },
  { time: '09:55 AM', user: 'System', action: 'Daily Database Backup', status: 'Warning' },
];

const DashboardAdmin: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">System Administrator Console</h2>
          <p className="text-slate-500">Monitor system health and audit trails.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-semibold">
            <UserPlus size={18} />
            Add User
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between">
            <Shield className="text-blue-500" />
            <span className="text-xs font-bold text-green-500">Healthy</span>
          </div>
          <p className="text-2xl font-black mt-4">Active</p>
          <p className="text-xs text-slate-500">Firewall & Security</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between">
            <Activity className="text-orange-500" />
            <span className="text-xs font-bold text-slate-400">92ms</span>
          </div>
          <p className="text-2xl font-black mt-4">99.9%</p>
          <p className="text-xs text-slate-500">System Uptime</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between">
            <HardDrive className="text-purple-500" />
            <span className="text-xs font-bold text-slate-400">42% Used</span>
          </div>
          <p className="text-2xl font-black mt-4">1.2 TB</p>
          <p className="text-xs text-slate-500">Storage Capacity</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between">
            <Database className="text-emerald-500" />
            <span className="text-xs font-bold text-green-500">Synced</span>
          </div>
          <p className="text-2xl font-black mt-4">Cloud</p>
          <p className="text-xs text-slate-500">Backup Status</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-lg">System Audit Log</h3>
            <button className="text-blue-600 text-sm font-bold">Export Logs</button>
          </div>
          <div className="divide-y divide-slate-50">
            {logs.map((log, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50">
                <div className="flex gap-4">
                  <span className="text-xs font-mono text-slate-400 w-16">{log.time}</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{log.action}</p>
                    <p className="text-xs text-slate-500">Triggered by: {log.user}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                  log.status === 'Success' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h3 className="font-bold text-lg mb-6">Quick Settings</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Maintenance Mode</p>
                <p className="text-xs text-slate-500">Disable student/staff portals</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-900"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Auto-Backup</p>
                <p className="text-xs text-slate-500">Cloud sync every 12 hours</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-900"></div>
              </label>
            </div>
            <button className="w-full mt-4 flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50">
              <Settings size={18} />
              Open Global Config
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
