import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardAdmin from './components/DashboardAdmin';
import AdminManageUsers from './components/AdminManageUsers';
import AdminSystemLogs from './components/AdminSystemLogs';
import AdminSettings from './components/AdminSettings';
import DashboardPrincipal from './components/DashboardPrincipal';
import PrincipalFacultyList from './components/PrincipalFacultyList';
import PrincipalAnalytics from './components/PrincipalAnalytics';
import PrincipalCollegeSetup from './components/PrincipalCollegeSetup';
import DashboardHOD from './components/DashboardHOD';
import HODFacultyStatus from './components/HODFacultyStatus';
import HODCurriculum from './components/HODCurriculum';
import HODStudyMaterials from './components/HODStudyMaterials';
import DashboardStaff from './components/DashboardStaff';
import StaffAttendance from './components/StaffAttendance';
import StaffCourseProgress from './components/StaffCourseProgress';
import StaffNotifications from './components/StaffNotifications';
import DashboardStudent from './components/DashboardStudent';
import StudentTimetable from './components/StudentTimetable';
import StudentAttendance from './components/StudentAttendance';
import StudentFees from './components/StudentFees';
import { UserRole, User } from './types';
import { LogIn, UserPlus, ArrowRight, Mail, Lock, User as UserIcon, ShieldCheck, Info } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activePage, setActivePage] = useState('dash');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.STUDENT);
  const [error, setError] = useState('');

  // Persist session
  useEffect(() => {
    const savedUser = localStorage.getItem('edunexus_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) {
      setError('Please fill all fields');
      return;
    }
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      role: selectedRole,
      department: 'General'
    };
    
    setCurrentUser(newUser);
    localStorage.setItem('edunexus_user', JSON.stringify(newUser));
    localStorage.setItem(`auth_${email}`, JSON.stringify({ password, user: newUser }));
    setError('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const stored = localStorage.getItem(`auth_${email}`);
    if (stored) {
      const { password: storedPassword, user } = JSON.parse(stored);
      if (storedPassword === password) {
        setCurrentUser(user);
        localStorage.setItem('edunexus_user', JSON.stringify(user));
        setError('');
        return;
      }
    }
    setError('Invalid credentials. (Try registering first!)');
  };

  const logout = () => {
    localStorage.removeItem('edunexus_user');
    setCurrentUser(null);
    setActivePage('dash');
  };

  const renderModule = () => {
    if (!currentUser) return null;

    // Student Specific Routes
    if (currentUser.role === UserRole.STUDENT) {
      switch (activePage) {
        case 'dash': return <DashboardStudent />;
        case 'time': return <StudentTimetable />;
        case 'my-att': return <StudentAttendance />;
        case 'fees': return <StudentFees />;
      }
    }

    // Staff Specific Routes
    if (currentUser.role === UserRole.STAFF) {
      switch (activePage) {
        case 'dash': return <DashboardStaff />;
        case 'att': return <StaffAttendance />;
        case 'prog': return <StaffCourseProgress />;
        case 'notif': return <StaffNotifications />;
      }
    }

    // HOD Specific Routes
    if (currentUser.role === UserRole.HOD) {
      switch (activePage) {
        case 'dash': return <DashboardHOD />;
        case 'fac-status': return <HODFacultyStatus />;
        case 'approvals': return <DashboardHOD />; 
        case 'cur': return <HODCurriculum />;
        case 'materials': return <HODStudyMaterials />;
      }
    }

    // Principal Specific Routes
    if (currentUser.role === UserRole.PRINCIPAL) {
      switch (activePage) {
        case 'dash': return <DashboardPrincipal />;
        case 'fac': return <PrincipalFacultyList />;
        case 'stats': return <PrincipalAnalytics />;
        case 'setup': return <PrincipalCollegeSetup />;
      }
    }

    // Admin Specific Routes
    if (currentUser.role === UserRole.ADMIN) {
      switch (activePage) {
        case 'dash': return <DashboardAdmin />;
        case 'users': return <AdminManageUsers />;
        case 'logs': return <AdminSystemLogs />;
        case 'settings': return <AdminSettings />;
      }
    }

    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-in">
        <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-blue-500 mb-6 border border-slate-100">
          <Info size={32} />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
          Module Under Construction
        </h2>
        <p className="text-slate-500 mt-4 max-w-md mx-auto leading-relaxed">
          This subsystem is scheduled for release in the next deployment cycle.
        </p>
        <button 
          onClick={() => setActivePage('dash')}
          className="mt-8 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
        >
          Return to Dashboard
        </button>
      </div>
    );
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400 rounded-full blur-[140px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400 rounded-full blur-[140px]"></div>
        </div>
        
        <div className="max-w-xl w-full flex flex-col items-center relative z-10">
          <div className="mb-8 text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-[2rem] flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-blue-600/30">
              <span className="text-white font-black text-4xl">E</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">EDUNEXUS CMS</h1>
            <p className="text-slate-500 font-medium">Unified Institutional Intelligence</p>
          </div>

          <div className="w-full bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 overflow-hidden animate-fade-in">
            <div className="flex border-b border-slate-100">
              <button 
                onClick={() => {setAuthMode('login'); setError('');}}
                className={`flex-1 py-5 font-bold transition-all ${authMode === 'login' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-slate-400'}`}
              >
                Sign In
              </button>
              <button 
                onClick={() => {setAuthMode('signup'); setError('');}}
                className={`flex-1 py-5 font-bold transition-all ${authMode === 'signup' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/30' : 'text-slate-400'}`}
              >
                Register
              </button>
            </div>

            <form onSubmit={authMode === 'login' ? handleLogin : handleSignup} className="p-10 space-y-5">
              {error && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold">
                  <ShieldCheck size={18} />
                  {error}
                </div>
              )}

              {authMode === 'signup' && (
                <>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" value={name} onChange={e => setName(e.target.value)}
                      placeholder="Full Name" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none" 
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Select Your Role</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {Object.values(UserRole).map(role => (
                        <button
                          key={role} type="button"
                          onClick={() => setSelectedRole(role)}
                          className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${selectedRole === role ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300'}`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Institutional Email" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none" 
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Password" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none" 
                />
              </div>

              <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-slate-900/10 hover:bg-slate-800 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-3">
                {authMode === 'login' ? <LogIn size={20} /> : <UserPlus size={20} />}
                {authMode === 'login' ? 'Access Workspace' : 'Create Account'}
              </button>
            </form>
          </div>
          <p className="mt-8 text-slate-400 text-sm font-medium">© 2024 EduNexus Institutional Systems v3.0</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50/50">
      <Sidebar 
        role={currentUser.role} 
        activePage={activePage} 
        onPageChange={setActivePage} 
        onLogout={logout} 
      />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header role={currentUser.role} userName={currentUser.name} />
        <main className="flex-1">
          {renderModule()}
        </main>
      </div>
    </div>
  );
};

export default App;