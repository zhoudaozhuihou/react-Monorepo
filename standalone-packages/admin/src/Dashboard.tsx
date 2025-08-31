import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import {
  People,
  TrendingUp,
  AccountCircle,
  AttachMoney,
  Notifications,
  Security,
} from '@mui/icons-material';
import { DashboardProps, DashboardStats } from './types';
import { useAuth } from '@project/login';

const defaultStats: DashboardStats = {
  totalUsers: 1250,
  activeUsers: 892,
  newUsersThisMonth: 45,
  totalRevenue: 125000,
};

const StatCard: React.FC<{
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}> = ({ title, value, icon, color }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography color="textSecondary" gutterBottom variant="h6">
            {title}
          </Typography>
          <Typography variant="h4" component="div">
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            backgroundColor: color,
            borderRadius: '50%',
            p: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const RecentActivity: React.FC = () => (
  <Paper sx={{ p: 2, height: '100%' }}>
    <Typography variant="h6" gutterBottom>
      Recent Activity
    </Typography>
    <List>
      <ListItem>
        <ListItemIcon>
          <AccountCircle color="primary" />
        </ListItemIcon>
        <ListItemText
          primary="New user registered"
          secondary="John Doe joined the platform"
        />
      </ListItem>
      <Divider />
      <ListItem>
        <ListItemIcon>
          <Security color="warning" />
        </ListItemIcon>
        <ListItemText
          primary="Security alert"
          secondary="Multiple failed login attempts detected"
        />
      </ListItem>
      <Divider />
      <ListItem>
        <ListItemIcon>
          <Notifications color="info" />
        </ListItemIcon>
        <ListItemText
          primary="System update"
          secondary="Database maintenance completed"
        />
      </ListItem>
    </List>
  </Paper>
);

export const Dashboard: React.FC<DashboardProps> = ({ stats = defaultStats, className }) => {
  const { authState } = useAuth();

  if (!authState.isAuthenticated || authState.user?.role !== 'admin') {
    return (
      <Box
        className={className}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
        }}
      >
        <Typography variant="h5" color="error">
          Access denied. Admin privileges required.
        </Typography>
      </Box>
    );
  }

  return (
    <Box className={className} sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Welcome back, {authState.user.name}!
      </Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        Here's what's happening with your platform today.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Users"
            value={stats.totalUsers.toLocaleString()}
            icon={<People sx={{ color: 'white' }} />}
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Users"
            value={stats.activeUsers.toLocaleString()}
            icon={<TrendingUp sx={{ color: 'white' }} />}
            color="#2e7d32"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="New This Month"
            value={stats.newUsersThisMonth}
            icon={<AccountCircle sx={{ color: 'white' }} />}
            color="#ed6c02"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Revenue"
            value={`$${stats.totalRevenue.toLocaleString()}`}
            icon={<AttachMoney sx={{ color: 'white' }} />}
            color="#9c27b0"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" gutterBottom>
              Platform Overview
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                mt: 2,
              }}
            >
              <Box display="flex" justifyContent="space-between">
                <Typography>User Growth Rate</Typography>
                <Typography variant="h6" color="success.main">
                  +12.5%
                </Typography>
              </Box>
              <Box display="flex" justifyContent="space-between">
                <Typography>System Uptime</Typography>
                <Typography variant="h6" color="success.main">
                  99.9%
                </Typography>
              </Box>
              <Box display="flex" justifyContent="space-between">
                <Typography>Average Session Duration</Typography>
                <Typography variant="h6">24m 32s</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between">
                <Typography>Support Tickets</Typography>
                <Typography variant="h6" color="warning.main">
                  8 open
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <RecentActivity />
        </Grid>
      </Grid>
    </Box>
  );
};
