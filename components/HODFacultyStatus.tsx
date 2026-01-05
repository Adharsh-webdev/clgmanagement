import React, { useState } from 'react';
import { MOCK_FACULTY as initialFaculty } from '../constants';
import { 
  User, 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  UserCheck, 
  MessageSquare, 
  X, 
  UserPlus, 
  BookOpen,
  ChevronDown,
  ShieldCheck
} from 'lucide-react';

const HODFacultyStatus: React.FC = () => {
  const [facultyList, setFacultyList] = useState(initialFaculty);
  const [showOnboardModal, setShowOnboardModal] = useState(false);
  const [newFaculty, setNewFaculty] = useState({
    name: '',
    subject: '',
    role: 'Staff',
    contact: ''
  });

  const handleOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    const facultyMember: any = {
      id: 'F' + (facultyList.length + 1).toString().padStart(3, '0'),
      name: newFaculty.name,
      status: 'Free',
      subject: newFaculty.subject || 'Academic Expert',
    };
    setFacultyList([...facultyList, facultyMember]);
    setShowOnboardModal(false);
    setNewFaculty({ name: '', subject: '', role: 'Staff', contact: '' });
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in relative">
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Department Faculty</h2>
        <p className="text-slate-500 font-medium">Real-time status and coordination portal for Computer Science</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {facultyList.map((faculty) => (
          <div key={faculty.id} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="flex items-start justify-between mb-6">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-2xl text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                {faculty.name.charAt(0)}
              </div>
              <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                faculty.status === 'In Class' ? 'bg-blue-100 text-blue-600' :
                faculty.status === 'Free' ? 'bg-emerald-100 text-emerald-600' :
                'bg-red-100 text-red-600'
              }`}>
                {faculty.status}
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-1">{faculty.name}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{faculty.subject} Specialist</p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                <Clock size={16} className="text-slate-400" />
                <span>Next Session: 02:00 PM</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                <MapPin size={16} className="text-slate-400" />
                <span>Room 402 • Academic Block A</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors">
                <Phone size={14} /> Call
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors">
                <MessageSquare size={14} /> Message
              </button>
            </div>
          </div>
        ))}
        
        {/* Add New Faculty Card */}
        <button 
          onClick={() => setShowOnboardModal(true)}
          className="bg-slate-50 rounded-[2.5rem] p-8 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-4 group hover:bg-white hover:border-blue-400 transition-all active:scale-95 min-h-[300px]"
        >
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-blue-500 shadow-sm transition-colors">
            <UserPlus size={32} />
          </div>
          <div className="text-center">
            <p className="font-black text-slate-900">Onboard Faculty</p>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Register New Academic Staff</p>
          </div>
        </button>
      </div>

      {/* Onboard Modal */}
      {showOnboardModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" 
            onClick={() => setShowOnboardModal(false)}
          ></div>
          <form 
            onSubmit={handleOnboard}
            className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-slide-in-bottom"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-900">Register New Staff</h3>
                <p className="text-sm text-slate-500">Internal institutional onboarding</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowOnboardModal(false)}
                className="p-2 hover:bg-white rounded-full transition-colors shadow-sm"
              >
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Dr. Robert Langdon"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all"
                    value={newFaculty.name}
                    onChange={e => setNewFaculty({...newFaculty, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Specialization</label>
                  <div className="relative">
                    <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="e.g. Deep Learning"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all"
                      value={newFaculty.subject}
                      onChange={e => setNewFaculty({...newFaculty, subject: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Staff Role</label>
                  <div className="relative">
                    <select 
                      className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-2xl py-3.5 px-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all pr-10 cursor-pointer"
                      value={newFaculty.role}
                      onChange={e => setNewFaculty({...newFaculty, role: e.target.value})}
                    >
                      <option>Staff</option>
                      <option>Assistant Professor</option>
                      <option>Associate Professor</option>
                      <option>Professor</option>
                      <option>Lab Assistant</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Institutional Contact</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    required
                    type="email" 
                    placeholder="staff.name@edunexus.edu"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all"
                    value={newFaculty.contact}
                    onChange={e => setNewFaculty({...newFaculty, contact: e.target.value})}
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex gap-4">
                <div className="p-2.5 bg-white rounded-xl shadow-sm text-blue-600 self-start">
                   <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-black text-blue-900 uppercase tracking-widest mb-1">Access Credentials</p>
                  <p className="text-xs text-blue-700 leading-relaxed font-medium">
                    A temporary login password and verification link will be sent to the registered email address upon confirmation.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-slate-900/10 hover:bg-slate-800 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
              >
                <UserCheck size={20} /> Confirm Onboarding
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default HODFacultyStatus;