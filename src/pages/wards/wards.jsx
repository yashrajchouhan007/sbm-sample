// material-ui
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Box, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addWard, disableWard, getWards, updateWard } from 'redux/wardSlice';
import { toast } from 'react-toastify';
import WardForm from './wards-forms/WardForm';
import Search from 'components/Search';

// ==============================|| WARDS PAGE ||============================== //

export default function Wards() {
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const { wards, isLoading, error } = useSelector((state) => state.ward);
  const { selectedTown } = useSelector((state) => state.town);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWard, setSelectedWard] = useState(null);
  const wardId = selectedWard?.id;

  // Check if user has "viewOnly" access for "Wards"
  const hasViewOnlyAccess = permissions?.some((permission) => permission.module === 'Wards' && permission.access === 'viewOnly');

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (ward) => {
    setSelectedWard(ward);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedWard(null);
    }, 300);
  };

  const handleAddWard = async (values) => {
    try {
      await dispatch(addWard(values)).unwrap();
      toast.success('Ward added successfully!');
      dispatch(getWards({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Failed to add ward. Please try again.');
    }
  };

  const handleEditWard = async (values) => {
    try {
      await dispatch(updateWard({ wardId: wardId, ...values })).unwrap();
      toast.success('Ward updated successfully!');
      dispatch(getWards({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Failed to update ward. Please try again.');
    }
  };

  // Fetch all wards when the component mounts or when selectedTown or searchQuery changes
  useEffect(() => {
    if (selectedTown || searchQuery) {
      dispatch(getWards({ town_id: selectedTown, searchQuery }));
    }
  }, [dispatch, selectedTown, searchQuery]);

  const handleDisableWard = async (wardId) => {
    if (!window.confirm('Are you sure you want to delete this ward?')) {
      return;
    }
    try {
      await dispatch(disableWard(wardId)).unwrap();
      toast.success('Ward delete successfully!');
      dispatch(getWards({ town_id: selectedTown }));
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
    { field: 'project_name', headerName: 'Project Name', width: 150 },
    { field: 'town_name', headerName: 'Town Name', width: 150 },
    { field: 'zone', headerName: 'Zone', width: 100 },
    { field: 'ward_no', headerName: 'Ward No', width: 100 },
    { field: 'name', headerName: 'Ward Name', width: 150 },
    { field: 'sub_division', headerName: 'Sub Division', width: 150 },
    { field: 'division', headerName: 'Division', width: 150 },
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
                  aria-label="edit ward"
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
                    handleDisableWard(params.row.id);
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
          placeholder="Search wards..."
        />
        {!hasViewOnlyAccess && (
          <Button variant="contained" color="primary" onClick={handleOpenModal}>
            ADD WARD
          </Button>
        )}
      </Box>
      <MainCard title="Wards Card">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={wards}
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
        <WardForm open={open} onClose={handleCloseModal} onSubmit={selectedWard ? handleEditWard : handleAddWard} ward={selectedWard} />
      </MainCard>
    </>
  );
}
