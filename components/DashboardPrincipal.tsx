
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Sparkles, TrendingUp } from 'lucide-react';
import { getAIInsights } from '../services/geminiService';

const attendanceData = [
  { name: 'Engineering', value: 92 },
  { name: 'Pharmacy', value: 85 },
  { name: 'Arts', value: 78 },
  { name: 'Science', value: 88 },
];

const trendData = [
  { month: 'Jan', attendance: 85, pass: 80 },
  { month: 'Feb', attendance: 88, pass: 82 },
  { month: 'Mar', attendance: 82, pass: 85 },
  { month: 'Apr', attendance: 90, pass: 89 },
  { month: 'May', attendance: 95, pass: 92 },
];

const COLORS = ['#3B82F6', '#22C55E', '#F59E0B', '#EF4444'];

const DashboardPrincipal: React.FC = () => {
  const [insights, setInsights] = useState<string>('');
  const [loadingInsights, setLoadingInsights] = useState(false);

  const fetchInsights = async () => {
    setLoadingInsights(true);
    const context = `Overall college attendance is 88%. Engineering is highest at 92%. Monthly trends show improvement in both attendance and pass rates from Jan to May.`;
    const res = await getAIInsights(context);
    setInsights(res);
    setLoadingInsights(false);
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <div className="p-8 space-y-8 animate-slide-in-bottom">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">Principal's Executive View</h2>
          <p className="text-slate-500">Global academic and administrative performance monitoring.</p>
        </div>
        <button 
          onClick={fetchInsights}
          disabled={loadingInsights}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-slate-800 active:scale-95 transition-all disabled:opacity-50"
        >
          <Sparkles size={18} className={loadingInsights ? 'animate-pulse text-blue-400' : 'text-blue-400'} />
          {loadingInsights ? 'AI is analyzing...' : 'Refresh AI Strategy'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Stats Column */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Total Enrollment</p>
            <div className="flex items-end justify-between mt-1">
              <h4 className="text-3xl font-black text-slate-900 tracking-tight">4,285</h4>
              <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-bold">+12.4%</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Global Placement Rate</p>
            <div className="flex items-end justify-between mt-1">
              <h4 className="text-3xl font-black text-slate-900 tracking-tight">82%</h4>
              <div className="p-1 bg-blue-50 rounded text-blue-600"><TrendingUp size={16} /></div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-sm font-medium">Avg. Pass Ratio</p>
            <div className="flex items-end justify-between mt-1">
              <h4 className="text-3xl font-black text-slate-900 tracking-tight">76.4%</h4>
              <span className="text-red-500 bg-red-50 px-2 py-0.5 rounded text-xs font-bold">-2.1%</span>
            </div>
          </div>
        </div>

        {/* Center: Attendance Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-4 text-slate-800">Attendance by Department</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={attendanceData} 
                  innerRadius={65} 
                  outerRadius={85} 
                  paddingAngle={8} 
                  dataKey="value"
                  stroke="none"
                >
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: AI Summary */}
        <div className="bg-slate-900 text-white p-7 rounded-3xl shadow-xl shadow-slate-200 flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 bg-blue-500/10 rounded-full -mr-10 -mt-10 blur-2xl group-hover:bg-blue-500/20 transition-all duration-1000"></div>
          
          <div className="flex items-center gap-2 mb-5 relative z-10">
            <Sparkles className="text-blue-400" size={22} />
            <h3 className="text-lg font-bold">Gemini Academic Insights</h3>
          </div>
          
          <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-2xl p-5 text-sm leading-relaxed overflow-y-auto scrollbar-hide border border-white/10 relative z-10">
            {loadingInsights ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-400">
                <div className="w-8 h-8 border-3 border-blue-500/30 border-t-blue-400 rounded-full animate-spin"></div>
                <p className="font-medium">Distilling data points...</p>
              </div>
            ) : (
              <div className="text-slate-300 font-light space-y-3">
                {insights ? (
                  insights.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))
                ) : (
                  <p>Click "Refresh AI Strategy" for latest insights.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Chart */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold text-slate-800">Quarterly Institutional Growth Trend</h3>
          <div className="flex gap-4">
             <div className="flex items-center gap-2 text-xs font-bold text-blue-500">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span> Attendance
             </div>
             <div className="flex items-center gap-2 text-xs font-bold text-green-500">
                <span className="w-3 h-3 rounded-full bg-green-500"></span> Academic Pass
             </div>
          </div>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="attendance" 
                stroke="#3B82F6" 
                strokeWidth={4} 
                dot={{r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff'}} 
                activeDot={{r: 7}} 
              />
              <Line 
                type="monotone" 
                dataKey="pass" 
                stroke="#22C55E" 
                strokeWidth={4} 
                dot={{r: 4, fill: '#22C55E', strokeWidth: 2, stroke: '#fff'}} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPrincipal;
