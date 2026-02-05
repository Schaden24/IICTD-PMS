
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PMSTab from './components/PMSTab';
import DataTab from './components/DataTab';
import KRAKPITab from './components/KRAKPITab';
import PersonnelStatsTab from './components/PersonnelStatsTab';
import IssueLogsTab from './components/IssueLogsTab';
import MaintenanceTab from './components/MaintenanceTab';
import SearchTab from './components/SearchTab';
import Login from './components/Login';
import { SidebarTab, PMSRecord, EngineerMaintenanceRecord, StaffMaintenanceRecord, UserRole, DivisionRecord } from './types';
import { MOCK_PMS_DATA } from './constants';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<UserRole>(UserRole.USER);
  const [currentUser, setCurrentUser] = useState<EngineerMaintenanceRecord | StaffMaintenanceRecord | null>(null);
  const [activeTab, setActiveTab] = useState<SidebarTab>(SidebarTab.DASHBOARD);

  // --- Persistent Storage Logic ---
  const getStored = <T,>(key: string, seed: T): T => {
    const saved = localStorage.getItem(key);
    try {
      return saved ? JSON.parse(saved) : seed;
    } catch (e) {
      return seed;
    }
  };

  // 1. Core Registries
  const [pmsRecords, setPmsRecords] = useState<PMSRecord[]>(() => getStored('pmsRecords', MOCK_PMS_DATA));
  const [authRegistry, setAuthRegistry] = useState<Record<string, string>>(() => getStored('authRegistry', {
    '2025-0001': '54321', // Root Admin
    '2014-3200': '12345',
    '2021-6461': '12345',
    '2018-4734': '12345',
    '2025-10415': '12345'
  }));
  const [resetRequiredIds, setResetRequiredIds] = useState<string[]>(() => getStored('resetRequiredIds', []));

  // 2. Personnel Matrix
  const [engineers, setEngineers] = useState<EngineerMaintenanceRecord[]>(() => getStored('engineers', [
    { id: '2014-3200', firstName: 'Kirby', middleName: 'Sonza', lastName: 'Salazar', name: 'Kirby Sonza Salazar', status: 'Active', designation: 'Senior Infrastructure Engineer' },
    { id: '2021-6461', firstName: 'Kieran Richmond', middleName: 'Montelijao', lastName: 'Celis', name: 'Kieran Richmond Montelijao Celis', status: 'Active', designation: 'Infrastructure Engineer' },
    { id: '2018-4734', firstName: 'Richard', middleName: 'Dayao', lastName: 'Tumlos', name: 'Richard Dayao Tumlos', status: 'Active', designation: 'Infrastructure Engineer' },
    { id: '2025-10415', firstName: 'Paul', middleName: 'Subarba', lastName: 'Catalan', name: 'Paul Subarba Catalan', status: 'Active', designation: 'Senior Infrastructure Engineer' }
  ]));

  // 3. Operational Configs
  const [categories, setCategories] = useState<string[]>(() => getStored('categories', ['Server & System', 'Network & Hardware', 'Project Implementation']));
  const [statuses, setStatuses] = useState<string[]>(() => getStored('statuses', ['On Progress', 'On Hold', 'Resolved', 'Cancelled']));
  const [departments, setDepartments] = useState<string[]>(() => getStored('departments', ['SUDD-CLAIMS', 'SUDD-SLP', 'CD FUND MGMT', 'CD-BILLS', 'MSD', 'HDBP-SA', 'ASD-INVENT']));
  const [designations, setDesignations] = useState<string[]>(() => getStored('designations', ['Officer I', 'Officer II', 'Manager', 'Senior Analyst', 'Specialist', 'Technical Lead']));
  const [divisions, setDivisions] = useState<DivisionRecord[]>(() => getStored('divisions', [{ name: 'Technical Operations', address: 'Level 4, Corporate Plaza' }]));
  const [districts, setDistricts] = useState<string[]>(() => getStored('districts', ['NCR North', 'NCR South', 'Visayas Hub', 'Mindanao Region']));
  const [offices, setOffices] = useState<string[]>(() => getStored('offices', ['Main Office - Iloilo', 'Bacolod Branch', 'Cebu Satellite']));
  const [staffList, setStaffList] = useState<StaffMaintenanceRecord[]>(() => getStored('staffList', [
    { id: '2020-001', firstName: 'Maria', middleName: '', lastName: 'Clara', name: 'Maria Clara', department: 'SUDD-CLAIMS', designation: 'Officer II' },
    { id: '2020-002', firstName: 'Jose', middleName: 'P', lastName: 'Rizal', name: 'Jose Rizal', department: 'CD FUND MGMT', designation: 'Manager' }
  ]));

  // Global Sync to LocalStorage
  useEffect(() => {
    const data = {
      pmsRecords, authRegistry, resetRequiredIds, engineers, categories, 
      statuses, departments, designations, divisions, districts, offices, staffList
    };
    Object.entries(data).forEach(([key, value]) => {
      localStorage.setItem(key, JSON.stringify(value));
    });
  }, [pmsRecords, authRegistry, resetRequiredIds, engineers, categories, statuses, departments, designations, divisions, districts, offices, staffList]);

  const handleLogin = (userRole: UserRole, userId: string) => {
    const userFound = engineers.find(e => e.id === userId) || staffList.find(s => s.id === userId);
    setRole(userRole);
    // Fixed: Ensure the fallback object matches the interface requirements of EngineerMaintenanceRecord | StaffMaintenanceRecord
    if (userFound) {
      setCurrentUser(userFound);
    } else {
      setCurrentUser({
        id: userId,
        firstName: userId,
        middleName: '',
        lastName: '',
        name: userId,
        department: 'SYSTEM',
        designation: userRole === UserRole.ADMIN ? 'Root Administrator' : 'System User'
      } as StaffMaintenanceRecord);
    }
    setIsAuthenticated(true);
    setActiveTab(userRole === UserRole.ADMIN ? SidebarTab.DASHBOARD : SidebarTab.ISSUE_LOGS);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setRole(UserRole.USER);
    setCurrentUser(null);
  };

  const handleUpdatePassword = (id: string, newPass: string) => {
    setAuthRegistry(prev => ({ ...prev, [id]: newPass }));
    setResetRequiredIds(prev => prev.filter(rid => rid !== id));
  };

  const handleFlagForReset = (id: string) => {
    if (!resetRequiredIds.includes(id)) {
      setResetRequiredIds(prev => [...prev, id]);
    }
  };

  const handleAddEngineer = (record: EngineerMaintenanceRecord) => {
    setEngineers(prev => [...prev, record]);
    setAuthRegistry(prev => ({ ...prev, [record.id]: '12345' })); // Auto-provision key
  };

  const handleAddOrUpdateRecord = (record: PMSRecord) => {
    setPmsRecords(prev => {
      const idx = prev.findIndex(r => r.jo === record.jo);
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = record;
        return updated;
      }
      return [record, ...prev];
    });
  };

  const handleDeleteRecord = (jo: string) => {
    setPmsRecords(prev => prev.filter(r => r.jo !== jo));
  };

  const renderContent = () => {
    if (role === UserRole.USER) {
      return (
        <IssueLogsTab 
          role={UserRole.USER}
          currentUser={currentUser || undefined}
          records={pmsRecords} 
          engineersList={engineers}
          categoriesList={categories}
          statusesList={statuses}
          staffList={staffList}
          onAddRecord={handleAddOrUpdateRecord} 
          onDeleteRecord={handleDeleteRecord}
        />
      );
    }

    switch (activeTab) {
      case SidebarTab.DASHBOARD:
        return <Dashboard setActiveTab={setActiveTab} records={pmsRecords} />;
      case SidebarTab.PMS:
        return <PMSTab records={pmsRecords} categoriesList={categories} statusesList={statuses} />;
      case SidebarTab.DATA:
        return <DataTab />;
      case SidebarTab.KRA_KPI:
        return <KRAKPITab />;
      case SidebarTab.PERSONNEL_STATS:
      case SidebarTab.TEAM_DATA:
        return <PersonnelStatsTab />;
      case SidebarTab.ISSUE_LOGS:
        return (
          <IssueLogsTab 
            role={UserRole.ADMIN}
            records={pmsRecords} 
            engineersList={engineers}
            categoriesList={categories}
            statusesList={statuses}
            staffList={staffList}
            onAddRecord={handleAddOrUpdateRecord} 
            onDeleteRecord={handleDeleteRecord}
          />
        );
      case SidebarTab.MAINTENANCE:
        return (
          <MaintenanceTab 
            engineers={engineers} setEngineers={setEngineers}
            categories={categories} setCategories={setCategories}
            statuses={statuses} setStatuses={setStatuses}
            staffList={staffList} setStaffList={setStaffList}
            departments={departments} setDepartments={setDepartments}
            designations={designations} setDesignations={setDesignations}
            divisions={divisions} setDivisions={setDivisions}
            districts={districts} setDistricts={setDistricts}
            offices={offices} setOffices={setOffices}
            onUpdatePassword={handleUpdatePassword}
            onFlagForReset={handleFlagForReset}
            resetRequiredIds={resetRequiredIds}
            setResetRequiredIds={setResetRequiredIds}
            authRegistry={authRegistry}
            setAuthRegistry={setAuthRegistry}
            onAddEngineerExternal={handleAddEngineer}
            pmsRecords={pmsRecords}
            setPmsRecords={setPmsRecords}
          />
        );
      case SidebarTab.MASTERLIST:
        return <SearchTab records={pmsRecords} categoriesList={categories} />;
      default:
        return <Dashboard setActiveTab={setActiveTab} records={pmsRecords} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <Login 
        onLogin={handleLogin} 
        authRegistry={authRegistry} 
        resetRequiredIds={resetRequiredIds}
        onUpdatePassword={handleUpdatePassword}
        engineersList={engineers}
      />
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden font-sans antialiased text-slate-900 bg-slate-100">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={role} 
        onLogout={handleLogout}
        currentUser={currentUser as any}
      />
      <main className="flex-1 relative overflow-hidden flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
