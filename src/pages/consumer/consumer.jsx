// material-ui
import {
  DeleteOutlined,
  EditOutlined,
  CreditCardOutlined,
  HistoryOutlined,
  ExclamationCircleOutlined,
  CloudUploadOutlined
} from '@ant-design/icons';
import { Box, Button, CircularProgress, IconButton, Switch, Tooltip } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addConsumer, disableConsumer, downloadConsumer, getConsumerFilters, getConsumers, updateConsumer } from 'redux/consumerSlice';
import { toast } from 'react-toastify';
import ConsumerForm from './consumers-forms/ConsumerForm';
import { Link, useNavigate } from 'react-router-dom';
import Search from 'components/Search';
import { clearComplaint } from 'redux/complaintSlice';
import { useTokenInfo } from 'routes/ProtectedRoute';
import VisuallyHiddenInput from 'components/VisuallyHiddenInput';
import { downloadConsumerTemplate, uploadConsumerData } from 'redux/uploadConsumer';
import { downloadExcelFile } from 'utils/excelService';
import CommonAccordion from 'components/CommonFilterField';

// ==============================|| CONSUMERS PAGE ||============================== //

export default function Consumers() {
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const { consumers, filterItems, isLoading, isFilterLoading, error } = useSelector((state) => state.consumer);
  const { isDownloading, isUploading } = useSelector((state) => state.consumerUpload);
  const { selectedTown } = useSelector((state) => state.town);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConsumer, setSelectedConsumer] = useState(null);
  const { role } = useTokenInfo();
  const consumerId = selectedConsumer?.consumer_id;
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    terrif_type: '',
    zone_no: '',
    ward_no: '',
    date_filter: '',
    start_date: '',
    end_date: ''
  });

  // Check if user has "viewOnly" access for "Consumers"
  const hasViewOnlyAccess = permissions?.some((permission) => permission.module === 'Consumers' && permission.access === 'viewOnly');

  // Fetch all Filters
  useEffect(() => {
    if (selectedTown) {
      dispatch(getConsumerFilters({ selectedTown, filters }));
    }
  }, [dispatch, selectedTown, filters.zone_no, filters.ward_no]);

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (consumer) => {
    setSelectedConsumer(consumer);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedConsumer(null);
    }, 300);
  };

  const handleComplaintClick = () => {
    dispatch(clearComplaint());
    navigate('/complaint/form');
  };

  const handleAddConsumer = async (values) => {
    try {
      await dispatch(addConsumer(values)).unwrap();
      toast.success('Consumer added successfully!');
      dispatch(getConsumers({ selectedTown, type: 'admin' }));
    } catch (error) {
      toast.error(error || 'Failed to add consumer. Please try again.');
    }
  };

  const handleEditConsumer = async (values) => {
    try {
      await dispatch(updateConsumer({ consumerId: consumerId, ...values })).unwrap();
      toast.success('Consumer updated successfully!');
      dispatch(getConsumers({ selectedTown, type: 'admin' }));
    } catch (error) {
      toast.error(error || 'Failed to update consumer. Please try again.');
    }
  };

  // Fetch all consumers when the component mounts
  useEffect(() => {
    if (selectedTown || searchQuery) {
      dispatch(getConsumers({ selectedTown, searchQuery, filters }));
    }
  }, [dispatch, selectedTown, searchQuery, filters]);

  const handleDisableConsumer = async (consumerId) => {
    if (!window.confirm('Are you sure you want to delete this consumer?')) {
      return;
    }
    try {
      await dispatch(disableConsumer(consumerId)).unwrap();
      dispatch(getConsumers({ selectedTown, type: 'admin' }));
      toast.success('Consumer deleted successfully!');
    } catch (error) {
      toast.error(error || 'Something went wrong, please try again.');
    }
  };

  const handleStatusToggle = async (consumerId, projectId, townId, consumerNo, meterNo, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    try {
      await dispatch(
        updateConsumer({
          consumerId,
          project_id: projectId,
          town_id: townId,
          consumer_no: consumerNo,
          meter_no: meterNo,
          consumer_status: newStatus
        })
      ).unwrap();
      toast.success(`Consumer status updated to ${newStatus}`);
      dispatch(getConsumers({ selectedTown, type: 'admin' }));
    } catch (error) {
      toast.error(error || 'Failed to update consumer status. Please try again.');
    }
  };

  const handleSearch = debounce((value) => {
    setSearchQuery(value);
  }, 500); // Use lodash debounce

  // Handle file upload
  const handleFileUpload = async (event) => {
    const input = event.target;

    try {
      const file = input.files[0];
      if (!file) throw new Error('No file selected.');

      const formData = new FormData();
      formData.append('file', file);

      const response = await dispatch(uploadConsumerData({ town_id: selectedTown, formData })).unwrap();

      if (response?.status !== 'success') throw response;

      const { errors = [], errorsCount = 0 } = response.data || {};

      dispatch(getConsumers({ selectedTown, type: 'admin' }));

      if (errorsCount > 0) {
        generateErrorFile(errors);
        toast.error('Validation failed. Download the error file.');
      } else {
        toast.success('Consumer data uploaded successfully!');
      }
    } catch (error) {
      generateErrorFile(error?.data || []);
      toast.error(error?.message || 'Validation failed. Download the error file.');
    } finally {
      input.value = null;
    }
  };

  const generateErrorFile = (errorList) => {
    if (!errorList.length) return;

    const formattedErrors = errorList.flat().map(({ row, column, message, errors }) => ({
      Row: row ?? 'N/A',
      Errors: errors ? errors.map((err) => `${err.column}: ${err.message}`).join(', ') : `${column}: ${message}`
    }));

    downloadExcelFile(formattedErrors, 'upload_errors.xlsx');
  };

  // Handle file download
  const handleDownload = async () => {
    try {
      await dispatch(downloadConsumerTemplate()).unwrap();
      // toast.success('Template downloaded successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to download template');
    }
  };

  const handleConsumerDownload = async () => {
    try {
      await dispatch(
        downloadConsumer({
          selectedTown,
          type: 'admin',
          key: 'download',
          filters
        })
      ).unwrap();
    } catch (error) {
      console.log(error);
      toast.error(error || 'Failed to download the consumer data. Please try again');
    }
  };

  const handleFilterChange = (event) => {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  };

  const handleClear = () => {
    setFilters({ terrif_type: '', zone_no: '', ward_no: '', date_filter: '', start_date: '', end_date: '' });
  };

  const columns = [
    {
      field: 'serialNo',
      headerName: 'S.No',
      width: 100,
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.row.consumer_id) + 1
    },
    { field: 'project_name', headerName: 'Project Name', width: 150 },
    { field: 'town_name', headerName: 'Town Name', width: 150 },
    { field: 'consumer_name', headerName: 'Consumer Name', width: 150 },
    { field: 'consumer_address', headerName: 'Address', width: 200 },
    { field: 'terrif_type', headerName: 'Tariff Type', width: 100 },
    { field: 'meter_no', headerName: 'Meter No', width: 120 },
    { field: 'phone_no', headerName: 'Phone', width: 150 },
    { field: 'consumer_no', headerName: 'Consumer No', width: 100 },
    { field: 'refrence_no', headerName: 'Reference No', width: 120 },
    ...(hasViewOnlyAccess
      ? []
      : [
          {
            field: 'consumer_status',
            headerName: 'Status',
            width: 100,
            renderCell: (params) => (
              <Switch
                size="small"
                checked={params.row.consumer_status === 'active'}
                onChange={() =>
                  handleStatusToggle(
                    params.row.consumer_id,
                    params.row.project_id,
                    params.row.town_id,
                    params.row.consumer_no,
                    params.row.meter_no,
                    params.row.consumer_status
                  )
                }
                color="primary"
              />
            )
          },
          {
            field: 'action',
            headerName: 'Actions',
            width: role === 1 ? 100 : 200,
            renderCell: (params) => (
              <>
                {role !== 1 && (
                  <>
                    <IconButton aria-label="payment" color="secondary" component={Link} to={`/consumer/payment/${params.row.consumer_id}`}>
                      <CreditCardOutlined />
                    </IconButton>
                    <IconButton aria-label="history" color="secondary" component={Link} to={`/consumer/history/${params.row.consumer_id}`}>
                      <HistoryOutlined />
                    </IconButton>
                    <IconButton aria-label="complaints" color="secondary" onClick={() => handleComplaintClick(params.row.consumer_id)}>
                      <ExclamationCircleOutlined />
                    </IconButton>
                  </>
                )}
                <IconButton
                  aria-label="edit consumer"
                  color="secondary"
                  onClick={() => {
                    handleOpenEditModal(params.row);
                  }}
                >
                  <EditOutlined />
                </IconButton>
                <IconButton
                  aria-label="delete consumer"
                  color="secondary"
                  onClick={() => {
                    handleDisableConsumer(params.row.consumer_id);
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

  const filterFields = [
    {
      label: 'Terrif Type',
      name: 'terrif_type',
      type: 'select',
      value: filters.terrif_type,
      options: [
        { label: 'Residential', value: 'residential' },
        { label: 'Commercial', value: 'commercial' },
        { label: 'Institutional', value: 'institutional' },
        { label: 'Govt or Semi Govt', value: 'govt_or_semi_govt' }
      ]
    },
    {
      label: 'Zone',
      name: 'zone_no',
      type: 'select',
      value: filters.zone_no,
      options: filterItems?.zone?.map((zone) => ({ label: zone.zone, value: zone.zone })),
      loading: isFilterLoading ? true : false
    },
    {
      label: 'Ward Number',
      name: 'ward_no',
      type: 'select',
      value: filters.ward_no,
      options: filterItems?.ward?.map((ward) => ({ label: ward.ward_no, value: ward.ward_no })),
      loading: isFilterLoading ? true : false
    },
    {
      label: 'Date Range',
      name: 'date_filter',
      type: 'select',
      value: filters.date_filter,
      options: [
        { label: '30 Days', value: 'last_30_days' },
        { label: '60 Days', value: 'last_60_days' },
        { label: '90 Days', value: 'last_90_days' },
        { label: 'Custom', value: 'custom' }
      ]
    },
    ...(filters.date_filter === 'custom'
      ? [
          {
            label: 'Start Date',
            name: 'start_date',
            type: 'date',
            value: filters.start_date
          },
          {
            label: 'End Date',
            name: 'end_date',
            type: 'date',
            value: filters.end_date
          }
        ]
      : [])
  ];

  return (
    <>
      <Box mb={4}>
        <CommonAccordion filters={filterFields} onChange={handleFilterChange} onClear={handleClear} />
      </Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Search
          onChange={(e) => {
            handleSearch(e.target.value.trim());
          }}
          placeholder="Search consumers..."
        />
        {!(hasViewOnlyAccess || role === 1) && (
          <Box display="flex" gap={1} flexGrow={1} justifyContent="flex-end" mr={1}>
            <Tooltip title="Upload CSV">
              <Button
                component="label"
                role={undefined}
                variant="outlined"
                tabIndex={-1}
                startIcon={isUploading ? <CircularProgress size={20} /> : <CloudUploadOutlined />}
                size="small"
              >
                UPLOAD
                <VisuallyHiddenInput type="file" accept=".xls, .xlsx" onChange={handleFileUpload} />
              </Button>
            </Tooltip>
            <Tooltip title="Sample CSV">
              <Button variant="outlined" color="primary" size="small" onClick={handleDownload} disabled={isDownloading}>
                DOWNLOAD
              </Button>
            </Tooltip>
          </Box>
        )}
        {!hasViewOnlyAccess && (
          <Button variant="contained" color="primary" onClick={handleOpenModal}>
            ADD CONSUMER
          </Button>
        )}
      </Box>

      <MainCard title="Consumers Card">
        <Box display={'flex'} justifyContent={'end'} mt="-70px" mb="35px">
          <Tooltip title="Export Consumer Data">
            <Button size="small" onClick={handleConsumerDownload}>
              EXPORT
            </Button>
          </Tooltip>
        </Box>
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={consumers}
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
            getRowId={(row) => row.consumer_id}
          />
        </Box>
        <ConsumerForm
          open={open}
          onClose={handleCloseModal}
          onSubmit={selectedConsumer ? handleEditConsumer : handleAddConsumer}
          consumer={selectedConsumer}
        />
      </MainCard>
    </>
  );
}
