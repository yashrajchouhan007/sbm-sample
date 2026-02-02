// material-ui
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Box, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import RoleForm from './roles-forms/RoleForm';
import Search from 'components/Search';
import { addRole, updateRole, getRoles, disableRole } from 'redux/roleSlice';

// ==============================|| ROLES PAGE ||============================== //

export default function Roles() {
  const dispatch = useDispatch();
  const { roles, isLoading, error } = useSelector((state) => state.role);
  const [searchQuery, setSearchQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (role) => {
    setSelectedRole(role);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedRole(null);
    }, 300);
  };

  const handleAddRole = async (values) => {
    try {
      await dispatch(addRole(values)).unwrap();
      toast.success('Role added successfully!');
      dispatch(getRoles());
    } catch (error) {
      toast.error(error || 'Failed to add role. Please try again.');
    }
  };

  const handleEditRole = async (values) => {
    try {
      await dispatch(updateRole({ roleId: selectedRole.id, ...values })).unwrap();
      toast.success('Role updated successfully!');
      dispatch(getRoles());
    } catch (error) {
      toast.error(error || 'Failed to update role. Please try again.');
    }
  };

  const handleDeleteRole = async (roleId, projectId) => {
    if (!window.confirm('Are you sure you want to delete this role?')) {
      return;
    }
    try {
      await dispatch(disableRole({ roleId, projectId })).unwrap();
      toast.success('Role deleted successfully!');
      dispatch(getRoles());
    } catch (error) {
      toast.error(error || 'Failed to delete role. Please try again.');
    }
  };

  useEffect(() => {
    const fetchRoles = async () => {
      await dispatch(getRoles(searchQuery));
    };

    fetchRoles();
  }, [dispatch, searchQuery]);

  const handleSearch = debounce((value) => {
    setSearchQuery(value);
  }, 500); // Use lodash debounce

  const columns = [
    {
      field: 'serialNo',
      headerName: 'S.No',
      width: 100,
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.row.id) + 1
    },
    { field: 'project_name', headerName: 'Project Name', width: 200 },
    { field: 'name', headerName: 'Role Name', width: 200 },
    {
      field: 'action',
      headerName: 'Actions',
      width: 100,
      renderCell: (params) => (
        <>
          <IconButton aria-label="edit role" color="secondary" onClick={() => handleOpenEditModal(params.row)}>
            <EditOutlined />
          </IconButton>
          <IconButton aria-label="delete role" color="secondary" onClick={() => handleDeleteRole(params.row.id, params.row.project_id)}>
            <DeleteOutlined />
          </IconButton>
        </>
      ),
      sortable: false
    }
  ];

  return (
    <>
      <Box display="flex" justifyContent="space-between" mb={1}>
        <Search
          onChange={(e) => {
            handleSearch(e.target.value.trim());
          }}
          placeholder="Search roles..."
        />
        <Button variant="contained" color="primary" onClick={handleOpenModal}>
          ADD ROLE
        </Button>
      </Box>
      <MainCard title="Roles Card">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={roles}
            columns={columns}
            pageSize={5}
            rowsPerPageOptions={[5, 10, 20]}
            loading={isLoading}
            error={error}
            getRowId={(row) => row.id}
          />
        </Box>
        <RoleForm open={open} onClose={handleCloseModal} onSubmit={selectedRole ? handleEditRole : handleAddRole} role={selectedRole} />
      </MainCard>
    </>
  );
}
