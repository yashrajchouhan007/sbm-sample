// material-ui
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Box, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addRate, disableRate, getRates, updateRate } from 'redux/rateSlice';
import { toast } from 'react-toastify';
import RateForm from './rates-forms/RateForms';
import Search from 'components/Search';

// ==============================|| RATES PAGE ||============================== //

export default function Rates() {
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const { rates, isLoading, error } = useSelector((state) => state.rate);
  const { selectedTown } = useSelector((state) => state.town);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRate, setSelectedRate] = useState(null);
  const rateId = selectedRate?.id;

  // Check if user has "viewOnly" access for "Rates"
  const hasViewOnlyAccess = permissions?.some((permission) => permission.module === 'Rates' && permission.access === 'viewOnly');

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (rate) => {
    setSelectedRate(rate);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedRate(null);
    }, 300);
  };

  const handleAddRate = async (values) => {
    try {
      await dispatch(addRate(values)).unwrap();
      toast.success('Rate added successfully!');
      dispatch(getRates({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Failed to add rate. Please try again.');
    }
  };

  const handleEditRate = async (values) => {
    try {
      await dispatch(updateRate({ rateId: rateId, ...values })).unwrap();
      toast.success('Rate updated successfully!');
      dispatch(getRates({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Failed to update rate. Please try again.');
    }
  };

  // Fetch all rates when the component mounts
  useEffect(() => {
    if (selectedTown || searchQuery) {
      dispatch(getRates({ town_id: selectedTown, searchQuery }));
    }
  }, [dispatch, selectedTown, searchQuery]);

  const handleDisableRate = async (rateId) => {
    if (!window.confirm('Are you sure you want to delete this rate?')) {
      return;
    }
    try {
      await dispatch(disableRate(rateId)).unwrap();
      toast.success('Rate deleted successfully!');
      dispatch(getRates({ town_id: selectedTown }));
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
    { field: 'project_name', headerName: 'Project', width: 150 },
    { field: 'town_name', headerName: 'Town', width: 100 },
    { field: 'ward_name', headerName: 'Ward', width: 100 },
    { field: 'terrif_type', headerName: 'Type', width: 150 },
    { field: 'fix_rate', headerName: 'Fixed Rate', width: 100 },
    { field: 'unit_rate', headerName: 'Unit Rate', width: 100 },
    { field: 'per_capita', headerName: 'Per Capita', width: 100 },
    {
      field: 'late_fee',
      headerName: 'Late Fee',
      width: 100,
      renderCell: (params) => {
        return params.value || '-';
      }
    },
    {
      field: 'late_fee_percent',
      headerName: 'Late Fee Percent',
      width: 120,
      renderCell: (params) => {
        return params.value || '-';
      }
    },
    { field: 'effective_date', headerName: 'Effective Date', width: 130 },
    { field: 'due_date', headerName: 'Due Date', width: 130 },
    { field: 'start_range', headerName: 'Start Range', width: 100 },
    { field: 'end_range', headerName: 'End Range', width: 100 },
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
                  aria-label="edit rate"
                  color="secondary"
                  onClick={() => {
                    handleOpenEditModal(params.row);
                  }}
                >
                  <EditOutlined />
                </IconButton>
                <IconButton
                  aria-label="delete rate"
                  color="secondary"
                  onClick={() => {
                    handleDisableRate(params.row.id);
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
          placeholder="Search rates..."
        />
        {!hasViewOnlyAccess && (
          <Button variant="contained" color="primary" onClick={handleOpenModal}>
            ADD RATE
          </Button>
        )}
      </Box>
      <MainCard title="Rates">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={rates}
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
        <RateForm open={open} onClose={handleCloseModal} onSubmit={selectedRate ? handleEditRate : handleAddRate} rate={selectedRate} />
      </MainCard>
    </>
  );
}
