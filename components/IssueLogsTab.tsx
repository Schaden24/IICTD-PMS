
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  FileText, Save, RefreshCw, ChevronDown, User, Users, BadgeCheck, Star, Zap,
  ClipboardCheck, MessageSquareQuote, History, Info, CheckCircle2, AlertCircle, Search, X
} from 'lucide-react';
import { PMSRecord, EngineerMaintenanceRecord, StaffMaintenanceRecord, UserRole } from '../types';

interface IssueLogsTabProps {
  role: UserRole;
  currentUser?: EngineerMaintenanceRecord | StaffMaintenanceRecord;
  records: PMSRecord[];
  engineersList: EngineerMaintenanceRecord[];
  categoriesList: string[];
  statusesList: string[];
  staffList: StaffMaintenanceRecord[];
  onAddRecord: (record: PMSRecord) => void;
  onDeleteRecord: (jo: string) => void;
}

const IssueLogsTab: React.FC<IssueLogsTabProps> = ({ 
  role,
  currentUser,
  records, 
  engineersList,
  categoriesList,
  statusesList,
  staffList,
  onAddRecord, 
  onDeleteRecord
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isAdmin = role === UserRole.ADMIN;
  const [searchQuery, setSearchQuery] = useState('');
  
  // Base display records filtered by user role
  const baseDisplayRecords = useMemo(() => {
    if (isAdmin) return records;
    return records.filter(r => r.idNumber === currentUser?.id);
  }, [records, isAdmin, currentUser]);

  // Search filtered records
  const displayRecords = useMemo(() => {
    if (!searchQuery.trim()) return baseDisplayRecords;
    const q = searchQuery.toLowerCase();
    return baseDisplayRecords.filter(r => 
      r.jo.toLowerCase().includes(q) ||
      r.engineer.toLowerCase().includes(q) ||
      r.requestingStaff.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.department.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.actionTaken.toLowerCase().includes(q)
    );
  }, [baseDisplayRecords, searchQuery]);

  const [formData, setFormData] = useState({
    jo: '',
    engineer: '',
    category: '',
    staff: '',
    description: '',
    actionTaken: '',
    status: statusesList[0] || 'On Progress',
    complexity: '-', 
    customerRating: '-',
    rating: '-'
  });

  const currentDatabaseRecord = useMemo(() => records.find(r => r.jo === formData.jo), [formData.jo, records]);
  const isExistingRecord = !!currentDatabaseRecord;
  const isResolved = currentDatabaseRecord?.status === 'Resolved';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleResetForm = () => {
    setFormData({
      jo: '',
      engineer: '',
      category: '',
      staff: '',
      description: '',
      actionTaken: '',
      status: statusesList[0] || 'On Progress',
      complexity: '-', 
      customerRating: '-',
      rating: '-'
    });
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const existing = records.find(r => r.jo === formData.jo);
    if (!existing && isAdmin) {
      alert("Admin: Please select an existing record from the registry to evaluate.");
      return;
    }

    if (!isAdmin && (!formData.category || !formData.staff || !formData.description)) {
      alert("Please fill in Staff, Category, and Description.");
      return;
    }

    const now = new Date();
    let finalStatus = formData.status;
    if (finalStatus === 'Completed') finalStatus = 'Resolved';
    
    const reportDate = existing?.dateReported || now.toISOString().split('T')[0];
    const reportTime = existing?.timeEncoded || now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const resolvedDate = finalStatus === 'Resolved' || finalStatus === 'Cancelled' ? now.toISOString().split('T')[0] : (existing?.dateResolved || '-');
    const resolvedTime = finalStatus === 'Resolved' || finalStatus === 'Cancelled' ? now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : (existing?.timeResolved || '-');

    const selectedStaff = staffList.find(s => s.name === formData.staff);

    const newRecord: PMSRecord = {
      ...(existing || {} as PMSRecord),
      jo: formData.jo,
      idNumber: existing?.idNumber || (currentUser?.id || 'ID-TEMP'),
      engineer: existing?.engineer || (currentUser?.name || 'Unknown'),
      category: isAdmin ? (existing?.category || 'General') : formData.category,
      services: isAdmin ? (existing?.services || 'General') : formData.category, 
      dateReported: reportDate,
      timeEncoded: reportTime,
      staffId: selectedStaff?.id || existing?.staffId || 'ID-TEMP',
      requestingStaff: isAdmin ? (existing?.requestingStaff || 'Unknown') : formData.staff,
      department: isAdmin ? (existing?.department || 'General') : (selectedStaff?.department || 'General Office'),
      designation: isAdmin ? (existing?.designation || 'Staff') : (selectedStaff?.designation || 'Staff'),
      description: isAdmin ? (existing?.description || '') : formData.description,
      actionTaken: isAdmin ? (existing?.actionTaken || '') : formData.actionTaken,
      status: finalStatus,
      dateResolved: resolvedDate,
      timeResolved: resolvedTime,
      turnaroundTime: existing?.turnaroundTime || '-',
      daysResolved: (finalStatus === 'Resolved' || finalStatus === 'Cancelled') ? '1' : '-',
      feedback: existing?.feedback || '-',
      complexity: isAdmin ? formData.complexity : (existing?.complexity || '-'), 
      customerRating: formData.customerRating,
      rating: formData.rating
    };

    onAddRecord(newRecord);
    handleResetForm();
    alert(isAdmin ? "Performance Evaluation Synced." : "Record Submitted.");
  };

  const startEdit = (r: PMSRecord) => {
    if (!isAdmin && (r.status === 'Resolved' || r.status === 'Cancelled')) return;
    setFormData({ 
      jo: r.jo, 
      engineer: r.engineer, 
      category: r.category, 
      staff: r.requestingStaff, 
      description: r.description, 
      actionTaken: r.actionTaken, 
      status: r.status === 'Resolved' ? 'Completed' : r.status,
      complexity: r.complexity || '-',
      customerRating: r.customerRating || '-',
      rating: r.rating || '-'
    });
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="h-full w-full flex flex-col bg-[#F1F5F9] overflow-y-auto overflow-x-hidden scroll-smooth font-sans">
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-30">
        <div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
            <FileText className={`w-5 h-5 ${isAdmin ? 'text-[#B91C1C]' : 'text-emerald-600'}`} />
            {isAdmin ? 'Technical Evaluation Console' : 'Engineer Service Logs'}
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            {isAdmin ? 'Review resolved infrastructure tasks and apply quality ratings.' : 'Log operational tasks and infrastructure support requests.'}
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* EVALUATION FORM (ADMIN) or LOG FORM (USER) */}
        {(isExistingRecord || !isAdmin) && (
          <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
            <div className={`${isAdmin ? 'bg-[#B91C1C]' : 'bg-emerald-600'} px-6 py-3 border-b border-black/10 flex items-center justify-between text-white`}>
              <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                {isAdmin ? <ClipboardCheck className="w-4 h-4" /> : <RefreshCw className="w-4 h-4" />}
                {isAdmin ? `Performance Audit: ${formData.jo}` : 'Service Entry Details'}
              </h3>
              {isExistingRecord && (
                <div className="flex items-center gap-4 text-[9px] font-black uppercase">
                  <span className="bg-white/10 px-2 py-1 rounded">Personnel: {currentDatabaseRecord?.engineer}</span>
                  <span className="bg-white/10 px-2 py-1 rounded">Category: {currentDatabaseRecord?.category}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              {isAdmin ? (
                /* ADMIN EVALUATION INTERFACE */
                <div className="space-y-6">
                  {/* Rating Section - Primary focus */}
                  <div className={`grid grid-cols-1 lg:grid-cols-4 gap-6 p-6 rounded-2xl border transition-colors ${isResolved ? 'bg-orange-50/50 border-orange-100' : 'bg-slate-50 border-slate-200 opacity-60'}`}>
                    <div className="lg:col-span-4 mb-2 flex items-center justify-between">
                      <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Quality Assurance & Evaluation</h4>
                      {!isResolved && currentDatabaseRecord?.status !== 'Cancelled' && (
                         <div className="flex items-center gap-2 text-amber-600 font-black text-[9px] uppercase">
                           <AlertCircle className="w-3.5 h-3.5" /> 
                           Note: Ratings are only permitted for Resolved tasks.
                         </div>
                      )}
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Complexity</label>
                      <div className="relative">
                        <Zap className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                        <select name="complexity" value={formData.complexity} onChange={handleInputChange} disabled={!isResolved} className="appearance-none w-full bg-white border border-slate-200 rounded pl-10 pr-4 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#B91C1C]/20 disabled:bg-slate-100">
                          <option value="-">-</option>
                          <option value="Low">Low</option>
                          <option value="Moderate">Moderate</option>
                          <option value="High">High</option>
                          <option value="Critical">Critical</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Customer CSAT</label>
                      <div className="relative">
                        <Star className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                        <select name="customerRating" value={formData.customerRating} onChange={handleInputChange} disabled={!isResolved} className="appearance-none w-full bg-white border border-slate-200 rounded pl-10 pr-4 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#B91C1C]/20 disabled:bg-slate-100">
                          <option value="-">-</option>
                          {['1/5', '2/5', '3/5', '4/5', '5/5'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Overall Score</label>
                      <div className="relative">
                        <Star className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-orange-500" />
                        <select name="rating" value={formData.rating} onChange={handleInputChange} disabled={!isResolved} className="appearance-none w-full bg-white border border-orange-200 rounded pl-10 pr-4 py-2 text-xs font-black text-orange-600 outline-none focus:ring-4 focus:ring-orange-500/10 disabled:bg-slate-100 disabled:border-slate-200">
                          <option value="-">-</option>
                          {['1/5', '2/5', '3/5', '4/5', '5/5'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Audit Status</label>
                      <div className="relative">
                        <History className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                        <select name="status" value={formData.status} onChange={handleInputChange} className="appearance-none w-full bg-white border border-slate-200 rounded pl-10 pr-4 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-[#B91C1C]/20">
                          {statusesList.map(s => <option key={s} value={s}>{s}</option>)}
                          <option value="Completed">Resolved / Completed</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
                      <div className="flex items-center gap-2 mb-2 text-slate-400">
                        <MessageSquareQuote className="w-4 h-4" />
                        <span className="text-[9px] font-black uppercase tracking-widest">Engineer's Report</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium bg-white p-3 rounded border border-slate-100 italic">
                        {formData.description || 'No description provided.'}
                      </p>
                    </div>
                    <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl">
                      <div className="flex items-center gap-2 mb-2 text-slate-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-[9px] font-black uppercase tracking-widest">Resolution Steps</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium bg-white p-3 rounded border border-slate-100 italic">
                        {formData.actionTaken || 'No steps recorded yet.'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* ENGINEER LOGGING INTERFACE */
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">JO Number</label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                        <input type="text" value={formData.jo} readOnly className="w-full bg-slate-100 border border-slate-200 rounded pl-10 pr-4 py-2 text-xs font-black text-slate-500 outline-none" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Requesting Staff</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                        <select name="staff" value={formData.staff} onChange={handleInputChange} disabled={isResolved || currentDatabaseRecord?.status === 'Cancelled'} className="appearance-none w-full bg-slate-50 border border-slate-200 rounded pl-10 pr-10 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/10 disabled:bg-slate-100">
                          <option value="">Select Personnel...</option>
                          {staffList.map(s => <option key={s.id} value={s.name}>{s.name} ({s.department})</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Status</label>
                      <div className="relative">
                        <select name="status" value={formData.status} onChange={handleInputChange} disabled={isResolved || currentDatabaseRecord?.status === 'Cancelled'} className="appearance-none w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700 outline-none disabled:bg-slate-100">
                          {statusesList.map(s => <option key={s} value={s}>{s}</option>)}
                          <option value="Completed">Resolved</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <textarea name="description" value={formData.description} onChange={handleInputChange} readOnly={isResolved || currentDatabaseRecord?.status === 'Cancelled'} rows={3} className="w-full bg-slate-50 border border-slate-200 rounded p-4 text-xs font-medium outline-none disabled:bg-slate-100" placeholder="Problem Description..." />
                    <textarea name="actionTaken" value={formData.actionTaken} onChange={handleInputChange} readOnly={isResolved || currentDatabaseRecord?.status === 'Cancelled'} rows={3} className="w-full bg-slate-50 border border-slate-200 rounded p-4 text-xs font-medium outline-none disabled:bg-slate-100" placeholder="Resolution Steps..." />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 border-t pt-6 mt-6">
                <button type="button" onClick={handleResetForm} className="px-6 py-2.5 bg-slate-100 text-slate-400 text-[10px] font-black uppercase rounded hover:text-slate-600 transition-colors">Discard</button>
                <button type="submit" className={`px-10 py-2.5 text-white text-[11px] font-black uppercase rounded shadow-lg transition-all active:scale-95 ${isAdmin ? 'bg-[#B91C1C] hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
                  {isAdmin ? 'Submit Performance Audit' : (isExistingRecord ? 'Update Record' : 'Log New Task')}
                </button>
              </div>
            </form>
          </div>
        )}
        
        {/* DATA REGISTRY WITH INTEGRATED SEARCH */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b bg-slate-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-sm font-black uppercase text-slate-700">
                {isAdmin ? 'System Performance Registry' : 'My Active Technical Logs'}
              </h3>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase text-slate-400 mt-1">
                 {isAdmin && (
                   <span className="flex items-center gap-2">
                     <AlertCircle className="w-3 h-3 text-orange-500" />
                     Unrated Resolved: <span className="text-orange-600">{records.filter(r => r.status === 'Resolved' && r.rating === '-').length}</span>
                   </span>
                 )}
                 <span>Total: {displayRecords.length}</span>
              </div>
            </div>

            {/* Global Search Bar Integrated */}
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search registry (JO, Name, Dept...)" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 transition-all shadow-sm"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs min-w-[1000px] border-collapse">
              <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-500 text-left">
                <tr className="border-b">
                  <th className="px-6 py-4">JO Number</th>
                  <th className="px-6 py-4">Context</th>
                  <th className="px-6 py-4">Personnel</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Audit Rating</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayRecords.map((r) => {
                  const needsRating = isAdmin && r.status === 'Resolved' && r.rating === '-';
                  const isClosed = r.status === 'Resolved' || r.status === 'Cancelled';
                  return (
                    <tr key={r.jo} className={`group transition-colors ${needsRating ? 'bg-orange-50/50' : 'hover:bg-slate-50'}`}>
                      <td className="px-6 py-4 font-black text-indigo-900">{r.jo}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{r.requestingStaff}</span>
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{r.category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-black text-slate-500 text-[10px] uppercase">{r.engineer}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                          r.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                          r.status === 'On Hold' ? 'bg-red-50 text-red-700 border-red-100' : 
                          r.status === 'Cancelled' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                          'bg-blue-50 text-blue-700 border-blue-100'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`font-black text-sm ${r.rating === '-' ? 'text-slate-200' : 'text-orange-500'}`}>
                          {r.rating === '-' ? 'PENDING' : r.rating}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => startEdit(r)} 
                          className={`font-black text-[9px] uppercase tracking-widest px-4 py-2 rounded-lg transition-all border ${
                            isAdmin 
                              ? (needsRating ? 'bg-orange-500 text-white border-orange-500 shadow-lg scale-105' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200')
                              : (isClosed ? 'text-slate-300 bg-slate-50 cursor-default border-transparent' : 'text-indigo-600 hover:bg-indigo-50 border-indigo-100')
                          }`}
                          disabled={!isAdmin && isClosed}
                        >
                          {isAdmin ? (needsRating ? 'Audit & Rate' : 'Review Case') : (isClosed ? 'Locked' : 'Update')}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {displayRecords.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-20 text-center">
                       <div className="flex flex-col items-center gap-2 opacity-30 grayscale">
                          <Search className="w-12 h-12 mb-2" />
                          <p className="font-black uppercase tracking-widest text-slate-500">No matching logs found</p>
                          <p className="text-[10px] font-bold">Try a different search term or clear filters</p>
                       </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className={`${isAdmin ? 'bg-[#B91C1C]' : 'bg-emerald-600'} h-1 shrink-0 mt-auto`}></div>
    </div>
  );
};

export default IssueLogsTab;
