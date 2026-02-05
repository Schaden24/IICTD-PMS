
import React, { useMemo, useState } from 'react';
import { PMSRecord } from '../types';
import { 
  Clock, Database, Timer, Shield, 
  Search, ChevronDown, Layers, Zap, Star, Download, XCircle 
} from 'lucide-react';

interface PMSTabProps {
  records: PMSRecord[];
  categoriesList: string[];
  statusesList: string[];
}

const PMSTab: React.FC<PMSTabProps> = ({ records, categoriesList, statusesList }) => {
  const [query, setQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterComplexity, setFilterComplexity] = useState('All');

  const filteredRecords = useMemo(() => {
    return records.filter(r => {
      const q = query.toLowerCase();
      const matchesQuery = 
        r.jo.toLowerCase().includes(q) ||
        r.engineer.toLowerCase().includes(q) ||
        r.requestingStaff.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        (r.description && r.description.toLowerCase().includes(q)) ||
        (r.actionTaken && r.actionTaken.toLowerCase().includes(q));
      
      const matchesCategory = filterCategory === 'All' || r.category === filterCategory;
      const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
      const matchesComplexity = filterComplexity === 'All' || r.complexity === filterComplexity;

      return matchesQuery && matchesCategory && matchesStatus && matchesComplexity;
    });
  }, [records, query, filterCategory, filterStatus, filterComplexity]);

  const handleExport = () => {
    const csvRows = [
      ["JO Number", "Assigned Engineer", "Staff Personnel", "Problem Description", "Action Taken", "Status", "TAT", "Complexity", "Customer Rating", "Audit Score"],
      ...filteredRecords.map(r => [
        r.jo, 
        `${r.engineer} (${r.idNumber})`, 
        `${r.requestingStaff} (${r.staffId})`, 
        `"${r.description?.replace(/"/g, '""') || ''}"`,
        `"${r.actionTaken?.replace(/"/g, '""') || ''}"`,
        r.status, 
        r.turnaroundTime, 
        r.complexity, 
        r.customerRating, 
        r.rating
      ])
    ];
    const csvContent = csvRows.map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `IICTD_Registry_Export_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#F8FAFC] overflow-hidden font-sans">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#B91C1C] rounded-2xl shadow-lg">
             <Database className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Technical Registry</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Centralized Infrastructure Support Database.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-[10px] font-black rounded-xl hover:bg-slate-800 transition-all uppercase tracking-widest"
          >
             <Download className="w-4 h-4" /> Export Registry
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-6">
        {/* Search & Filter Bar */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search registry by JO, Personnel, Dept, or Keywords..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
            />
          </div>
          <div className="flex gap-3">
             <select 
               value={filterCategory} 
               onChange={(e) => setFilterCategory(e.target.value)}
               className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-[10px] font-black uppercase text-slate-600 outline-none cursor-pointer"
             >
               <option value="All">All Categories</option>
               {categoriesList.map(c => <option key={c} value={c}>{c}</option>)}
             </select>
             <select 
               value={filterStatus} 
               onChange={(e) => setFilterStatus(e.target.value)}
               className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-[10px] font-black uppercase text-slate-600 outline-none cursor-pointer"
             >
               <option value="All">All Statuses</option>
               {statusesList.map(s => <option key={s} value={s}>{s}</option>)}
             </select>
             <button onClick={() => { setQuery(''); setFilterCategory('All'); setFilterStatus('All'); }} className="p-3 text-slate-400 hover:text-red-500 transition-colors">
               <XCircle className="w-5 h-5" />
             </button>
          </div>
        </div>

        {/* Data Grid */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Live Registry View</h3>
             <span className="text-[10px] font-black text-slate-400 uppercase">Filtered Logs: {filteredRecords.length}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1800px]">
              <thead className="bg-slate-50/50 text-[10px] font-black uppercase text-slate-400 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">JO Number</th>
                  <th className="px-4 py-4">Assigned Engineer</th>
                  <th className="px-4 py-4">Staff Personnel</th>
                  <th className="px-4 py-4">Problem Description</th>
                  <th className="px-4 py-4">Action Taken</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4 text-center">TAT</th>
                  <th className="px-4 py-4 text-center">Complexity</th>
                  <th className="px-4 py-4 text-center">Customer Rating</th>
                  <th className="px-6 py-4 text-center">Audit Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredRecords.map((record, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 font-black text-indigo-900 border-r border-slate-50/50">{record.jo}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-800 uppercase tracking-tighter">{record.engineer}</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase">{record.idNumber}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-800 uppercase tracking-tighter">{record.requestingStaff}</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase">{record.staffId}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-xs font-medium text-slate-600 max-w-xs leading-relaxed italic line-clamp-2" title={record.description}>
                        {record.description}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-xs font-medium text-slate-600 max-w-xs leading-relaxed italic line-clamp-2" title={record.actionTaken}>
                        {record.actionTaken}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                        record.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                        record.status === 'On Hold' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                        record.status === 'Cancelled' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                        'bg-indigo-50 text-indigo-700 border-indigo-100'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-slate-500 font-black text-[10px]">
                        <Timer className="w-3.5 h-3.5 opacity-30" />
                        {record.turnaroundTime}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      {record.complexity === '-' ? (
                        <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">PENDING AUDIT</span>
                      ) : (
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase flex items-center justify-center gap-1 mx-auto max-w-[80px] ${
                          record.complexity === 'Critical' ? 'bg-red-100 text-red-700 border border-red-200' :
                          record.complexity === 'High' ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                          record.complexity === 'Moderate' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                          'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}>
                          <Zap className="w-2.5 h-2.5" />
                          {record.complexity}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-[10px] font-black text-slate-600">
                        {record.customerRating === '-' ? 'N/A' : record.customerRating}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <Star className={`w-3 h-3 ${record.rating === '-' ? 'text-slate-200' : 'text-orange-500'}`} fill={record.rating === '-' ? 'none' : 'currentColor'} />
                        <span className={`text-sm font-black ${record.rating === '-' ? 'text-slate-200' : 'text-orange-600'}`}>{record.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PMSTab;
