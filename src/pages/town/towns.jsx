// material-ui
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Box, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTown, disableTown, getTowns, updateTown } from 'redux/townSlice';
import { toast } from 'react-toastify';
import TownForm from './towns-forms/TownForm';
import Search from 'components/Search';

// ==============================|| TOWNS PAGE ||============================== //

export default function Towns() {
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const { towns, isLoading, error } = useSelector((state) => state.town);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTown, setSelectedTown] = useState(null);
  const townId = selectedTown?.id;

  // Check if user has "viewOnly" access for "Towns"
  const hasViewOnlyAccess = permissions?.some((permission) => permission.module === 'Towns' && permission.access === 'viewOnly');

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (town) => {
    setSelectedTown(town);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedTown(null);
    }, 300);
  };

  const handleAddTown = async (values) => {
    try {
      await dispatch(addTown(values)).unwrap();
      toast.success('Town added successfully!');
      dispatch(getTowns());
    } catch (error) {
      toast.error(error || 'Failed to add town. Please try again.');
    }
  };

  const handleEditTown = async (values) => {
    try {
      await dispatch(updateTown({ townId: townId, ...values })).unwrap();
      toast.success('Town updated successfully!');
      dispatch(getTowns());
    } catch (error) {
      toast.error(error || 'Failed to update town. Please try again.');
    }
  };

  // Fetch all towns when the component mounts or when searchQuery changes
  useEffect(() => {
    const fetchTowns = async () => {
      await dispatch(getTowns(searchQuery));
    };

    fetchTowns();
  }, [dispatch, searchQuery]);

  const handleDisableTown = async (townId) => {
    if (!window.confirm('Are you sure you want to delete this town?')) {
      return;
    }
    try {
      await dispatch(disableTown(townId)).unwrap();
      toast.success('Town deleted successfully!');
      dispatch(getTowns());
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
    { field: 'name', headerName: 'Town Name', width: 150 },
    {
      field: 'header_link',
      headerName: 'Header Link',
      width: 180,
      renderCell: (params) => (
        <a href={params.value} target="_blank" rel="noopener noreferrer" style={{ color: '#1677ff', textDecoration: 'none' }}>
          {params.value}
        </a>
      )
    },
    {
      field: 'footer_link',
      headerName: 'Footer Link',
      width: 180,
      renderCell: (params) => (
        <a href={params.value} target="_blank" rel="noopener noreferrer" style={{ color: '#1677ff', textDecoration: 'none' }}>
          {params.value}
        </a>
      )
    },
    {
      field: 'payment_link',
      headerName: 'Payment Link',
      width: 180,
      renderCell: (params) => (
        <a href={params.value} target="_blank" rel="noopener noreferrer" style={{ color: '#1677ff', textDecoration: 'none' }}>
          {params.value}
        </a>
      )
    },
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
                  aria-label="edit town"
                  color="secondary"
                  onClick={() => {
                    handleOpenEditModal(params.row);
                  }}
                >
                  <EditOutlined />
                </IconButton>
                <IconButton
                  aria-label="delete town"
                  color="secondary"
                  onClick={() => {
                    handleDisableTown(params.row.id);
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
          placeholder="Search towns..."
        />
        {!hasViewOnlyAccess && (
          <Button variant="contained" color="primary" onClick={handleOpenModal}>
            ADD TOWN
          </Button>
        )}
      </Box>
      <MainCard title="Towns Card">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={towns}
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
        <TownForm open={open} onClose={handleCloseModal} onSubmit={selectedTown ? handleEditTown : handleAddTown} town={selectedTown} />
      </MainCard>
    </>
  );
}
