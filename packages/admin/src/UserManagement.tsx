import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Edit,
  Delete,
  Visibility,
} from '@mui/icons-material';
import { DataGrid, GridColDef, GridActionsCellItem } from '@mui/x-data-grid';
import { UserManagementProps, UserData } from './types';
import { useAuth } from '@project/login';

const mockUsers: UserData[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    status: 'active',
    createdAt: '2023-01-15',
    lastLogin: '2023-12-01',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    status: 'active',
    createdAt: '2023-02-20',
    lastLogin: '2023-11-28',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'user',
    status: 'inactive',
    createdAt: '2023-03-10',
    lastLogin: '2023-10-15',
  },
  {
    id: '4',
    name: 'Alice Brown',
    email: 'alice@example.com',
    role: 'user',
    status: 'pending',
    createdAt: '2023-12-01',
    lastLogin: 'Never',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'success';
    case 'inactive':
      return 'error';
    case 'pending':
      return 'warning';
    default:
      return 'default';
  }
};

const getRoleColor = (role: string) => {
  return role === 'admin' ? 'primary' : 'default';
};

export const UserManagement: React.FC<UserManagementProps> = ({
  onUserUpdate,
  onUserDelete,
  className,
}) => {
  const { authState } = useAuth();
  const [users, setUsers] = useState<UserData[]>(mockUsers);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [editForm, setEditForm] = useState<Partial<UserData>>({});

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

  const handleEditUser = (user: UserData) => {
    setSelectedUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
    setEditDialogOpen(true);
  };

  const handleDeleteUser = (userId: string) => {
    if (onUserDelete) {
      onUserDelete(userId);
    } else {
      setUsers(prev => prev.filter(user => user.id !== userId));
    }
  };

  const handleSaveEdit = () => {
    if (selectedUser && editForm) {
      const updatedUser = { ...selectedUser, ...editForm };
      if (onUserUpdate) {
        onUserUpdate(updatedUser);
      } else {
        setUsers(prev =>
          prev.map(user =>
            user.id === selectedUser.id ? updatedUser : user
          )
        );
      }
    }
    setEditDialogOpen(false);
    setSelectedUser(null);
    setEditForm({});
  };

  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'name',
        headerName: 'Name',
        flex: 1,
        minWidth: 150,
      },
      {
        field: 'email',
        headerName: 'Email',
        flex: 1,
        minWidth: 200,
      },
      {
        field: 'role',
        headerName: 'Role',
        width: 100,
        renderCell: (params) => (
          <Chip
            label={params.value}
            color={getRoleColor(params.value)}
            size="small"
          />
        ),
      },
      {
        field: 'status',
        headerName: 'Status',
        width: 120,
        renderCell: (params) => (
          <Chip
            label={params.value}
            color={getStatusColor(params.value)}
            size="small"
          />
        ),
      },
      {
        field: 'createdAt',
        headerName: 'Created',
        width: 120,
        valueFormatter: (params) =>
          new Date(params.value).toLocaleDateString(),
      },
      {
        field: 'lastLogin',
        headerName: 'Last Login',
        width: 120,
      },
      {
        field: 'actions',
        type: 'actions',
        headerName: 'Actions',
        width: 120,
        getActions: (params) => [
          <GridActionsCellItem
            icon={<Tooltip title="View"><Visibility /></Tooltip>}
            label="View"
            onClick={() => console.log('View user:', params.row)}
          />,
          <GridActionsCellItem
            icon={<Tooltip title="Edit"><Edit /></Tooltip>}
            label="Edit"
            onClick={() => handleEditUser(params.row)}
          />,
          <GridActionsCellItem
            icon={<Tooltip title="Delete"><Delete /></Tooltip>}
            label="Delete"
            onClick={() => handleDeleteUser(params.row.id)}
            disabled={params.row.id === authState.user?.id}
          />,
        ],
      },
    ],
    [authState.user?.id]
  );

  return (
    <Box className={className} sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        User Management
      </Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
        Manage user accounts, roles, and permissions.
      </Typography>

      <Paper sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={users}
          columns={columns}
          pageSizeOptions={[10, 25, 50]}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 10 },
            },
          }}
          disableRowSelectionOnClick
          sx={{
            '& .MuiDataGrid-cell:focus': {
              outline: 'none',
            },
          }}
        />
      </Paper>

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Name"
              value={editForm.name || ''}
              onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Email"
              value={editForm.email || ''}
              onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select
                value={editForm.role || ''}
                label="Role"
                onChange={(e) => setEditForm(prev => ({ ...prev, role: e.target.value as 'user' | 'admin' }))}
              >
                <MenuItem value="user">User</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={editForm.status || ''}
                label="Status"
                onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value as 'active' | 'inactive' | 'pending' }))}
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
