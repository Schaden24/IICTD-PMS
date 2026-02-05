
import React from 'react';
import { Activity, Target, ShieldCheck, Gauge, TrendingUp, Info } from 'lucide-react';

const KRAKPITab: React.FC = () => {
  const engineers = [
    { name: 'Kirby Sonza Salazar', role: 'Senior', perf: 98.5 },
    { name: 'Kieran Richmond Montelijao Celis', role: 'Staff', perf: 92.2 },
    { name: 'Richard Dayao Tumlos', role: 'Staff', perf: 95.8 },
    { name: 'Paul Subarba Catalan', role: 'Senior', perf: 94.0 }
  ];

  const MetricCard = ({ title, subTitle, target, current }: { title: string, subTitle: string, target: string, current: string }) => (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</span>
          <h4 className="text-sm font-black text-slate-800 uppercase mt-1 leading-tight">{subTitle}</h4>
        </div>
        <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-indigo-50 transition-colors">
          <Target className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
        </div>
      </div>
      <div className="mt-8">
        <div className="flex items-end justify-between mb-2">
          <span className="text-2xl font-black text-slate-800 tracking-tighter">{current}</span>
          <span className="text-[10px] font-black text-emerald-500 uppercase">Target: {target}</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 rounded-full transition-all duration-1000" 
            style={{ width: current }}
          ></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC] overflow-hidden font-sans">
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg">
             <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">KRA / KPI Intelligence</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Critical Result Areas and Key Performance Indicator Monitoring.</p>
          </div>
        </div>
        <div className="flex gap-4">
           <div className="bg-slate-50 px-5 py-2 rounded-xl border border-slate-200 flex flex-col items-center">
             <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active Quarter</span>
             <span className="text-[10px] font-black text-slate-700">Q1 2026</span>
           </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8 space-y-8">
        {/* Global Performance Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-slate-900 rounded-[2.5rem] p-8 relative overflow-hidden shadow-2xl col-span-2">
              <div className="relative z-10 flex flex-col h-full justify-between">
                 <div>
                    <h3 className="text-white font-black text-3xl uppercase tracking-tighter">Team Efficiency Index</h3>
                    <p className="text-indigo-400 text-xs font-black uppercase tracking-[0.2em] mt-2">Aggregated Infrastructure Compliance</p>
                 </div>
                 <div className="mt-12 flex items-center gap-12">
                    <div className="flex flex-col">
                       <span className="text-5xl font-black text-white">96.4%</span>
                       <span className="text-[10px] font-black text-slate-500 uppercase mt-2">Overall Compliance</span>
                    </div>
                    <div className="h-16 w-px bg-slate-800"></div>
                    <div className="flex flex-col">
                       <span className="text-5xl font-black text-emerald-500">4.9</span>
                       <span className="text-[10px] font-black text-slate-500 uppercase mt-2">Avg CSAT Rating</span>
                    </div>
                 </div>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <ShieldCheck className="w-48 h-48 text-white" />
              </div>
           </div>

           <div className="bg-[#B91C1C] rounded-[2.5rem] p-8 shadow-2xl flex flex-col justify-between">
              <div>
                 <Gauge className="w-10 h-10 text-white mb-4" />
                 <h3 className="text-white font-black text-xl uppercase tracking-tighter">SLA Threshold</h3>
                 <p className="text-red-200 text-[10px] font-black uppercase tracking-widest mt-1">Infrastructure Service Level</p>
              </div>
              <div className="mt-8">
                 <span className="text-5xl font-black text-white">92%</span>
                 <div className="mt-4 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span className="text-[10px] font-black text-white uppercase">+2.4% vs Last Month</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Primary KRA Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <MetricCard 
             title="Server & Systems" 
             subTitle="Routine Monitoring & Maintenance" 
             target="98.0%" 
             current="95.5%" 
           />
           <MetricCard 
             title="Network Strategy" 
             subTitle="Infrastructure Support Services" 
             target="95.0%" 
             current="96.2%" 
           />
           <MetricCard 
             title="Project Delivery" 
             subTitle="Technology Exploration Task" 
             target="90.0%" 
             current="88.0%" 
           />
        </div>

        {/* Personnel KRA Table */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Individual KPI Registry</h3>
             <div className="flex items-center gap-2 text-indigo-600 text-[10px] font-black uppercase">
               <Info className="w-4 h-4" />
               Real-time performance tracking active
             </div>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                   <tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 border-b border-slate-100">
                      <th className="px-8 py-4">Personnel</th>
                      <th className="px-4 py-4 text-center">Monitoring KRA</th>
                      <th className="px-4 py-4 text-center">Support KRA</th>
                      <th className="px-4 py-4 text-center">Project KRA</th>
                      <th className="px-8 py-4 text-right">Overall KPI</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                   {engineers.map((eng, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                         <td className="px-8 py-5">
                            <div className="flex flex-col">
                               <span className="text-sm font-black text-slate-800 uppercase tracking-tighter">{eng.name}</span>
                               <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{eng.role} Engineer</span>
                            </div>
                         </td>
                         <td className="px-4 py-5 text-center font-bold text-slate-600">94.5%</td>
                         <td className="px-4 py-5 text-center font-bold text-slate-600">96.8%</td>
                         <td className="px-4 py-5 text-center font-bold text-slate-600">92.0%</td>
                         <td className="px-8 py-5 text-right">
                            <span className="text-lg font-black text-indigo-600">{eng.perf.toFixed(1)}%</span>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
        </div>
      </div>
      <div className="bg-[#B91C1C] h-1 shrink-0"></div>
    </div>
  );
};

export default KRAKPITab;
