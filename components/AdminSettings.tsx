import React, { useState } from 'react';
import { 
  Settings, Shield, Database, Bell, 
  Cpu, HardDrive, Save, CheckCircle2, 
  Cloud, Lock, Smartphone 
} from 'lucide-react';

const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    maintenance: false,
    mfa: true,
    backups: true,
    notifications: true,
    sessionTimeout: '120',
    backupFrequency: 'Daily'
  });

  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">System Configuration</h2>
          <p className="text-slate-500 font-medium">Global parameters and security protocols.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={`px-8 py-4 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center gap-2 active:scale-95 ${
            isSaving ? 'bg-slate-400 cursor-wait' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/10'
          }`}
        >
          {isSaving ? <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : <Save size={18} />}
          {isSaving ? 'Saving...' : 'Commit Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10 space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                 <Cpu size={24} />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Performance & Access</h3>
                <p className="text-sm text-slate-500 font-medium">Core engine and session management.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-black text-slate-900">Maintenance Mode</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Restrict Portal Access</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.maintenance} 
                      onChange={() => setSettings({...settings, maintenance: !settings.maintenance})} 
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-slate-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-black text-slate-900">System Notifications</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Global Broadcast Alerts</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.notifications} 
                      onChange={() => setSettings({...settings, notifications: !settings.notifications})} 
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-slate-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Session Timeout (Minutes)</label>
                   <input 
                    type="number" 
                    value={settings.sessionTimeout} 
                    onChange={e => setSettings({...settings, sessionTimeout: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none" 
                   />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10 space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                 <Database size={24} />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Data & Redundancy</h3>
                <p className="text-sm text-slate-500 font-medium">Cloud storage and disaster recovery.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Cloud className="text-blue-500" />
                    <div>
                      <p className="text-sm font-black text-slate-900">Automated Cloud Backups</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Off-site Synchronization</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.backups} 
                      onChange={() => setSettings({...settings, backups: !settings.backups})} 
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-slate-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Backup Frequency</label>
                 <select 
                  value={settings.backupFrequency} 
                  onChange={e => setSettings({...settings, backupFrequency: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-5 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none"
                 >
                   <option>Every 6 Hours</option>
                   <option>Every 12 Hours</option>
                   <option>Daily</option>
                   <option>Weekly</option>
                 </select>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-12 bg-white/5 rounded-full -mr-12 -mt-12"></div>
             <div className="flex items-center gap-3 mb-8">
               <Shield size={20} className="text-emerald-400" />
               <p className="font-black text-sm uppercase tracking-widest">Advanced Security</p>
             </div>
             
             <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="text-slate-400" />
                    <p className="text-sm font-bold">Enforce 2FA</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.mfa} 
                    onChange={() => setSettings({...settings, mfa: !settings.mfa})}
                    className="w-5 h-5 accent-emerald-500" 
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock className="text-slate-400" />
                    <p className="text-sm font-bold">Password Expiry</p>
                  </div>
                  <span className="text-[10px] font-black uppercase text-slate-500">90 Days</span>
                </div>
             </div>
             <button className="w-full mt-10 py-4 bg-white/10 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/20 transition-all">
                Security Audit Log
             </button>
          </div>

          <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm space-y-8">
             <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-900 tracking-tight">System Resources</h3>
                <HardDrive className="text-blue-500" />
             </div>
             <div className="space-y-6">
               <div className="space-y-2">
                 <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 tracking-widest">
                   <span>Server Load</span>
                   <span>42%</span>
                 </div>
                 <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                   <div className="w-[42%] h-full bg-blue-500 rounded-full"></div>
                 </div>
               </div>
               <div className="space-y-2">
                 <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 tracking-widest">
                   <span>Storage Used</span>
                   <span>1.2TB / 5TB</span>
                 </div>
                 <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                   <div className="w-[24%] h-full bg-emerald-500 rounded-full"></div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed bottom-10 right-10 bg-slate-900 text-white p-6 rounded-[2.5rem] shadow-2xl flex items-center gap-6 animate-slide-in-right z-[110] border border-white/10">
          <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <p className="font-black text-xl leading-tight">Config Updated</p>
            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Institutional parameters applied</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;