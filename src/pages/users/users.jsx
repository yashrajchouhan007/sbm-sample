// material-ui
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Box, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import UserForm from './users-forms/UserForm';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, disableUser, getUsers, updateUser } from 'redux/userSlice';
import { toast } from 'react-toastify';
import Search from 'components/Search';

// ==============================|| USER PAGE ||============================== //

export default function Users() {
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const { selectedTown } = useSelector((state) => state.town);
  const { users, isLoading, error } = useSelector((state) => state.user);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const userId = selectedUser?.id;

  // Check if user has "viewOnly" access for "Users"
  const hasViewOnlyAccess = permissions?.some((permission) => permission.module === 'Users' && permission.access === 'viewOnly');

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (user) => {
    setSelectedUser(user);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedUser(null);
    }, 300);
  };

  const handleAddUser = async (values) => {
    try {
      await dispatch(addUser(values)).unwrap();
      toast.success('User added successfully!');
      dispatch(getUsers({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Failed to add user. Please try again.');
    }
  };

  const handleEditUser = async (values) => {
    try {
      await dispatch(updateUser({ userId: userId, ...values })).unwrap();
      toast.success('User updated successfully!');
      dispatch(getUsers({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Failed to update user. Please try again.');
    }
  };

  // Fetch all users when the component mounts
  useEffect(() => {
    if (selectedTown || searchQuery) {
      dispatch(getUsers({ town_id: selectedTown, searchQuery }));
    }
  }, [dispatch, selectedTown, searchQuery]);

  const handleDisableUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }
    try {
      await dispatch(disableUser(userId)).unwrap();
      toast.success('User delete successfully!');
      dispatch(getUsers({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Something went wrong, please try again.');
    }
  };

  const handleSearch = debounce((value) => {
    setSearchQuery(value);
  }, 500); // Use lodash debounce

  const columns = [
    {
      field: 'serialNo',
      headerName: 'S.No',
      width: 100,
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.id) + 1
    },
    { field: 'project_name', headerName: 'Project Name', width: 200 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'email', headerName: 'Email', width: 250 },
    { field: 'role_name', headerName: 'Role', width: 100 },
    ...(hasViewOnlyAccess
      ? []
      : [
          {
            field: 'action',
            headerName: 'Actions',
            width: 100,
            renderCell: (params) => (
              <>
                <IconButton
                  aria-label="edit user"
                  color="secondary"
                  onClick={() => {
                    handleOpenEditModal(params.row);
                  }}
                >
                  <EditOutlined />
                </IconButton>
                <IconButton
                  aria-label="delete user"
                  color="secondary"
                  onClick={() => {
                    handleDisableUser(params.row.id);
                  }}
                >
                  <DeleteOutlined />
                </IconButton>
              </>
            ),
            sortable: false
          }
        ])
  ];

  return (
    <>
      <Box display="flex" justifyContent="space-between" mb={1}>
        <Search
          onChange={(e) => {
            handleSearch(e.target.value.trim());
          }}
          placeholder="Search users..."
        />
        {!hasViewOnlyAccess && (
          <Button variant="contained" color="primary" onClick={handleOpenModal}>
            ADD USER
          </Button>
        )}
      </Box>
      <MainCard title="Users Card">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={users}
            columns={columns}
            pagination
            pageSizeOptions={[5, 10, 25]}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                  page: 0
                }
              }
            }}
            loading={isLoading}
            error={error}
            getRowId={(row) => row.id}
          />
        </Box>
        <UserForm open={open} onClose={handleCloseModal} onSubmit={selectedUser ? handleEditUser : handleAddUser} user={selectedUser} />
      </MainCard>
    </>
  );
}
