
import React, { useState } from 'react';
import { ShieldCheck, Lock, User, KeyRound, ArrowRight, ShieldAlert, Sparkles, AlertCircle, ShieldCheck as ShieldCheckIcon, UserCog, ShieldX } from 'lucide-react';
import { UserRole, EngineerMaintenanceRecord } from '../types';

interface LoginProps {
  onLogin: (role: UserRole, userId: string) => void;
  authRegistry: Record<string, string>;
  resetRequiredIds: string[];
  onUpdatePassword: (id: string, newPass: string) => void;
  engineersList: EngineerMaintenanceRecord[];
}

const Login: React.FC<LoginProps> = ({ onLogin, authRegistry, resetRequiredIds, onUpdatePassword, engineersList }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.USER);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Security Enrollment State
  const [isSettingNewPassword, setIsSettingNewPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const storedPassword = authRegistry[userId];
    const engineerRecord = engineersList.find(eng => eng.id === userId);

    setTimeout(() => {
      // 1. Check if ID exists and password matches
      if (storedPassword && storedPassword === password) {
        
        // 2. Check for Deactivation (Engineers only)
        if (engineerRecord && engineerRecord.status === 'Inactive') {
          setError("SECURITY ALERT: Terminal ID deactivated. Access Revoked.");
          setIsLoading(false);
          return;
        }

        // 3. Check for Reset Required
        if (resetRequiredIds.includes(userId)) {
          setIsSettingNewPassword(true);
          setIsLoading(false);
          return;
        }

        // 4. Validate Role vs Designation
        if (selectedRole === UserRole.ADMIN) {
          const isSenior = engineerRecord?.designation === 'Senior Infrastructure Engineer';
          const isRoot = userId === '2025-0001';

          if (isSenior || isRoot) {
            onLogin(UserRole.ADMIN, userId);
          } else {
            setError("AUTHORIZATION ERROR: Insufficient clearance for Admin Command.");
            setIsLoading(false);
            return;
          }
        } else {
          onLogin(UserRole.USER, userId);
        }
      } else {
        setError("AUTHENTICATION FAILED: Invalid Terminal ID or Access Key.");
      }
      setIsLoading(false);
    }, 800);
  };

  const handleEnrollPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (newPassword.length < 5) {
      setError("Security Policy: Access Key must be at least 5 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Validation Error: Access Keys do not match.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      onUpdatePassword(userId, newPassword);
      onLogin(UserRole.USER, userId);
      setIsLoading(false);
    }, 1000);
  };

  if (isSettingNewPassword) {
    return (
      <div className="min-h-screen w-full bg-[#0F172A] flex items-center justify-center p-6 relative overflow-hidden font-sans">
        <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>

        <div className="w-full max-w-md relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex p-4 bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl mb-4">
              <UserCog className="w-12 h-12 text-amber-500 animate-pulse" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-1">
              Security <span className="text-amber-500">Update</span>
            </h1>
            <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em]">Credential Renewal Required</p>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-xl rounded-[2.5rem] border border-slate-800 shadow-2xl p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-2xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-red-200 leading-relaxed">{error}</p>
              </div>
            )}

            <form onSubmit={handleEnrollPassword} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">New Access Key</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new key" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Confirm New Key</label>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new key" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold text-white outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 transition-all"
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all"
              >
                {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Sync Credentials <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#0F172A] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl mb-4">
            <ShieldCheck className={`w-12 h-12 ${selectedRole === UserRole.ADMIN ? 'text-indigo-500' : 'text-emerald-500'}`} />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-1">
            IICTD <span className="text-slate-500">Gateway</span>
          </h1>
          <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em]">Infrastructure & Security</p>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] border border-slate-800 shadow-2xl p-8">
          <div className="flex bg-slate-950 p-1.5 rounded-2xl mb-8 border border-slate-800/50">
            <button 
              type="button"
              onClick={() => { setSelectedRole(UserRole.USER); setError(null); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${selectedRole === UserRole.USER ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <User className="w-3.5 h-3.5" /> Staff Portal
            </button>
            <button 
              type="button"
              onClick={() => { setSelectedRole(UserRole.ADMIN); setError(null); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${selectedRole === UserRole.ADMIN ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <ShieldAlert className="w-3.5 h-3.5" /> Admin Console
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-2xl flex items-start gap-3">
              <ShieldX className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-[10px] font-bold text-red-200 leading-tight uppercase tracking-wide">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Terminal ID</label>
              <div className="relative group">
                <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${selectedRole === UserRole.ADMIN ? 'group-focus-within:text-indigo-400' : 'group-focus-within:text-emerald-400'} text-slate-500`}>
                  <KeyRound className="w-4 h-4" />
                </div>
                <input 
                  type="text" 
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder={selectedRole === UserRole.ADMIN ? "Admin ID" : "Employee ID"} 
                  className={`w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold text-white outline-none focus:ring-2 ${selectedRole === UserRole.ADMIN ? 'focus:ring-indigo-500/20 focus:border-indigo-500/50' : 'focus:ring-emerald-500/20 focus:border-emerald-500/50'} transition-all`}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Access Key</label>
              <div className="relative group">
                <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${selectedRole === UserRole.ADMIN ? 'group-focus-within:text-indigo-400' : 'group-focus-within:text-emerald-400'} text-slate-500`}>
                  <Lock className="w-4 h-4" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className={`w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold text-white outline-none focus:ring-2 ${selectedRole === UserRole.ADMIN ? 'focus:ring-indigo-500/20 focus:border-indigo-500/50' : 'focus:ring-emerald-500/20 focus:border-emerald-500/50'} transition-all`}
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full py-4 rounded-2xl text-white text-sm font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl transition-all ${isLoading ? 'bg-slate-800' : (selectedRole === UserRole.ADMIN ? 'bg-indigo-600 hover:bg-indigo-500' : 'bg-emerald-600 hover:bg-emerald-500')}`}
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Establish Connection <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-600">
           <div className="flex items-center gap-1.5"><Sparkles className="w-3 h-3" /> System Operational</div>
           <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
           <span>v5.0.4 Registry Complete</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
