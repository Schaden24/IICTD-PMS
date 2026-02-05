
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { ChevronDown, User, Star, Clock, Zap, ClipboardList, Shield, ArrowUpRight } from 'lucide-react';

const PersonnelStatsTab: React.FC = () => {
  const complexityData = [
    { name: 'Critical', value: 5, color: '#B91C1C' },
    { name: 'High', value: 12, color: '#4F46E5' },
    { name: 'Moderate', value: 25, color: '#818CF8' },
    { name: 'Low', value: 8, color: '#CBD5E1' }
  ];

  const StatBox = ({ label, value, icon: Icon, color }: { label: string, value: string, icon: any, color: string }) => (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
      <div className={`p-4 rounded-2xl ${color} text-white shadow-lg`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
        <p className="text-2xl font-black text-slate-800 tracking-tighter">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC] overflow-hidden font-sans">
      {/* Dynamic Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
               <User className="w-6 h-6" />
             </div>
             <div className="relative group">
                <select className="appearance-none bg-transparent pr-10 text-xl font-black text-slate-800 uppercase tracking-tighter outline-none cursor-pointer">
                  <option>Kirby Sonza Salazar</option>
                  <option>Kieran Richmond Celis</option>
                  <option>Richard Dayao Tumlos</option>
                  <option>Paul Subarba Catalan</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
             </div>
          </div>
          <div className="h-10 w-px bg-slate-200"></div>
          <div className="flex items-center gap-4">
             <div className="flex flex-col">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Employee ID</span>
               <span className="text-[11px] font-black text-indigo-600">2014-3200</span>
             </div>
             <div className="flex flex-col">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Status</span>
               <span className="text-[11px] font-black text-emerald-500 flex items-center gap-1">
                 <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> Active
               </span>
             </div>
          </div>
        </div>

        <div className="flex bg-slate-100 rounded-2xl p-1.5 border border-slate-200">
           <div className="px-4 py-2 text-center border-r border-slate-200">
             <p className="text-[7px] font-black text-slate-400 uppercase">From</p>
             <p className="text-[10px] font-black text-slate-700">FEB 01</p>
           </div>
           <div className="px-4 py-2 text-center">
             <p className="text-[7px] font-black text-slate-400 uppercase">To</p>
             <p className="text-[10px] font-black text-slate-700">FEB 28</p>
           </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8 space-y-8">
        {/* Core Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           <StatBox label="Jobs Resolved" value="45" icon={ClipboardList} color="bg-indigo-600" />
           <StatBox label="Avg Turnaround" value="2.4h" icon={Clock} color="bg-emerald-600" />
           <StatBox label="Perf Rating" value="4.8/5" icon={Star} color="bg-amber-500" />
           <StatBox label="Above Average" value="92.4%" icon={Shield} color="bg-rose-600" />
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Detailed Performance Metrics */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
             <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                   <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Service Performance Matrix</h3>
                   <ArrowUpRight className="w-5 h-5 text-slate-300" />
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-6">
                      <div className="space-y-2">
                         <div className="flex justify-between items-end">
                            <span className="text-[10px] font-black text-slate-500 uppercase">Routine Monitoring</span>
                            <span className="text-xs font-black text-indigo-600">98%</span>
                         </div>
                         <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600 w-[98%] rounded-full"></div>
                         </div>
                      </div>
                      <div className="space-y-2">
                         <div className="flex justify-between items-end">
                            <span className="text-[10px] font-black text-slate-500 uppercase">Infrastructure Support</span>
                            <span className="text-xs font-black text-emerald-600">94%</span>
                         </div>
                         <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-600 w-[94%] rounded-full"></div>
                         </div>
                      </div>
                      <div className="space-y-2">
                         <div className="flex justify-between items-end">
                            <span className="text-[10px] font-black text-slate-500 uppercase">Project Implementation</span>
                            <span className="text-xs font-black text-rose-600">89%</span>
                         </div>
                         <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-rose-600 w-[89%] rounded-full"></div>
                         </div>
                      </div>
                   </div>

                   <div className="bg-slate-50 rounded-3xl p-6 flex flex-col justify-center items-center border border-slate-100">
                      <Zap className="w-8 h-8 text-amber-500 mb-2" />
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Efficiency Streak</p>
                      <p className="text-3xl font-black text-slate-800 tracking-tighter">14 DAYS</p>
                      <div className="mt-4 px-4 py-1.5 bg-white rounded-full text-[9px] font-black text-emerald-600 border border-emerald-100">
                         SYSTEM OPTIMIZED
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Charts & Distribution */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
             <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl p-8 flex flex-col h-full">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Complexity Loading</h3>
                <div className="flex-1 min-h-[300px]">
                   <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                         <Pie
                            data={complexityData}
                            cx="50%" cy="50%"
                            innerRadius={60}
                            outerRadius={90}
                            paddingAngle={5}
                            dataKey="value"
                         >
                            {complexityData.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={entry.color} />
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
          </div>
        </div>
      </div>
      <div className="bg-[#B91C1C] h-1 shrink-0"></div>
    </div>
  );
};

export default PersonnelStatsTab;
