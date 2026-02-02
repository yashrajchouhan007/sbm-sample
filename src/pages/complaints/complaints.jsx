import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import MainCard from 'components/MainCard';
import { debounce } from 'lodash';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { clearComplaint, disableComplaint, getComplaints } from 'redux/complaintSlice';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import Search from 'components/Search';

export default function Complaints() {
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { selectedTown } = useSelector((state) => state.town);
  const [searchQuery, setSearchQuery] = useState('');
  const { complaints, isLoading } = useSelector((state) => state.complaint);

  // Check if user has "viewOnly" access for "Complaints"
  const hasViewOnlyAccess = permissions?.some((permission) => permission.module === 'Complaints' && permission.access === 'viewOnly');

  const handleOpenAddForm = () => {
    dispatch(clearComplaint());
    navigate('/complaint/form');
  };

  // Fetch all complaints on mount
  useEffect(() => {
    if (selectedTown || searchQuery) {
      dispatch(getComplaints({ town_id: selectedTown, searchQuery }));
    }
  }, [dispatch, selectedTown, searchQuery]);

  // Delete Complaint
  const handleDeleteComplaint = async (complaintId) => {
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    try {
      await dispatch(disableComplaint(complaintId)).unwrap();
      toast.success('Complaint deleted successfully!');
      dispatch(getComplaints({ town_id: selectedTown }));
    } catch (error) {
      toast.error(error || 'Failed to delete complaint.');
    }
  };

  const handleSearch = debounce((value) => {
    setSearchQuery(value);
  }, 500); // Use lodash debounce

  // Columns for DataGrid
  const columns = [
    {
      field: 'serialNo',
      headerName: 'S.No',
      width: 100,
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.row.id) + 1
    },
    { field: 'title', headerName: 'Title', width: 150 },
    { field: 'consumer_name', headerName: 'Consumer Name', width: 150 },
    { field: 'description', headerName: 'Description', width: 200 },
    { field: 'token_no', headerName: 'Token No', width: 150 },
    { field: 'status', headerName: 'Status', width: 100 },
    ...(hasViewOnlyAccess
      ? []
      : [
          {
            field: 'action',
            headerName: 'Actions',
            width: 150,
            renderCell: (params) => (
              <>
                <IconButton color="secondary" component={Link} to={`/complaint/form/${params.row.id}?mode=view`}>
                  <EyeOutlined />
                </IconButton>
                <IconButton color="secondary" component={Link} to={`/complaint/form/${params.row.id}`}>
                  <EditOutlined />
                </IconButton>
                <IconButton color="secondary" onClick={() => handleDeleteComplaint(params.row.id)}>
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
          placeholder="Search complaints..."
        />
        {!hasViewOnlyAccess && (
          <Button variant="contained" color="primary" onClick={handleOpenAddForm}>
            ADD COMPLAINT
          </Button>
        )}
      </Box>
      <MainCard title="Complaints">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={complaints}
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
            getRowId={(row) => row.id}
          />
        </Box>
      </MainCard>
    </>
  );
}
