export type UserRole = 'admin' | 'dean' | 'director' | 'counselor' | 'it_admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department: string;
  lastActive: string;
  status: 'active' | 'inactive';
  ssoEnabled: boolean;
}

export type RiskLevel = 'low' | 'medium' | 'high';

export interface Student {
  id: string;
  name: string;
  department: string;
  year: '1st' | '2nd' | '3rd' | '4th';
  phq9Score: number;
  gad7Score: number;
  riskLevel: RiskLevel;
  lastCheckIn: string;
  counselor: string;
  avatar: string;
  email: string;
}

export interface Department {
  id: string;
  name: string;
  lowRisk: number;
  mediumRisk: number;
  highRisk: number;
  totalStudents: number;
}

export interface Alert {
  id: string;
  studentId: string;
  cohortLabel: string;
  description: string;
  timestamp: string;
  level: RiskLevel;
  studentInitials: string;
  backgroundColor: string;
  textColor: string;
}

export interface CampusMetrics {
  healthScore: number;
  healthScoreDelta: number;
  avgPHQ9Score: number;
  phq9Delta: string;
  avgGAD7Score: number;
  gad7Delta: string;
  highRiskStudents: number;
  highRiskDelta: number;
}

export interface RiskMetrics {
  flaggedThisWeek: number;
  flaggedDelta: number;
  avgDaysToOutreach: number;
  outreachDelta: string;
  acceptedSessions: number;
  sessionsDelta: string;
  escalatedToCrisis: number;
  crisisDelta: number;
}

export interface StudentMetrics {
  totalEnrolled: number;
  enrolledDelta: number;
  screened: number;
  screeningPercentage: number;
  checkInResponseRate: number;
  responseRateDelta: string;
  pendingOutreach: number;
}

export interface TrendDataPoint {
  date: string;
  lowRisk: number;
  mediumRisk: number;
  highRisk: number;
}

export interface RiskEscalationDataPoint {
  day: string;
  newHighRisk: number;
  escalatedFromMedium: number;
}

export interface Campaign {
  id: string;
  name: string;
  cohort: string;
  sent: number;
  completed: number;
  deadline: string;
  status: 'active' | 'draft' | 'completed';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  target: string;
  ipAddress: string;
  type: 'view' | 'export' | 'flag';
}

export interface FeatureCard {
  id: string;
  badge: 'must-have' | 'nice-to-have';
  title: string;
  description: string;
}
