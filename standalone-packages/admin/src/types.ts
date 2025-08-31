export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  totalRevenue: number;
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  lastLogin: string;
}

export interface UserManagementProps {
  onUserUpdate?: (user: UserData) => void;
  onUserDelete?: (userId: string) => void;
  className?: string;
}

export interface DashboardProps {
  stats?: DashboardStats;
  className?: string;
}
