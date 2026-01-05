
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell, PieChart, Pie
} from 'recharts';
import { TrendingUp, Users, CreditCard, Award, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const revenueData = [
  { month: 'Jul', amount: 45000 },
  { month: 'Aug', amount: 52000 },
  { month: 'Sep', amount: 48000 },
  { month: 'Oct', amount: 61000 },
  { month: 'Nov', amount: 55000 },
  { month: 'Dec', amount: 67000 },
];

const deptPerformance = [
  { name: 'CS', gpa: 3.6, students: 450 },
  { name: 'ME', gpa: 3.2, students: 380 },
  { name: 'EE', gpa: 3.4, students: 410 },
  { name: 'Pharma', gpa: 3.5, students: 320 },
  { name: 'Arts', gpa: 3.8, students: 290 },
];

const COLORS = ['#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#F43F5E'];

const PrincipalAnalytics: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Institutional Intelligence</h2>
          <p className="text-slate-500 font-medium">Real-time financial and academic health audit.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            Export Report (.XLSX)
          </button>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-xs font-black shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all">
            Share Insights
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <CreditCard />, label: 'Revenue (MTD)', val: '$124.5k', sub: '+12.4%', up: true },
          { icon: <Users />, label: 'Active Students', val: '4,285', sub: '+380 new', up: true },
          { icon: <Award />, label: 'Campus GPA', val: '3.48', sub: '-0.02%', up: false },
          { icon: <TrendingUp />, label: 'Placement Rate', val: '86%', sub: '+4% vs LY', up: true },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:shadow-xl transition-all">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${kpi.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
              {kpi.icon}
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{kpi.label}</p>
            <h4 className="text-3xl font-black text-slate-900 mt-1 mb-2 tracking-tighter">{kpi.val}</h4>
            <div className={`flex items-center gap-1 text-[11px] font-black ${kpi.up ? 'text-emerald-600' : 'text-red-500'}`}>
               {kpi.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
               {kpi.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-900">Fee Collection Trend</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Fiscal Year 2023-24</p>
            </div>
            <div className="flex gap-2">
              <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase">Collection Target Met</span>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#3B82F6', strokeWidth: 2 }}
                />
                <Area type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 p-20 bg-blue-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <h3 className="text-xl font-black mb-8 relative z-10">Department Efficiency</h3>
          <div className="flex-1 space-y-6 relative z-10">
             {deptPerformance.map((dept, i) => (
               <div key={i} className="space-y-2">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                   <span className="text-slate-400">{dept.name} Core Performance</span>
                   <span className="text-white">{(dept.gpa/4*100).toFixed(0)}%</span>
                 </div>
                 <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-1000" 
                      style={{ width: `${(dept.gpa/4*100)}%`, backgroundColor: COLORS[i % COLORS.length] }}
                    ></div>
                 </div>
               </div>
             ))}
          </div>
          <button className="mt-10 w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-xs font-black uppercase tracking-widest transition-all border border-white/10 backdrop-blur-md">
            Detailed Dept Audit
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10">
        <h3 className="text-xl font-black text-slate-900 mb-10">GPA vs Student Enrollment Matrix</h3>
        <div className="h-80 w-full">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={deptPerformance} barGap={12}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="students" fill="#E2E8F0" radius={[12, 12, 0, 0]} barSize={40} />
                <Bar dataKey="gpa" fill="#3B82F6" radius={[12, 12, 0, 0]} barSize={20} />
                <Legend iconType="circle" />
             </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PrincipalAnalytics;
