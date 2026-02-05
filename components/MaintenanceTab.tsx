
import React, { useState, useRef } from 'react';
import { 
  Settings, UserPlus, Trash2, Plus, 
  Search, ShieldAlert, KeyRound, RefreshCcw, ShieldCheck, Fingerprint,
  Layers, Map, Building2, Briefcase, ClipboardCheck, Database, Download, Upload, 
  MapPin, Award, ShieldQuestion, UserCheck, UserX, Lock
} from 'lucide-react';
import { EngineerMaintenanceRecord, StaffMaintenanceRecord, DivisionRecord, PMSRecord } from '../types';

interface MaintenanceTabProps {
  engineers: EngineerMaintenanceRecord[];
  setEngineers: (val: EngineerMaintenanceRecord[]) => void;
  categories: string[];
  setCategories: (val: string[]) => void;
  statuses: string[];
  setStatuses: (val: string[]) => void;
  staffList: StaffMaintenanceRecord[];
  setStaffList: (val: StaffMaintenanceRecord[]) => void;
  departments: string[];
  setDepartments: (val: string[]) => void;
  designations: string[];
  setDesignations: (val: string[]) => void;
  divisions: DivisionRecord[];
  setDivisions: (val: DivisionRecord[]) => void;
  districts: string[];
  setDistricts: (val: string[]) => void;
  offices: string[];
  setOffices: (val: string[]) => void;
  onUpdatePassword: (id: string, newPass: string) => void;
  onFlagForReset: (id: string) => void;
  resetRequiredIds: string[];
  setResetRequiredIds?: (val: string[]) => void;
  authRegistry?: Record<string, string>;
  setAuthRegistry?: (val: Record<string, string>) => void;
  onAddEngineerExternal?: (record: EngineerMaintenanceRecord) => void;
  pmsRecords?: PMSRecord[];
  setPmsRecords?: (val: PMSRecord[]) => void;
}

export type MaintenanceCategory = 'PersonnelAccess' | 'Categories' | 'Statuses' | 'Staff' | 'Departments' | 'Designations' | 'Divisions' | 'Districts' | 'Database' | 'Assignments';

const MaintenanceTab: React.FC<MaintenanceTabProps> = ({ 
  engineers, setEngineers, 
  categories, setCategories, 
  statuses, setStatuses,
  staffList, setStaffList,
  departments, setDepartments,
  designations, setDesignations,
  divisions, setDivisions,
  districts, setDistricts,
  offices, setOffices,
  onUpdatePassword,
  onFlagForReset,
  resetRequiredIds,
  setResetRequiredIds,
  authRegistry = {},
  setAuthRegistry,
  onAddEngineerExternal,
  pmsRecords = [],
  setPmsRecords
}) => {
  const [activeCategory, setActiveCategory] = useState<MaintenanceCategory>('PersonnelAccess');
  const [editingPasswordId, setEditingPasswordId] = useState<string | null>(null);
  const [customPassword, setCustomPassword] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [newEngId, setNewEngId] = useState('');
  const [newEngFirst, setNewEngFirst] = useState('');
  const [newEngMiddle, setNewEngMiddle] = useState('');
  const [newEngLast, setNewEngLast] = useState('');
  const [newEngDesig, setNewEngDesig] = useState<'Senior Infrastructure Engineer' | 'Infrastructure Engineer'>('Infrastructure Engineer');

  const [newItemName, setNewItemName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddEngineer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEngId.trim() || !newEngFirst.trim() || !newEngLast.trim()) {
      alert("Validation Failure: Missing Identity Data.");
      return;
    }
    if (engineers.some(e => e.id === newEngId.trim())) {
      alert("Collision Alert: ID already registered in terminal matrix.");
      return;
    }
    const fullName = `${newEngFirst.trim()} ${newEngMiddle.trim() ? newEngMiddle.trim() + ' ' : ''}${newEngLast.trim()}`;
    const newRecord: EngineerMaintenanceRecord = { 
      id: newEngId.trim(), 
      firstName: newEngFirst.trim(), middleName: newEngMiddle.trim(), lastName: newEngLast.trim(),
      name: fullName, status: 'Active',
      designation: newEngDesig
    };
    if (onAddEngineerExternal) onAddEngineerExternal(newRecord);
    else setEngineers([...engineers, newRecord]);
    setNewEngId(''); setNewEngFirst(''); setNewEngMiddle(''); setNewEngLast('');
    alert(`Personnel ${fullName} successfully enrolled in the system.`);
  };

  const handleToggleEngStatus = (id: string) => {
    setEngineers(engineers.map(e => e.id === id ? { ...e, status: e.status === 'Active' ? 'Inactive' : 'Active' } : e));
  };

  const handleChangeEngineerRole = (id: string, newDesignation: any) => {
    setEngineers(engineers.map(e => e.id === id ? { ...e, designation: newDesignation } : e));
  };

  const submitEnrollment = (id: string) => {
    if (customPassword.length < 5) {
      alert("Security Error: Terminal key must be at least 5 characters.");
      return;
    }
    onUpdatePassword(id, customPassword);
    setEditingPasswordId(null);
    setCustomPassword('');
    alert("Terminal key synchronized.");
  };

  const filteredList = () => {
    const term = searchTerm.toLowerCase();
    switch (activeCategory) {
      case 'PersonnelAccess': return engineers.filter(e => e.name.toLowerCase().includes(term) || e.id.toLowerCase().includes(term));
      case 'Staff': return staffList.filter(s => s.name.toLowerCase().includes(term) || s.id.toLowerCase().includes(term));
      case 'Divisions': return divisions.filter(d => d.name.toLowerCase().includes(term));
      case 'Categories': return categories.filter(c => c.toLowerCase().includes(term));
      case 'Statuses': return statuses.filter(s => s.toLowerCase().includes(term));
      case 'Departments': return departments.filter(d => d.toLowerCase().includes(term));
      case 'Designations': return designations.filter(d => d.toLowerCase().includes(term));
      case 'Districts': return districts.filter(d => d.toLowerCase().includes(term));
      case 'Assignments': return offices.filter(o => o.toLowerCase().includes(term));
      default: return [];
    }
  };

  const handleDeleteItem = (item: any) => {
    if (window.confirm(`Purge "${item.name || item}"? This action cannot be undone.`)) {
      switch (activeCategory) {
        case 'Staff': setStaffList(staffList.filter(s => s.id !== item.id)); break;
        case 'Divisions': setDivisions(divisions.filter(d => d.name !== item.name)); break;
        case 'Categories': setCategories(categories.filter(c => c !== item)); break;
        case 'Statuses': setStatuses(statuses.filter(s => s !== item)); break;
        case 'Departments': setDepartments(departments.filter(d => d !== item)); break;
        case 'Designations': setDesignations(designations.filter(d => d !== item)); break;
        case 'Districts': setDistricts(districts.filter(d => d !== item)); break;
        case 'Assignments': setOffices(offices.filter(o => o !== item)); break;
        case 'PersonnelAccess': setEngineers(engineers.filter(e => e.id !== item.id)); break;
      }
    }
  };

  const NavButton = ({ cat, label, icon: Icon, count }: { cat: MaintenanceCategory, label: string, icon: any, count: number }) => (
    <button onClick={() => setActiveCategory(cat)} className={`flex items-center justify-between px-5 py-3 rounded-xl transition-all border ${activeCategory === cat ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-lg scale-[1.02]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}>
      <div className="flex items-center gap-3">
        <Icon className={`w-4 h-4 ${activeCategory === cat ? 'text-white' : 'text-slate-400'}`} />
        <span className="text-[11px] font-black uppercase tracking-tight">{label}</span>
      </div>
      <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${activeCategory === cat ? 'bg-white/20' : 'bg-slate-100'}`}>{count}</span>
    </button>
  );

  return (
    <div className="h-full w-full flex flex-col bg-[#F1F5F9] overflow-hidden font-sans text-slate-900">
      <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-900 rounded-2xl shadow-xl">
             <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">System Command</h2>
            <p className="text-xs text-slate-500 font-medium tracking-tight">Governance & Operational Registry Management</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-8 flex gap-8">
        <div className="w-72 flex flex-col gap-1.5 shrink-0 overflow-y-auto pr-2">
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] px-4 mb-2">Access & Security</p>
          <NavButton cat="PersonnelAccess" label="Personnel Registry" icon={Fingerprint} count={engineers.length} />
          
          <div className="h-4"></div>
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] px-4 mb-2">Assets Registry</p>
          <NavButton cat="Staff" label="Staff Assets" icon={UserPlus} count={staffList.length} />
          
          <div className="h-4"></div>
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] px-4 mb-2">Mappings</p>
          <NavButton cat="Divisions" label="Divisions" icon={Layers} count={divisions.length} />
          <NavButton cat="Districts" label="Districts" icon={Map} count={districts.length} />
          <NavButton cat="Departments" label="Departments" icon={Building2} count={departments.length} />
          <NavButton cat="Assignments" label="Offices" icon={MapPin} count={offices.length} />
          <NavButton cat="Categories" label="Matrix" icon={Briefcase} count={categories.length} />
          <NavButton cat="Statuses" label="Statuses" icon={ClipboardCheck} count={statuses.length} />

          <div className="h-4"></div>
          <NavButton cat="Database" label="DB Sync" icon={Database} count={pmsRecords.length} />
        </div>

        <div className="flex-1 flex flex-col bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">
                {activeCategory === 'PersonnelAccess' ? 'Personnel & Terminal Access' : `Registry: ${activeCategory}`}
              </h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                {activeCategory === 'PersonnelAccess' ? 'Coordinate operational identities and clearance levels.' : `Modify system mappings for ${activeCategory.toLowerCase()}.`}
              </p>
            </div>
            <div className="relative w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" placeholder="Search registry..." value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                className="w-full pl-12 pr-4 py-3 text-xs font-black text-slate-700 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all" 
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8">
            {activeCategory === 'PersonnelAccess' && (
              <div className="space-y-10">
                <div className="p-8 bg-slate-50 border border-slate-200 rounded-[2rem]">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-6 flex items-center gap-2">
                       <UserPlus className="w-4 h-4" /> Enroll New Agent
                    </h4>
                    <form onSubmit={handleAddEngineer} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] font-black uppercase text-slate-400 px-1">ID NUMBER</label>
                        <input type="text" value={newEngId} onChange={e => setNewEngId(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold" placeholder="20XX-XXXX" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] font-black uppercase text-slate-400 px-1">FIRST NAME</label>
                        <input type="text" value={newEngFirst} onChange={e => setNewEngFirst(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold" placeholder="First" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] font-black uppercase text-slate-400 px-1">MIDDLE NAME</label>
                        <input type="text" value={newEngMiddle} onChange={e => setNewEngMiddle(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold" placeholder="Middle" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] font-black uppercase text-slate-400 px-1">LAST NAME</label>
                        <input type="text" value={newEngLast} onChange={e => setNewEngLast(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold" placeholder="Last" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] font-black uppercase text-slate-400 px-1">ROLE</label>
                        <select value={newEngDesig} onChange={e => setNewEngDesig(e.target.value as any)} className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold outline-none">
                          <option value="Infrastructure Engineer">Standard User</option>
                          <option value="Senior Infrastructure Engineer">System Admin</option>
                        </select>
                      </div>
                      <button type="submit" className="bg-[#B91C1C] text-white py-3.5 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-red-700 transition-all">Enroll Agent</button>
                    </form>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredList().map((eng: any) => {
                    const needsReset = resetRequiredIds.includes(eng.id);
                    const isInactive = eng.status === 'Inactive';
                    const isEditing = editingPasswordId === eng.id;
                    const isAdmin = eng.designation === 'Senior Infrastructure Engineer';
                    const isCredentialed = !!authRegistry[eng.id];

                    return (
                      <div key={eng.id} className={`p-6 rounded-[2rem] border transition-all relative group ${isInactive ? 'bg-slate-50 opacity-60 grayscale' : 'bg-white hover:border-slate-300 shadow-sm border-slate-100'}`}>
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all ${isInactive ? 'bg-slate-200' : (isAdmin ? 'bg-indigo-600 shadow-indigo-100' : 'bg-slate-900 shadow-slate-200')}`}>
                               {isAdmin ? <Award className="w-8 h-8 text-white" /> : <Fingerprint className="w-8 h-8 text-white" />}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">{eng.name}</h4>
                                {isAdmin && <span className="bg-indigo-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-widest">ADMIN</span>}
                              </div>
                              <div className="flex items-center gap-2">
                                <p className="text-[10px] font-black text-[#B91C1C] uppercase tracking-[0.2em]">{eng.id}</p>
                                <span className={`text-[8px] font-black uppercase flex items-center gap-1 ${isCredentialed ? 'text-emerald-500' : 'text-amber-500'}`}>
                                  {isCredentialed ? <ShieldCheck className="w-2.5 h-2.5" /> : <ShieldQuestion className="w-2.5 h-2.5" />}
                                  {isCredentialed ? 'SECURE' : 'UNKEYED'}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mt-2">
                                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${isInactive ? 'bg-slate-200 text-slate-500' : 'bg-emerald-50 text-emerald-600'}`}>{eng.status}</span>
                                {needsReset && <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500 text-white animate-pulse">RESET REQUIRED</span>}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                             <button onClick={() => handleToggleEngStatus(eng.id)} className={`p-2 rounded-xl transition-all ${isInactive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400 hover:text-[#B91C1C]'}`} title={isInactive ? "Activate" : "Deactivate"}>
                                {isInactive ? <UserCheck className="w-5 h-5" /> : <UserX className="w-5 h-5" />}
                             </button>
                             <button onClick={() => handleDeleteItem(eng)} className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:text-red-600 transition-all">
                                <Trash2 className="w-5 h-5" />
                             </button>
                          </div>
                        </div>

                        <div className="bg-slate-50/50 p-4 rounded-2xl mb-6 border border-slate-100">
                           <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2">Operational Role</label>
                           <select 
                              value={eng.designation}
                              onChange={(e) => handleChangeEngineerRole(eng.id, e.target.value)}
                              className="w-full appearance-none bg-white border border-slate-200 rounded-xl px-4 py-2 text-[11px] font-black uppercase tracking-tight outline-none focus:ring-4 focus:ring-indigo-500/10"
                           >
                              <option value="Infrastructure Engineer">Infrastructure Engineer (User)</option>
                              <option value="Senior Infrastructure Engineer">Senior Infra Engineer (Admin)</option>
                           </select>
                        </div>

                        <div className="flex gap-3">
                           <button onClick={() => onFlagForReset(eng.id)} disabled={needsReset} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all ${needsReset ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-600'}`}>
                             <RefreshCcw className={`w-4 h-4 ${needsReset ? 'animate-spin' : ''}`} /> {needsReset ? 'Pending' : 'Flag Reset'}
                           </button>
                           <button onClick={() => { setEditingPasswordId(isEditing ? null : eng.id); setCustomPassword(''); }} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all ${isEditing ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'}`}>
                             <KeyRound className="w-4 h-4" /> {isEditing ? 'Cancel' : 'Enroll Key'}
                           </button>
                        </div>

                        {isEditing && (
                          <div className="mt-6 p-6 bg-slate-50 rounded-3xl border border-indigo-100 animate-in fade-in slide-in-from-top-4">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Terminal Key Sync</label>
                             <div className="flex gap-3">
                                <div className="relative flex-1">
                                   <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                   <input 
                                     type="password" value={customPassword} onChange={(e) => setCustomPassword(e.target.value)}
                                     className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-xs font-black text-slate-700 outline-none"
                                     placeholder="Enter Secure Key..."
                                   />
                                </div>
                                <button onClick={() => submitEnrollment(eng.id)} className="px-6 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg">Sync</button>
                             </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeCategory !== 'PersonnelAccess' && activeCategory !== 'Database' && (
              <div className="space-y-8">
                 <div className="p-8 bg-slate-50 border border-slate-200 rounded-[2rem]">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-6 flex items-center gap-2">
                       <Plus className="w-4 h-4" /> Add Registry Entry
                    </h4>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const name = newItemName.trim();
                      if (!name) return;
                      switch (activeCategory) {
                          case 'Categories': setCategories([...categories, name]); break;
                          case 'Statuses': setStatuses([...statuses, name]); break;
                          case 'Departments': setDepartments([...departments, name]); break;
                          case 'Designations': setDesignations([...designations, name]); break;
                          case 'Districts': setDistricts([...districts, name]); break;
                          case 'Assignments': setOffices([...offices, name]); break;
                          case 'Staff':
                            setStaffList([...staffList, { id: 'NEW-'+Date.now(), name: name, firstName: name, lastName: '', middleName: '', department: 'General', designation: 'Staff' }]);
                            break;
                      }
                      setNewItemName('');
                    }} className="flex gap-4">
                      <input type="text" value={newItemName} onChange={e => setNewItemName(e.target.value)} className="flex-1 bg-white border border-slate-200 rounded-2xl px-6 py-3.5 text-xs font-black uppercase" placeholder={`Define New Entry...`} />
                      <button type="submit" className="px-10 py-3.5 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">Enroll Entry</button>
                    </form>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredList().map((item: any, idx: number) => (
                       <div key={idx} className="flex items-center justify-between p-5 bg-white border border-slate-100 rounded-2xl group hover:shadow-lg transition-all">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-slate-400" /></div>
                             <span className="text-xs font-black text-slate-700 uppercase tracking-tight">{item.name || item}</span>
                          </div>
                          <button onClick={() => handleDeleteItem(item)} className="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 className="w-4 h-4" /></button>
                       </div>
                    ))}
                 </div>
              </div>
            )}

            {activeCategory === 'Database' && (
              <div className="max-w-3xl space-y-12">
                 <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10">
                       <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">Operational Registry Sync</h3>
                       <p className="text-indigo-300 text-xs font-black uppercase tracking-[0.2em]">Archival & Credential Management Control</p>
                       <div className="grid grid-cols-3 gap-10 mt-12">
                          <div>
                             <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">Personnel</p>
                             <p className="text-3xl font-black">{engineers.length}</p>
                          </div>
                          <div>
                             <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">Logs</p>
                             <p className="text-3xl font-black">{pmsRecords.length}</p>
                          </div>
                          <div>
                             <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">Keys</p>
                             <p className="text-3xl font-black">{Object.keys(authRegistry).length}</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-8">
                    <button onClick={() => {
                       const data = { 
                         engineers, categories, statuses, staffList, departments, designations, divisions, districts, offices, pmsRecords,
                         security: { authRegistry, resetRequiredIds }
                       };
                       const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                       const url = URL.createObjectURL(blob);
                       const a = document.createElement('a');
                       a.href = url;
                       a.download = `IICTD_FULL_REGISTRY_SYNC_${new Date().toISOString().split('T')[0]}.json`;
                       a.click();
                    }} className="flex flex-col items-center gap-6 p-10 bg-slate-50 border border-slate-200 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group">
                       <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"><Download className="w-8 h-8 text-slate-900" /></div>
                       <div className="text-center">
                          <h4 className="font-black text-slate-800 uppercase tracking-tight">Export Container</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Snapshot includes keys & personnel</p>
                       </div>
                    </button>

                    <button onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center gap-6 p-10 bg-slate-50 border border-slate-200 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group relative">
                       <input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                             const reader = new FileReader();
                             reader.onload = (ev) => {
                                try {
                                   const data = JSON.parse(ev.target?.result as string);
                                   if (window.confirm("Restore system with imported container? All current changes will be overwritten by this backup.")) {
                                      if (data.engineers) setEngineers(data.engineers);
                                      if (data.categories) setCategories(data.categories);
                                      if (data.statuses) setStatuses(data.statuses);
                                      if (data.staffList) setStaffList(data.staffList);
                                      if (data.pmsRecords && setPmsRecords) setPmsRecords(data.pmsRecords);
                                      if (data.security) {
                                        if (data.security.authRegistry && setAuthRegistry) setAuthRegistry(data.security.authRegistry);
                                        if (data.security.resetRequiredIds && setResetRequiredIds) setResetRequiredIds(data.security.resetRequiredIds);
                                      }
                                      alert("System synchronized successfully. Persistence verified.");
                                   }
                                } catch (err) { alert("Invalid container format."); }
                             };
                             reader.readAsText(file);
                          }
                       }} />
                       <div className="w-16 h-16 bg-[#B91C1C] rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"><Upload className="w-8 h-8 text-white" /></div>
                       <div className="text-center">
                          <h4 className="font-black text-slate-800 uppercase tracking-tight">Sync/Restore</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Upload external registry snapshot</p>
                       </div>
                    </button>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="bg-slate-900 h-1 shrink-0"></div>
    </div>
  );
};

export default MaintenanceTab;
