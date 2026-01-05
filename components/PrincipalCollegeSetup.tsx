import React, { useState } from 'react';
import { 
  Settings, Building2, Globe, GraduationCap, 
  Calendar, ShieldCheck, ChevronRight, Plus, 
  Mail, Phone, MapPin, Save, X, Trash2, CheckCircle2
} from 'lucide-react';

interface Department {
  name: string;
  head: string;
  staff: number;
  code: string;
}

const PrincipalCollegeSetup: React.FC = () => {
  // Institutional State
  const [collegeInfo, setCollegeInfo] = useState({
    name: "EduNexus Institute of Technology",
    domain: "edunexus.edu.in",
    email: "admin@edunexus.edu.in",
    phone: "+91 (555) 012-3456",
    address: "128 Academic Drive, Knowledge Park, Cyber City, IN"
  });

  const [departments, setDepartments] = useState<Department[]>([
    { name: 'Computer Science & Engineering', head: 'Dr. Merlin Ambrosius', staff: 24, code: 'CSE' },
    { name: 'Mechanical Engineering', head: 'Dr. Henry Ford', staff: 18, code: 'ME' },
    { name: 'Pharmacy & Medical Sciences', head: 'Dr. Sarah Smith', staff: 15, code: 'PMS' },
    { name: 'Arts & Humanities', head: 'Prof. Robert Langdon', staff: 12, code: 'ARH' },
  ]);

  const [securitySettings, setSecuritySettings] = useState({
    mfa: true,
    backups: true,
    enrollment: false
  });

  // UI State
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDept, setNewDept] = useState({ name: '', head: '', code: '' });

  const handleDeploy = () => {
    setIsSaving(true);
    // Simulate system-wide deployment
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const addDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDept.name && newDept.code) {
      setDepartments([...departments, { ...newDept, staff: 0 }]);
      setShowAddModal(false);
      setNewDept({ name: '', head: '', code: '' });
    }
  };

  const removeDepartment = (code: string) => {
    setDepartments(departments.filter(d => d.code !== code));
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in relative">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">College Infrastructure</h2>
          <p className="text-slate-500 font-medium">Global institutional settings and core configuration.</p>
        </div>
        <button 
          onClick={handleDeploy}
          disabled={isSaving}
          className={`px-8 py-4 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center gap-2 active:scale-95 ${
            isSaving ? 'bg-slate-400 cursor-wait' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/10'
          }`}
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
          ) : <Save size={18} />}
          {isSaving ? 'Deploying...' : 'Deploy Configuration'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Section: Identity */}
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10 space-y-10">
             <div>
                <h3 className="text-xl font-black text-slate-900 mb-2">Institutional Identity</h3>
                <p className="text-sm text-slate-500 font-medium">Core information visible on all official documents.</p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">College Name</label>
                   <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        value={collegeInfo.name} 
                        onChange={(e) => setCollegeInfo({...collegeInfo, name: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none font-bold" 
                      />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Domain</label>
                   <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        value={collegeInfo.domain} 
                        onChange={(e) => setCollegeInfo({...collegeInfo, domain: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none font-bold" 
                      />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Email</label>
                   <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="email" 
                        value={collegeInfo.email} 
                        onChange={(e) => setCollegeInfo({...collegeInfo, email: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none font-bold" 
                      />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Institutional Contact</label>
                   <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        value={collegeInfo.phone} 
                        onChange={(e) => setCollegeInfo({...collegeInfo, phone: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none font-bold" 
                      />
                   </div>
                </div>
             </div>

             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Physical Campus Address</label>
                <div className="relative">
                   <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                   <input 
                    type="text" 
                    value={collegeInfo.address} 
                    onChange={(e) => setCollegeInfo({...collegeInfo, address: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none font-bold" 
                   />
                </div>
             </div>
          </div>

          {/* Section: Departments */}
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
             <div className="p-10 border-b border-slate-50 bg-slate-50/20 flex items-center justify-between">
                <div>
                   <h3 className="text-xl font-black text-slate-900">Active Departments</h3>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Authorized academic divisions</p>
                </div>
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="p-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/10 active:scale-90"
                >
                   <Plus size={20} />
                </button>
             </div>
             <div className="divide-y divide-slate-50">
                {departments.map((dept, i) => (
                  <div key={i} className="p-8 hover:bg-slate-50/50 transition-all flex items-center justify-between group">
                    <div className="flex items-center gap-6">
                       <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 font-black text-lg group-hover:bg-blue-600 group-hover:text-white transition-all">
                          {dept.code}
                       </div>
                       <div>
                          <p className="text-lg font-black text-slate-900">{dept.name}</p>
                          <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-widest">HOD: {dept.head} • {dept.staff} Faculty</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => removeDepartment(dept.code)}
                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                      <ChevronRight className="text-slate-300" size={24} />
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-8">
           <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 bg-white/5 rounded-full -mr-12 -mt-12"></div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                   <Calendar size={20} className="text-blue-400" />
                </div>
                <p className="font-black text-sm">Academic Cycle</p>
              </div>
              
              <div className="space-y-6">
                 <div>
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Current Term</p>
                    <p className="text-xl font-bold tracking-tight">Autumn Semester 2023</p>
                 </div>
                 <div className="flex justify-between items-center text-xs">
                    <div className="bg-white/5 p-4 rounded-2xl flex-1 mr-2 border border-white/5">
                       <p className="text-slate-500 font-bold uppercase tracking-widest text-[8px] mb-1">Starts</p>
                       <p className="font-black">Jul 15, 2023</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl flex-1 ml-2 border border-white/5">
                       <p className="text-slate-500 font-bold uppercase tracking-widest text-[8px] mb-1">Ends</p>
                       <p className="font-black">Dec 20, 2023</p>
                    </div>
                 </div>
              </div>
              <button className="w-full mt-8 py-3 bg-blue-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-colors shadow-lg">
                 Next Term Planning
              </button>
           </div>

           <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                 <h3 className="text-lg font-black text-slate-900">Security & Compliance</h3>
                 <ShieldCheck className="text-emerald-500" />
              </div>
              <div className="space-y-6">
                {[
                  { key: 'mfa', label: 'Multi-Factor Auth', sub: 'Mandatory for Staff' },
                  { key: 'backups', label: 'Automatic Backups', sub: 'Daily Cloud Sync' },
                  { key: 'enrollment', label: 'Public Enrollment', sub: 'New Student Portal' },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-800">{s.label}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{s.sub}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={securitySettings[s.key as keyof typeof securitySettings]} 
                        onChange={() => setSecuritySettings({
                          ...securitySettings, 
                          [s.key]: !securitySettings[s.key as keyof typeof securitySettings]
                        })}
                        className="sr-only peer" 
                      />
                      <div className="w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-indigo-50 rounded-[2.5rem] p-10 border border-indigo-100 text-center">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                 <GraduationCap size={32} className="text-indigo-600" />
              </div>
              <h4 className="text-lg font-black text-indigo-900">Institutional Audit</h4>
              <p className="text-xs text-indigo-700 mt-2 leading-relaxed font-medium">Last full system audit: Oct 10, 2023. Compliance score: 98.4%.</p>
              <button className="mt-8 text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline">Download Audit PDF</button>
           </div>
        </div>
      </div>

      {/* Deployment Notification */}
      {showSuccess && (
        <div className="fixed bottom-10 right-10 bg-slate-900 text-white p-6 rounded-[2.5rem] shadow-2xl flex items-center gap-6 animate-slide-in-right z-[110] border border-white/10">
          <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <p className="font-black text-xl leading-tight">Configuration Deployed</p>
            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">All nodes synchronized successfully</p>
          </div>
        </div>
      )}

      {/* Add Department Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" 
            onClick={() => setShowAddModal(false)}
          ></div>
          <form 
            onSubmit={addDepartment}
            className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-slide-in-bottom"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-900">Add Department</h3>
                <p className="text-sm text-slate-500">Create a new academic division</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-white rounded-full transition-colors"
              >
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            <div className="p-8 space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. Civil Engineering"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-bold"
                  value={newDept.name}
                  onChange={e => setNewDept({...newDept, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Short Code</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. CIV"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-black uppercase"
                    value={newDept.code}
                    onChange={e => setNewDept({...newDept, code: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Appointed Head</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Dr. John Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-bold"
                    value={newDept.head}
                    onChange={e => setNewDept({...newDept, head: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <Plus size={20} /> Authorize Department
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default PrincipalCollegeSetup;