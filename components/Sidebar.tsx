
import React from 'react';
import { 
  LayoutDashboard, Database, Activity, FileText, Users, 
  Briefcase, Settings, ListTodo, ShieldCheck, UserCircle, 
  LogOut, ShieldAlert, KeyRound, Search, Layers, Map, Search as SearchIcon
} from 'lucide-react';
import { SidebarTab, UserRole, StaffMaintenanceRecord } from '../types';

interface SidebarProps {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
  role: UserRole;
  onLogout: () => void;
  currentUser: StaffMaintenanceRecord | null;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role, onLogout, currentUser }) => {
  const adminItems = [
    { name: SidebarTab.DASHBOARD, icon: LayoutDashboard },
    { name: SidebarTab.ISSUE_LOGS, icon: ListTodo },
    { name: SidebarTab.PMS, icon: Briefcase },
    { name: SidebarTab.MASTERLIST, icon: SearchIcon },
    { name: SidebarTab.DATA, icon: Database },
    { name: SidebarTab.KRA_KPI, icon: Activity },
    { name: SidebarTab.PERSONNEL_STATS, icon: FileText },
    { name: SidebarTab.MAINTENANCE, icon: Settings },
    { name: SidebarTab.TEAM_DATA, icon: Users },
  ];

  const userItems = [
    { name: SidebarTab.ISSUE_LOGS, icon: ListTodo, label: 'Support Request Registry' },
  ];

  const items = role === UserRole.ADMIN ? adminItems : userItems;

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-full shadow-2xl z-50 overflow-hidden">
      {/* Brand Header */}
      <div className="p-8 pb-10 bg-gradient-to-br from-slate-900 to-indigo-950 relative border-b border-white/5">
        <div className={`absolute top-0 left-0 w-full h-1 ${role === UserRole.ADMIN ? 'bg-indigo-500' : 'bg-emerald-500'}`}></div>
        <div className="flex items-center gap-3 mb-2">
           <div className={`p-2 rounded-xl shadow-lg ${role === UserRole.ADMIN ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
              <ShieldCheck className="w-6 h-6 text-white" />
           </div>
           <h1 className="text-3xl font-black tracking-tighter text-white">IICTD</h1>
        </div>
        <p className={`text-[9px] uppercase font-black tracking-[0.3em] leading-none ${role === UserRole.ADMIN ? 'text-indigo-400' : 'text-emerald-400'}`}>
          {role === UserRole.ADMIN ? 'Admin Command' : 'User Support Portal'}
        </p>
      </div>

      {/* Navigation */}
      <div className="px-4 py-4 flex-1 overflow-y-auto">
        <p className="text-[10px] font-black text-slate-500 uppercase mb-6 px-4 tracking-[0.2em] opacity-80">
          {role === UserRole.ADMIN ? 'Operations Console' : 'Support Hub'}
        </p>
        <nav className="space-y-1.5">
          {items.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center space-x-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${
                activeTab === item.name
                  ? (role === UserRole.ADMIN ? 'bg-indigo-600 shadow-indigo-600/20' : 'bg-emerald-600 shadow-emerald-600/20') + ' text-white shadow-xl font-black scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeTab === item.name ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'}`} />
              <span className="text-[13px] font-bold tracking-tight">{(item as any).label || item.name}</span>
              {activeTab === item.name && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_white]" />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* User Footer with Logout */}
      <div className="mt-auto p-6 bg-slate-950/50 border-t border-white/5 backdrop-blur-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-black border border-white/10 shadow-lg ${role === UserRole.ADMIN ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
              {role === UserRole.ADMIN ? 'AD' : (currentUser?.name?.split(' ').map(n => n[0]).join('') || 'U')}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-black text-white tracking-tight truncate max-w-[100px]">
                {role === UserRole.ADMIN ? 'Admin' : currentUser?.name}
              </p>
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest truncate max-w-[100px]">
                {role === UserRole.ADMIN ? 'Root Operator' : currentUser?.department}
              </p>
            </div>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 border border-slate-800 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white hover:bg-red-950/30 hover:border-red-900/50 transition-all duration-300"
        >
          <LogOut className="w-3.5 h-3.5" />
          Terminate Session
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
