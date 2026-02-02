// material-ui
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Box, Button, IconButton, MenuItem, Select } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addDevice, disableDevice, getDevices, updateDevice } from 'redux/deviceSlice';
import { toast } from 'react-toastify';
import DeviceForm from './devices-forms/DeviceForms';
import { getUsers } from 'redux/userSlice';
import Search from 'components/Search';

// ==============================|| DEVICES PAGE ||============================== //

export default function Devices() {
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const { devices, isLoading, error } = useSelector((state) => state.device);
  const { users } = useSelector((state) => state.user);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDevice, setSelectedDevice] = useState(null);
  const deviceId = selectedDevice?.id;

  // Check if user has "viewOnly" access for "Devices"
  const hasViewOnlyAccess = permissions?.some((permission) => permission.module === 'Devices' && permission.access === 'viewOnly');

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (device) => {
    setSelectedDevice(device);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedDevice(null);
    }, 300);
  };

  const handleAddDevice = async (values) => {
    try {
      await dispatch(addDevice(values)).unwrap();
      toast.success('Device added successfully!');
      dispatch(getDevices());
    } catch (error) {
      toast.error(error || 'Failed to add device. Please try again.');
    }
  };

  const handleEditDevice = async (values) => {
    try {
      await dispatch(updateDevice({ deviceId: deviceId, ...values })).unwrap();
      toast.success('Device updated successfully!');
      dispatch(getDevices());
    } catch (error) {
      toast.error(error || 'Failed to update device. Please try again.');
    }
  };

  const handleUpdateOperator = async (deviceId, user_id) => {
    if (!window.confirm('Are you sure you want to update the device operator?')) {
      return;
    }
    try {
      await dispatch(updateDevice({ deviceId, user_id })).unwrap();
      toast.success('Operator updated successfully!');
      dispatch(getDevices());
    } catch (error) {
      toast.error(error || 'Failed to update device. Please try again.');
    }
  };

  // Fetch all devices when the component mounts
  useEffect(() => {
    dispatch(getUsers({}));
  }, [dispatch]);

  useEffect(() => {
    const fetchDevices = async () => {
      await dispatch(getDevices(searchQuery));
    };

    fetchDevices();
  }, [dispatch, searchQuery]);

  const handleDisableDevice = async (deviceId) => {
    if (!window.confirm('Are you sure you want to delete this device?')) {
      return;
    }
    try {
      await dispatch(disableDevice(deviceId)).unwrap();
      toast.success('Device deleted successfully!');
      dispatch(getDevices());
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
    { field: 'device_name', headerName: 'Device Name', width: 150 },
    { field: 'device_type', headerName: 'Type', width: 100 },
    { field: 'serial_number', headerName: 'Serial Number', width: 150 },
    { field: 'project_user_name', headerName: 'Operator Name', width: 150 },
    { field: 'purchase_date', headerName: 'Purchase Date', width: 130 },
    { field: 'maintenance_date', headerName: 'Maintenance Date', width: 130 },
    ...(hasViewOnlyAccess
      ? []
      : [
          { field: 'status', headerName: 'Status', width: 100 },
          {
            field: 'assigned_to',
            headerName: 'Assigned To',
            width: 180,
            renderCell: (params) => {
              const filteredUsers = users?.filter((operator) => operator?.role_name?.toLowerCase() === 'operator');

              return (
                <Select
                  fullWidth
                  size="small"
                  value={filteredUsers?.some((operator) => operator.id === params.row.project_user_id) ? params.row.project_user_id : ''}
                  onChange={(event) => {
                    const user_id = event.target.value;
                    handleUpdateOperator(params.row.id, user_id);
                  }}
                >
                  {filteredUsers?.map((operator) => (
                    <MenuItem key={operator.id} value={operator.id}>
                      {operator.name}
                    </MenuItem>
                  ))}
                </Select>
              );
            },
            sortable: false
          },
          {
            field: 'action',
            headerName: 'Actions',
            width: 100,
            renderCell: (params) => (
              <>
                <IconButton
                  aria-label="edit device"
                  color="secondary"
                  onClick={() => {
                    handleOpenEditModal(params.row);
                  }}
                >
                  <EditOutlined />
                </IconButton>
                <IconButton
                  aria-label="delete device"
                  color="secondary"
                  onClick={() => {
                    handleDisableDevice(params.row.id);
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
          placeholder="Search devices..."
        />
        {!hasViewOnlyAccess && (
          <Button variant="contained" color="primary" onClick={handleOpenModal}>
            ADD DEVICE
          </Button>
        )}
      </Box>
      <MainCard title="Devices">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={devices}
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
        <DeviceForm
          open={open}
          onClose={handleCloseModal}
          onSubmit={selectedDevice ? handleEditDevice : handleAddDevice}
          device={selectedDevice}
        />
      </MainCard>
    </>
  );
}
