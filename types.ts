
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface TaskData {
  service: string;
  count: number;
}

export interface PerformanceData {
  date: string;
  completion: number;
}

export interface MonthlyData {
  day: number;
  percentage: number;
}

export interface YearlyData {
  month: string;
  completion: number;
}

export interface EngineerData {
  name: string;
  completed: number;
  notCompleted: number;
}

export interface DeptData {
  dept: string;
  tasks: number;
}

export interface EngineerMaintenanceRecord {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  name: string; 
  status: 'Active' | 'Inactive';
  designation: 'Senior Infrastructure Engineer' | 'Infrastructure Engineer';
}

export interface StaffMaintenanceRecord {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  name: string;
  department: string;
  designation: string;
}

export interface DivisionRecord {
  name: string;
  address: string;
}

export interface PMSRecord {
  jo: string;
  idNumber: string; // Engineer ID
  engineer: string;
  category: string;
  services: string;
  dateReported: string;
  staffId: string; // Staff ID
  requestingStaff: string;
  department: string;
  designation: string;
  description: string;
  actionTaken: string;
  status: string; // Changed from literal to string for dynamic maintenance
  timeEncoded: string;
  dateResolved: string;
  timeResolved: string;
  turnaroundTime: string;
  daysResolved: string;
  feedback: string;
  complexity: string;
  customerRating: string;
  rating: string;
}

export interface CategoryStats {
  resolved: number;
  onHold: number;
  onProgress: number;
  cancelled: number;
  total: number;
  completion: string;
  aboveAverage: string;
}

export interface OverallData {
  engineerName: string;
  serverSystem: CategoryStats;
  networkHardware: CategoryStats;
  projectImplementation: CategoryStats;
}

export enum SidebarTab {
  DASHBOARD = 'Dashboard',
  PMS = 'PMS',
  DATA = 'Data',
  KRA_KPI = 'KRA KPI',
  PERSONNEL_STATS = 'Personnel Stats',
  ISSUE_LOGS = 'Issue Logs',
  MAINTENANCE = 'Maintenance',
  TEAM_DATA = 'Team Data',
  MASTERLIST = 'Masterlist',
  USER_REQUESTS = 'Support Requests'
}
