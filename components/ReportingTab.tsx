
import React, { useState, useMemo, useEffect } from 'react';
import { 
  FileText, Download, Filter, 
  ChevronDown, Search as SearchIcon, ArrowUpRight, ArrowDownRight,
  Plus, Save, Trash2, RefreshCw
} from 'lucide-react';
import { PMSRecord, EngineerMaintenanceRecord, StaffMaintenanceRecord } from '../types';

interface ReportingTabProps {
  records: PMSRecord[];
  engineersList: EngineerMaintenanceRecord[];
  categoriesList: string[];
  staffList: StaffMaintenanceRecord[];
  onAddRecord: (record: PMSRecord) => void;
  onDeleteRecord: (jo: string) => void;
}

const ReportingTab: React.FC<ReportingTabProps> = ({ 
  records, 
  engineersList, 
  categoriesList, 
  staffList, 
  onAddRecord, 
  onDeleteRecord 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const calculateTurnaround = (dateStart: string, timeStart: string, dateEnd: string, timeEnd: string) => {
    if (dateEnd === '-' || !dateEnd || timeEnd === '-' || !timeEnd) return '-';
    try {
      const start = new Date(`${dateStart} ${timeStart}`);
      const end = new Date(`${dateEnd} ${timeEnd}`);
      const diffMs = end.getTime() - start.getTime();
      
      if (isNaN(diffMs) || diffMs < 0) return '0h 0m';
      
      const totalMinutes = Math.floor(diffMs / 60000);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      
      return `${hours}h ${minutes}m`;
    } catch (e) {
      return '-';
    }
  };

  const [formData, setFormData] = useState({
    jo: '',
    engineer: '',
    category: '',
    staff: '',
    description: '',
    actionTaken: '',
    status: 'On Progress'
  });

  const activeEngineers = useMemo(() => engineersList.filter(e => e.status === 'Active'), [engineersList]);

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
      status: 'On Progress'
    });
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.jo || !formData.engineer || !formData.category || !formData.staff) {
      alert("Please ensure JO, Engineer, Category, and Staff are selected.");
      return;
    }

    const existing = records.find(r => r.jo === formData.jo);
    const now = new Date();
    const selectedEng = engineersList.find(e => e.name === formData.engineer);
    const selectedStaff = staffList.find(s => s.name === formData.staff);

    const reportDate = existing?.dateReported || now.toISOString().split('T')[0];
    const reportTime = existing?.timeEncoded || now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const resolvedDate = formData.status === 'Completed' ? now.toISOString().split('T')[0] : (existing?.dateResolved || '-');
    const resolvedTime = formData.status === 'Completed' ? now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : (existing?.timeResolved || '-');

    const turnaround = calculateTurnaround(reportDate, reportTime, resolvedDate, resolvedTime);

    const newRecord: PMSRecord = {
      ...(existing || {} as PMSRecord),
      jo: formData.jo,
      idNumber: selectedEng?.id || existing?.idNumber || 'ID-TEMP',
      engineer: formData.engineer,
      category: formData.category,
      services: formData.category,
      requestingStaff: formData.staff,
      description: formData.description,
      actionTaken: formData.actionTaken,
      status: formData.status === 'Completed' ? 'Resolved' : formData.status as any,
      dateReported: reportDate,
      timeEncoded: reportTime,
      dateResolved: resolvedDate,
      timeResolved: resolvedTime,
      turnaroundTime: turnaround,
      complexity: existing?.complexity || 'Moderate',
      rating: existing?.rating || '-',
      department: selectedStaff?.department || existing?.department || 'General Office',
      designation: selectedStaff?.designation || existing?.designation || 'Staff',
      daysResolved: formData.status === 'Completed' ? '1' : '-',
      feedback: existing?.feedback || '-',
    };

    onAddRecord(newRecord);
    alert(existing ? "JO Data Updated Successfully!" : "New JO Registered!");
  };

  const handleEdit = (record: PMSRecord) => {
    setFormData({
      jo: record.jo,
      engineer: record.engineer,
      category: record.category,
      staff: record.requestingStaff,
      description: record.description,
      actionTaken: record.actionTaken,
      status: record.status === 'Resolved' ? 'Completed' : record.status
    });
    const formEl = document.getElementById('report-form-section');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
  };

  const stats = useMemo(() => {
    const resolvedCount = records.filter(r => r.status === 'Resolved').length;
    const rate = records.length > 0 ? ((resolvedCount / records.length) * 100).toFixed(1) : '0';
    return [
      { label: 'Total Logs', value: records.length.toString(), trend: '+2', up: true },
      { label: 'Resolution Rate', value: `${rate}%`, trend: '+1.4%', up: true },
      { label: 'Pending Tasks', value: (records.length - resolvedCount).toString(), trend: '-2', up: true },
      { label: 'Customer CSAT', value: '4.9/5', trend: '+0.1', up: true },
    ];
  }, [records]);

  const filteredReports = records.filter(r => 
    r.jo.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.requestingStaff.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.engineer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-[#F1F5F9] overflow-hidden">
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm shrink-0">
        <div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-[#B91C1C]" />
            Maintenance & Update Hub
          </h2>
          <p className="text-xs text-slate-500 font-medium">Synchronize operational logs and update technical registries.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#B91C1C] text-white text-xs font-bold rounded shadow-sm hover:bg-red-700 transition-colors">
            <Download className="w-4 h-4" /> Export Registry
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 space-y-6">
        <div id="report-form-section" className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          <div className="bg-[#B91C1C] px-6 py-3 border-b border-red-800">
            <h3 className="text-white text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <Plus className="w-4 h-4" /> Dynamic Update Interface
            </h3>
          </div>
          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Target JO Number</label>
                <div className="relative">
                   <input type="text" name="jo" value={formData.jo} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700 focus:ring-2 focus:ring-[#B91C1C]/20 outline-none" placeholder="Search or enter JO..." />
                   <div className="absolute right-3 top-1/2 -translate-y-1/2"><SearchIcon className="w-3 h-3 text-slate-300" /></div>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Assigned Engineer</label>
                <div className="relative">
                  <select name="engineer" value={formData.engineer} onChange={handleInputChange} className="appearance-none w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700 outline-none">
                    <option value="">Select Personnel...</option>
                    {activeEngineers.map(e => <option key={e.id} value={e.name}>{e.name} ({e.id})</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Category</label>
                <div className="relative">
                  <select name="category" value={formData.category} onChange={handleInputChange} className="appearance-none w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700 outline-none">
                    <option value="">Select Category...</option>
                    {categoriesList.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Requesting Staff</label>
                <div className="relative">
                  <select name="staff" value={formData.staff} onChange={handleInputChange} className="appearance-none w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700 outline-none">
                    <option value="">Select Staff...</option>
                    {staffList.map(s => <option key={s.id} value={s.name}>{s.name} ({s.department})</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Execution Status</label>
                <div className="relative">
                  <select name="status" value={formData.status} onChange={handleInputChange} className="appearance-none w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700 outline-none">
                    <option value="On Progress">On Progress</option>
                    <option value="On Hold">On Hold</option>
                    <option value="Completed">Completed (Resolved)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Problem Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} rows={3} className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-medium text-slate-700 outline-none resize-none" placeholder="Problem statement..." />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Operational Action Taken</label>
                <textarea name="actionTaken" value={formData.actionTaken} onChange={handleInputChange} rows={3} className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-medium text-slate-700 outline-none resize-none" placeholder="Solution steps..." />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-6">
              <button type="button" onClick={handleResetForm} className="px-6 py-2.5 bg-slate-500 text-white text-xs font-bold rounded uppercase">Reset Fields</button>
              <button type="button" onClick={() => { const r = records.find(rec => rec.jo === formData.jo); if (r) handleEdit(r); else alert("JO not found."); }} className="px-6 py-2.5 bg-indigo-600 text-white text-xs font-bold rounded uppercase">Locate Record</button>
              <button type="submit" className="px-8 py-2.5 bg-[#B91C1C] text-white text-sm font-black uppercase rounded shadow-lg transition-all"><RefreshCw className="w-4 h-4 mr-2 inline" /> Sync & Update</button>
            </div>
          </form>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1">{s.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-black text-slate-800 tracking-tight">{s.value}</p>
                <div className={`flex items-center text-[10px] font-bold ${s.up ? 'text-emerald-500' : 'text-red-500'}`}>{s.trend}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-tight">Active Infrastructure Registry</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-wider text-left border-b border-slate-200">
                  <th className="px-6 py-3">JO Number</th>
                  <th className="px-6 py-3">Category</th>
                  <th className="px-6 py-3">Turnaround</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReports.map((report) => (
                  <tr key={report.jo} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 font-black text-indigo-900">{report.jo}</td>
                    <td className="px-6 py-4 font-bold text-slate-600 uppercase text-[10px]">{report.category}</td>
                    <td className="px-6 py-4 font-black text-slate-700">{report.turnaroundTime}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                        report.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                      }`}>{report.status}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleEdit(report)} className="text-[#B91C1C] hover:text-red-700 font-black text-[10px] uppercase mr-3">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="bg-[#B91C1C] h-1 mt-auto"></div>
    </div>
  );
};

export default ReportingTab;
