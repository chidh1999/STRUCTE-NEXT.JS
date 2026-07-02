/**
 * Sync: backend/src/dashboard/interfaces/dashboard-overview.interface.ts
 */
export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  adminCount: number;
}

export interface DashboardHealth {
  status: string;
  timestamp: string;
}

export interface DashboardRecentUser {
  id: string;
  email: string;
  name: string;
  roles: string[];
  isActive: boolean;
}

export interface DashboardOverview {
  stats: DashboardStats;
  health: DashboardHealth;
  recentUsers: DashboardRecentUser[];
}
