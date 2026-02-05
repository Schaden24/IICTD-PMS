
import React, { useMemo, useState } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, Legend
} from 'recharts';
import { 
  Calendar, CheckCircle, Clock, AlertCircle, ChevronDown, 
  ShieldCheck, TrendingUp, Layers, Activity, 
  Shield, ArrowUpRight, Filter, XCircle
} from 'lucide-react';
import { SidebarTab, PMSRecord } from '../types';

interface DashboardProps {
  setActiveTab: (tab: SidebarTab) => void;
  records: PMSRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveTab, records }) => {
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>(new Date().getFullYear().toString());

  // --- Filter Logic ---
  const filteredRecords = useMemo(() => {
    return records.filter(r => {
      const date = new Date(r.dateReported);
      const monthMatch = selectedMonth === 'All' || 
        date.toLocaleString('default', { month: 'long' }) === selectedMonth;
      const yearMatch = selectedYear === 'All' || 
        date.getFullYear().toString() === selectedYear;
      return monthMatch && yearMatch;
    });
  }, [records, selectedMonth, selectedYear]);

  // --- Dynamic Data Calculations based on filteredRecords ---

  const tasksByService = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredRecords.forEach(r => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredRecords]);

  const tasksByStatus = useMemo(() => {
    const counts: Record<string, number> = { 'Resolved': 0, 'On Progress': 0, 'On Hold': 0, 'Cancelled': 0 };
    filteredRecords.forEach(r => {
      counts[r.status] = (counts[r.status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredRecords]);

  const last7DaysData = useMemo(() => {
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayLabel = `${d.getMonth() + 1}/${d.getDate().toString().padStart(2, '0')}`;
      const dayRecords = filteredRecords.filter(r => r.dateReported === dateStr);
      const resolved = dayRecords.filter(r => r.status === 'Resolved').length;
      const completion = dayRecords.length > 0 ? (resolved / dayRecords.length) * 100 : 0;
      result.push({ date: dayLabel, completion });
    }
    return result;
  }, [filteredRecords]);

  const tasksByDept = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredRecords.forEach(r => { counts[r.department] = (counts[r.department] || 0) + 1; });
    return Object.entries(counts)
      .map(([dept, tasks]) => ({ dept, tasks }))
      .sort((a, b) => b.tasks - a.tasks)
      .slice(0, 8);
  }, [filteredRecords]);

  const tasksByEngineer = useMemo(() => {
    const dataMap: Record<string, { name: string, completed: number, notCompleted: number, cancelled: number }> = {};
    filteredRecords.forEach(r => {
      if (!dataMap[r.engineer]) {
        dataMap[r.engineer] = { name: r.engineer.split(' ')[0], completed: 0, notCompleted: 0, cancelled: 0 };
      }
      if (r.status === 'Resolved') dataMap[r.engineer].completed += 1;
      else if (r.status === 'Cancelled') dataMap[r.engineer].cancelled += 1;
      else dataMap[r.engineer].notCompleted += 1;
    });
    return Object.values(dataMap);
  }, [filteredRecords]);

  const totalResolved = filteredRecords.filter(r => r.status === 'Resolved').length;
  const ongoingCount = filteredRecords.filter(r => r.status === 'On Progress').length;
  const onHoldCount = filteredRecords.filter(r => r.status === 'On Hold').length;
  const cancelledCount = filteredRecords.filter(r => r.status === 'Cancelled').length;
  const overallPercentage = filteredRecords.length > 0 ? Math.round((totalResolved / filteredRecords.length) * 100) : 0;

  const SERVICE_COLORS = ['#4F46E5', '#818CF8', '#C084FC', '#F472B6', '#10B981', '#F59E0B'];
  const STATUS_COLORS: Record<string, string> = {
    'Resolved': '#10B981',
    'On Progress': '#3B82F6',
    'On Hold': '#F59E0B',
    'Cancelled': '#64748B'
  };

  const months = ["All", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const years = ["All", "2024", "2025", "2026"];

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (overallPercentage / 100) * circumference;

  return (
    <div className="h-full overflow-y-auto p-4 bg-[#F8FAFC] font-sans selection:bg-indigo-100">
      {/* Header Section */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">
              Infrastructure Command
            </h2>
            <div className="flex items-center gap-2 mt-1">
               <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-r border-slate-200 pr-2">
                 <Activity className="w-3 h-3" /> System Health
               </span>
               <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                 <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                 Operational Compliance: {overallPercentage}%
               </span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
            <select 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-transparent text-[10px] font-black uppercase text-slate-600 px-4 py-2 outline-none cursor-pointer"
            >
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <div className="w-px h-full bg-slate-100 mx-1"></div>
            <select 
              value={selectedYear} 
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-transparent text-[10px] font-black uppercase text-slate-600 px-4 py-2 outline-none cursor-pointer"
            >
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <button 
            onClick={() => setActiveTab(SidebarTab.PMS)}
            className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg hover:bg-slate-800 transition-all"
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 grid grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="p-2 bg-emerald-50 rounded-xl">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-300" />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Resolved</p>
            <p className="text-2xl font-black text-slate-800">{totalResolved}</p>
          </div>
          <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="p-2 bg-blue-50 rounded-xl">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Ongoing</p>
            <p className="text-2xl font-black text-slate-800">{ongoingCount}</p>
          </div>
          <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="p-2 bg-amber-50 rounded-xl">
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">On Hold</p>
            <p className="text-2xl font-black text-slate-800">{onHoldCount}</p>
          </div>
          <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="p-2 bg-slate-100 rounded-xl">
                <XCircle className="w-5 h-5 text-slate-500" />
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Cancelled</p>
            <p className="text-2xl font-black text-slate-800">{cancelledCount}</p>
          </div>
        </div>

        {/* Global Efficiency Circular Progress */}
        <div className="col-span-12 lg:col-span-4 bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden flex items-center gap-8">
          <div className="relative z-10">
            <h3 className="text-white font-black text-xl uppercase tracking-tighter leading-tight mb-1">Global Efficiency</h3>
            <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.2em]">Overall Compliance Rating</p>
            <div className="mt-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-500 font-black text-sm">Target 95%</span>
            </div>
          </div>
          
          <div className="relative flex items-center justify-center z-10 ml-auto">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48" cy="48" r={radius}
                stroke="currentColor" strokeWidth="8"
                fill="transparent" className="text-slate-800"
              />
              <circle
                cx="48" cy="48" r={radius}
                stroke="currentColor" strokeWidth="8"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="text-indigo-500 transition-all duration-1000"
              />
            </svg>
            <span className="absolute text-xl font-black text-white">{overallPercentage}%</span>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <ShieldCheck className="w-32 h-32 text-white" />
          </div>
        </div>

        {/* Trend Area Chart */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">7-Day Resolution Trend</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                <span className="text-[10px] font-black text-slate-500 uppercase">Compliance %</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={last7DaysData}>
                <defs>
                  <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 900, fill: '#94A3B8' }} 
                  dy={10}
                />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="completion" 
                  stroke="#4F46E5" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorComp)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Service Distribution Pie */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-xl flex flex-col">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Service Distribution</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tasksByService}
                  cx="50%" cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {tasksByService.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={SERVICE_COLORS[index % SERVICE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend 
                  layout="vertical" 
                  verticalAlign="middle" 
                  align="right"
                  wrapperStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Workload Bar Chart */}
        <div className="col-span-12 lg:col-span-6 bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-xl">
           <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Workload by Department</h3>
           <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={tasksByDept} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="dept" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 9, fontWeight: 900, fill: '#64748B' }}
                      width={100}
                    />
                    <Tooltip cursor={{ fill: '#F8FAFC' }} />
                    <Bar dataKey="tasks" fill="#4F46E5" radius={[0, 10, 10, 0]} barSize={20} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Engineer Throughput Breakdown */}
        <div className="col-span-12 lg:col-span-6 bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-xl">
           <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Engineer Throughput</h3>
           <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={tasksByEngineer}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 9, fontWeight: 900, fill: '#64748B' }} 
                    />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 900, fill: '#94A3B8' }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', paddingTop: '20px' }} />
                    <Bar dataKey="completed" name="Resolved" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} barSize={30} />
                    <Bar dataKey="notCompleted" name="Active" stackId="a" fill="#3B82F6" radius={[0, 0, 0, 0]} barSize={30} />
                    <Bar dataKey="cancelled" name="Cancelled" stackId="a" fill="#64748B" radius={[10, 10, 0, 0]} barSize={30} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>
      
      {/* Footer Branding */}
      <div className="mt-8 py-4 border-t border-slate-200 flex justify-between items-center opacity-60">
         <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Registry Sync: Active</span>
         </div>
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">IICTD Management Suite v5.0.4</p>
      </div>
    </div>
  );
};

export default Dashboard;
