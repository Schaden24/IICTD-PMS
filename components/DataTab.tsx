
import React from 'react';
import { OVERALL_PERFORMANCE_DATA } from '../constants';
import { Layers, Activity, Calendar, ShieldCheck, TrendingUp, Info } from 'lucide-react';

const DataTab: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-[#F1F5F9] overflow-hidden font-sans">
      {/* Header Bar */}
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg">
             <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Overall Performance Board</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">High-Resolution performance matrix for infrastructure operations.</p>
          </div>
        </div>
        <div className="flex gap-4">
           <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 flex flex-col items-center">
             <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active Range</span>
             <span className="text-[10px] font-black text-slate-700">FEB 2026</span>
           </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8 space-y-8">
        {/* Top Intelligence Row */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-3 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Temporal Context</span>
              <Calendar className="w-4 h-4 text-slate-300" />
            </div>
            <div>
              <p className="text-xl font-black text-slate-800">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Registry Cycle Active</p>
            </div>
          </div>

          <div className="col-span-3 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Load</span>
              <Activity className="w-4 h-4 text-slate-300" />
            </div>
            <div className="flex items-end gap-3">
              <p className="text-4xl font-black text-slate-800">48</p>
              <span className="text-[10px] font-black text-indigo-500 uppercase pb-1">Open Issues</span>
            </div>
          </div>

          <div className="col-span-6 bg-slate-900 rounded-3xl p-6 relative overflow-hidden shadow-xl flex items-center justify-between">
             <div className="relative z-10">
               <h3 className="text-white font-black text-xl uppercase tracking-tighter mb-1">Global Efficiency Threshold</h3>
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Operational target: 95.00% Compliance</p>
             </div>
             <div className="relative z-10 flex items-center gap-6">
                <div className="text-center">
                   <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Current</p>
                   <p className="text-2xl font-black text-emerald-500 leading-none">92.4%</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                   <TrendingUp className="w-6 h-6 text-indigo-400" />
                </div>
             </div>
             <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-indigo-950 opacity-50 pointer-events-none"></div>
          </div>
        </div>

        {/* Main Data Table */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Infrastructure Performance Matrix</h3>
             <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold">
               <Info className="w-3.5 h-3.5" />
               Snapshot reflects real-time JO registry synchronization.
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1400px]">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 border-b border-slate-100">
                  <th rowSpan={2} className="px-8 py-4 border-r border-slate-100 sticky left-0 bg-slate-50 z-20">Personnel</th>
                  <th colSpan={3} className="px-4 py-2 text-center border-b border-slate-100 bg-indigo-50/30 text-indigo-900">Server & System</th>
                  <th colSpan={3} className="px-4 py-2 text-center border-b border-slate-100 bg-emerald-50/30 text-emerald-900">Network & Hardware</th>
                  <th colSpan={3} className="px-4 py-2 text-center border-b border-slate-100 bg-rose-50/30 text-rose-900">Project Implementation</th>
                </tr>
                <tr className="bg-white text-[9px] font-black uppercase text-slate-500 border-b border-slate-100">
                  <th className="px-4 py-3 text-center border-r border-slate-50">Res</th>
                  <th className="px-4 py-3 text-center border-r border-slate-50">Hold</th>
                  <th className="px-4 py-3 text-center border-r border-slate-50 text-indigo-600">Comp %</th>
                  <th className="px-4 py-3 text-center border-r border-slate-50">Res</th>
                  <th className="px-4 py-3 text-center border-r border-slate-50">Hold</th>
                  <th className="px-4 py-3 text-center border-r border-slate-50 text-emerald-600">Comp %</th>
                  <th className="px-4 py-3 text-center border-r border-slate-50">Res</th>
                  <th className="px-4 py-3 text-center border-r border-slate-50">Hold</th>
                  <th className="px-4 py-3 text-center text-rose-600">Comp %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {OVERALL_PERFORMANCE_DATA.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-4 border-r border-slate-100 sticky left-0 bg-white group-hover:bg-slate-50 z-10 font-black text-slate-700 uppercase tracking-tighter">
                      {row.engineerName}
                    </td>
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-bold">{row.serverSystem.resolved}</td>
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-bold text-slate-400">{row.serverSystem.onHold}</td>
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-black text-indigo-600 bg-indigo-50/20">{row.serverSystem.completion}</td>
                    
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-bold">{row.networkHardware.resolved}</td>
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-bold text-slate-400">{row.networkHardware.onHold}</td>
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-black text-emerald-600 bg-emerald-50/20">{row.networkHardware.completion}</td>
                    
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-bold">{row.projectImplementation.resolved}</td>
                    <td className="px-4 py-4 text-center border-r border-slate-50 font-bold text-slate-400">{row.projectImplementation.onHold}</td>
                    <td className="px-4 py-4 text-center font-black text-rose-600 bg-rose-50/20">{row.projectImplementation.completion}</td>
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

export default DataTab;
