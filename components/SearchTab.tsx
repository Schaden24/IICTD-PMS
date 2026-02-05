
import React, { useState, useMemo } from 'react';
import { Search, Filter, Clock, Star, Zap, ChevronDown, Calendar, Database, FileText, Download, XCircle } from 'lucide-react';
import { PMSRecord } from '../types';

interface SearchTabProps {
  records: PMSRecord[];
  categoriesList: string[];
}

const SearchTab: React.FC<SearchTabProps> = ({ records, categoriesList }) => {
  const [query, setQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterComplexity, setFilterComplexity] = useState('All');

  const filteredResults = useMemo(() => {
    return records.filter(r => {
      const q = query.toLowerCase();
      const matchesQuery = 
        r.jo.toLowerCase().includes(q) ||
        r.engineer.toLowerCase().includes(q) ||
        r.requestingStaff.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.actionTaken.toLowerCase().includes(q);
      
      const matchesCategory = filterCategory === 'All' || r.category === filterCategory;
      const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
      const matchesComplexity = filterComplexity === 'All' || r.complexity === filterComplexity;

      return matchesQuery && matchesCategory && matchesStatus && matchesComplexity;
    });
  }, [records, query, filterCategory, filterStatus, filterComplexity]);

  const resetFilters = () => {
    setQuery('');
    setFilterCategory('All');
    setFilterStatus('All');
    setFilterComplexity('All');
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#F1F5F9] overflow-hidden font-sans">
      {/* Search Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-6 shadow-sm z-10 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-3">
                <Search className="w-6 h-6 text-indigo-600" /> Infrastructure Master Search
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">Global database query engine for Technical Registry records.</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-slate-800 transition-all uppercase tracking-widest">
              <Download className="w-4 h-4" /> Export Results
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by JO, Engineer, Staff, Department, or Description..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-100 border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 focus:bg-white transition-all shadow-inner"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <select 
                  value={filterCategory} 
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-xs font-black text-slate-600 outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="All">All Categories</option>
                  {categoriesList.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>

              <div className="relative shrink-0">
                <select 
                  value={filterStatus} 
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-xs font-black text-slate-600 outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="All">All Statuses</option>
                  <option value="Resolved">Resolved</option>
                  <option value="On Progress">On Progress</option>
                  <option value="On Hold">On Hold</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>

              <div className="relative shrink-0">
                <select 
                  value={filterComplexity} 
                  onChange={(e) => setFilterComplexity(e.target.value)}
                  className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-xs font-black text-slate-600 outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="All">All Complexities</option>
                  <option value="Low">Low</option>
                  <option value="Moderate">Moderate</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>

              <button 
                onClick={resetFilters}
                className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Reset Search"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Showing {filteredResults.length} Matching Results</span>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                 <span className="text-[10px] font-black uppercase tracking-widest">{filteredResults.filter(r => r.status === 'Resolved').length} Resolved</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                 <span className="text-[10px] font-black uppercase tracking-widest">{filteredResults.filter(r => r.status === 'On Progress').length} Active</span>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-[11px] border-collapse min-w-[1400px]">
                <thead>
                  <tr className="bg-slate-900 text-white uppercase font-black tracking-widest">
                    <th className="py-4 px-6 text-left border-b border-slate-800">JO Number</th>
                    <th className="py-4 px-4 text-left border-b border-slate-800">Assignee</th>
                    <th className="py-4 px-4 text-left border-b border-slate-800">Category</th>
                    <th className="py-4 px-4 text-left border-b border-slate-800">Staff / Dept</th>
                    <th className="py-4 px-6 text-left border-b border-slate-800">Description Summary</th>
                    <th className="py-4 px-4 text-center border-b border-slate-800">Status</th>
                    <th className="py-4 px-4 text-center border-b border-slate-800">TAT</th>
                    <th className="py-4 px-4 text-center border-b border-slate-800">Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredResults.length > 0 ? (
                    filteredResults.map((record, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="py-4 px-6 font-black text-indigo-900 border-r border-slate-50">{record.jo}</td>
                        <td className="py-4 px-4">
                          <div className="flex flex-col">
                            <span className="font-black text-slate-800 leading-tight uppercase tracking-tighter">{record.engineer}</span>
                            <span className="text-[9px] font-bold text-slate-400 mt-0.5">{record.idNumber}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                           <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-black uppercase text-[10px] border border-indigo-100">
                             {record.category}
                           </span>
                        </td>
                        <td className="py-4 px-4">
                           <div className="flex flex-col">
                              <span className="font-bold text-slate-800">{record.requestingStaff}</span>
                              <span className="text-[9px] font-black text-slate-400 uppercase">{record.department}</span>
                           </div>
                        </td>
                        <td className="py-4 px-6 text-slate-600 font-medium leading-relaxed max-w-md truncate group-hover:whitespace-normal group-hover:overflow-visible group-hover:absolute group-hover:bg-white group-hover:z-50 group-hover:p-4 group-hover:shadow-2xl group-hover:rounded-xl group-hover:border group-hover:border-slate-200">
                          {record.description}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`px-2.5 py-1 rounded-full font-black text-[9px] uppercase border ${
                            record.status === 'Resolved' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                            record.status === 'On Hold' ? 'bg-red-50 text-red-800 border-red-200' :
                            'bg-blue-50 text-blue-800 border-blue-200'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center font-black text-slate-500">
                           <div className="flex items-center justify-center gap-1.5">
                             <Clock className="w-3.5 h-3.5 opacity-30" />
                             {record.turnaroundTime}
                           </div>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <div className="flex items-center justify-center gap-1">
                             <Star className={`w-3 h-3 ${record.rating === '-' ? 'text-slate-200' : 'text-orange-500'}`} fill={record.rating === '-' ? 'none' : 'currentColor'} />
                             <span className={`font-black ${record.rating === '-' ? 'text-slate-200' : 'text-orange-600'}`}>{record.rating}</span>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="py-32 text-center">
                        <div className="flex flex-col items-center gap-4 grayscale opacity-40">
                          <Database className="w-16 h-16 text-slate-300" />
                          <div>
                            <p className="text-xl font-black text-slate-800 uppercase tracking-tighter">No Registry Matches</p>
                            <p className="text-sm font-bold text-slate-500">Try adjusting your query or filter parameters.</p>
                          </div>
                          <button onClick={resetFilters} className="text-indigo-600 font-black uppercase text-[10px] tracking-widest mt-2 hover:underline">Clear Search History</button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#B91C1C] h-1 shrink-0"></div>
    </div>
  );
};

export default SearchTab;
