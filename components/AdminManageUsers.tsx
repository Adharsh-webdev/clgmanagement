import React, { useState } from 'react';
import { 
  Users, UserPlus, Search, Filter, MoreVertical, 
  Shield, Trash2, Edit2, X, ChevronDown, CheckCircle2 
} from 'lucide-react';
import { UserRole } from '../types';

const initialUsers = [
  { id: 'ADM001', name: 'Admin Master', email: 'admin@edunexus.edu', role: UserRole.ADMIN, status: 'Active' },
  { id: 'PRN001', name: 'Dr. James Miller', email: 'principal@edunexus.edu', role: UserRole.PRINCIPAL, status: 'Active' },
  { id: 'HOD001', name: 'Dr. Sarah Smith', email: 'sarah.cs@edunexus.edu', role: UserRole.HOD, status: 'Active' },
  { id: 'STF001', name: 'Prof. Alan Turing', email: 'alan.t@edunexus.edu', role: UserRole.STAFF, status: 'Active' },
  { id: 'STU001', name: 'Alice Thompson', email: 'alice.t@student.edu', role: UserRole.STUDENT, status: 'Active' },
];

const AdminManageUsers: React.FC = () => {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: UserRole.STUDENT });

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const user = {
      id: `${newUser.role.slice(0, 3).toUpperCase()}${Math.floor(Math.random() * 999)}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: 'Active'
    };
    setUsers([user, ...users]);
    setShowAddModal(false);
    setNewUser({ name: '', email: '', role: UserRole.STUDENT });
  };

  const removeUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const filteredUsers = users.filter(u => 
    (selectedRole === 'All' || u.role === selectedRole) &&
    (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">User Management</h2>
          <p className="text-slate-500 font-medium">Configure institutional access and permissions.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95"
        >
          <UserPlus size={18} /> Add New User
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/20 flex flex-col md:flex-row gap-6 items-center justify-between">
           <div className="relative w-full md:w-96">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search by name, email or ID..."
               className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
             {['All', ...Object.values(UserRole)].map(role => (
               <button 
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${selectedRole === role ? 'bg-slate-900 text-white shadow-lg' : 'bg-white border border-slate-200 text-slate-400 hover:border-blue-300'}`}
               >
                 {role}
               </button>
             ))}
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-slate-50">
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">User Profile</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Access Level</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Account ID</th>
                <th className="px-10 py-5 font-black uppercase tracking-widest text-[10px]">Status</th>
                <th className="px-10 py-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-base">{user.name}</p>
                        <p className="text-xs text-slate-400 font-medium">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-2">
                      <Shield size={14} className="text-blue-500" />
                      <span className="font-black text-slate-700 text-[11px] uppercase tracking-wider">{user.role}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 font-mono text-slate-400 font-bold">{user.id}</td>
                  <td className="px-10 py-6">
                    <span className="px-4 py-1.5 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {user.status}
                    </span>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                          <Edit2 size={16} />
                       </button>
                       <button 
                        onClick={() => removeUser(user.id)}
                        className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                       >
                          <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowAddModal(false)}></div>
          <form onSubmit={handleAddUser} className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-slide-in-bottom">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-900">Add System User</h3>
                <p className="text-sm text-slate-500">Grant institutional access credentials</p>
              </div>
              <button type="button" onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white rounded-full transition-colors"><X size={20} /></button>
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 transition-all outline-none" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 transition-all outline-none" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assign Role</label>
                <div className="relative">
                  <select className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-sm font-bold focus:ring-4 focus:ring-blue-500/10 transition-all outline-none" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value as UserRole})}>
                    {Object.values(UserRole).map(role => <option key={role} value={role}>{role}</option>)}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                </div>
              </div>
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                <CheckCircle2 size={20} /> Authorize User
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminManageUsers;