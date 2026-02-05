
import { PMSRecord, OverallData } from './types';

export const MOCK_PMS_DATA: PMSRecord[] = [
  {
    jo: 'JO_IE-2026-00001',
    idNumber: '2014-3200',
    engineer: 'Kirby Sonza Salazar',
    category: 'Server & System',
    services: 'Active Directory Maintenance',
    dateReported: '2026-02-01',
    staffId: '2020-001',
    requestingStaff: 'Maria Clara',
    department: 'SUDD-CLAIMS',
    designation: 'Officer II',
    description: 'Slow login response for new users',
    actionTaken: 'Optimized DNS records and cleaned logs',
    status: 'Resolved',
    timeEncoded: '08:30 AM',
    dateResolved: '2026-02-01',
    timeResolved: '04:00 PM',
    turnaroundTime: '7h 30m',
    daysResolved: '1',
    feedback: 'Excellent response time',
    complexity: 'Moderate',
    customerRating: '5/5',
    rating: '5/5'
  },
  {
    jo: 'JO_IE-2026-00002',
    idNumber: '2018-4734',
    engineer: 'Richard Dayao Tumlos',
    category: 'Network & Hardware',
    services: 'Switch Configuration',
    dateReported: '2026-02-03',
    staffId: '2020-002',
    requestingStaff: 'Jose Rizal',
    department: 'CD FUND MGMT',
    designation: 'Manager',
    description: 'VLAN setup for new office floor',
    actionTaken: 'Configured trunk ports and tagged VLANs',
    status: 'On Progress',
    timeEncoded: '10:15 AM',
    dateResolved: '-',
    timeResolved: '-',
    turnaroundTime: '-',
    daysResolved: '-',
    feedback: '-',
    complexity: 'High',
    customerRating: '-',
    rating: '-'
  },
  {
    jo: 'JO_IE-2026-00003',
    idNumber: '2025-10415',
    engineer: 'Paul Subarba Catalan',
    category: 'Project Implementation',
    services: 'Security Audit',
    dateReported: '2026-02-04',
    staffId: '2021-003',
    requestingStaff: 'Juan Luna',
    department: 'ASD-INVENT',
    designation: 'Senior Analyst',
    description: 'Quarterly infrastructure penetration test',
    actionTaken: 'Initial scanning completed',
    status: 'On Hold',
    timeEncoded: '01:00 PM',
    dateResolved: '-',
    timeResolved: '-',
    turnaroundTime: '-',
    daysResolved: '-',
    feedback: '-',
    complexity: 'Critical',
    customerRating: '-',
    rating: '-'
  }
];

// Added OVERALL_PERFORMANCE_DATA to resolve import error in DataTab.tsx
// Fixed missing 'cancelled' property for CategoryStats
export const OVERALL_PERFORMANCE_DATA: OverallData[] = [
  {
    engineerName: 'Kirby Sonza Salazar',
    serverSystem: { resolved: 45, onHold: 2, onProgress: 3, cancelled: 0, total: 50, completion: '90.0%', aboveAverage: 'Yes' },
    networkHardware: { resolved: 38, onHold: 4, onProgress: 2, cancelled: 0, total: 44, completion: '86.4%', aboveAverage: 'Yes' },
    projectImplementation: { resolved: 12, onHold: 1, onProgress: 1, cancelled: 0, total: 14, completion: '85.7%', aboveAverage: 'Yes' }
  },
  {
    engineerName: 'Kieran Richmond Celis',
    serverSystem: { resolved: 32, onHold: 8, onProgress: 5, cancelled: 0, total: 45, completion: '71.1%', aboveAverage: 'No' },
    networkHardware: { resolved: 41, onHold: 1, onProgress: 3, cancelled: 0, total: 45, completion: '91.1%', aboveAverage: 'Yes' },
    projectImplementation: { resolved: 8, onHold: 4, onProgress: 2, cancelled: 0, total: 14, completion: '57.1%', aboveAverage: 'No' }
  },
  {
    engineerName: 'Richard Dayao Tumlos',
    serverSystem: { resolved: 52, onHold: 3, onProgress: 1, cancelled: 0, total: 56, completion: '92.9%', aboveAverage: 'Yes' },
    networkHardware: { resolved: 22, onHold: 12, onProgress: 6, cancelled: 0, total: 40, completion: '55.0%', aboveAverage: 'No' },
    projectImplementation: { resolved: 15, onHold: 2, onProgress: 0, cancelled: 0, total: 17, completion: '88.2%', aboveAverage: 'Yes' }
  },
  {
    engineerName: 'Paul Subarba Catalan',
    serverSystem: { resolved: 48, onHold: 5, onProgress: 2, cancelled: 0, total: 55, completion: '87.3%', aboveAverage: 'Yes' },
    networkHardware: { resolved: 35, onHold: 7, onProgress: 4, cancelled: 0, total: 46, completion: '76.1%', aboveAverage: 'No' },
    projectImplementation: { resolved: 21, onHold: 0, onProgress: 1, cancelled: 0, total: 22, completion: '95.5%', aboveAverage: 'Yes' }
  }
];
