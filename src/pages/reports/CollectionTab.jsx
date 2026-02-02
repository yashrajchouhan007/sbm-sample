import React, { useEffect, useState } from 'react';
import {
  Box,
  TextField,
  MenuItem,
  Grid,
  Typography,
  FormControl,
  InputLabel,
  Select,
  Checkbox,
  ListItemText,
  Tooltip,
  Button
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { getUsers } from 'redux/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import { downloadReportcollection, getReportCollection } from 'redux/reportSlice';
import { getConsumerFilters } from 'redux/consumerSlice';

export default function CollectionTab() {
  const getStartOfMonth = () => {
    const date = new Date();
    date.setDate(1);
    return date.toISOString().split('T')[0];
  };

  const getTodayDate = () => {
    const date = new Date();
    return date.toISOString().split('T')[0];
  };

  const [startDate, setStartDate] = useState(getStartOfMonth() || '');
  const [endDate, setEndDate] = useState(getTodayDate() || '');
  const [selectedZones, setSelectedZones] = useState([]);
  const [selectedWards, setSelectedWards] = useState([]);
  const [selectedOperators, setSelectedOperators] = useState([]);
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.user);
  const { selectedTown } = useSelector((state) => state.town);
  const { filterItems } = useSelector((state) => state.consumer);
  const { reportCollection, isLoading } = useSelector((state) => state.report);
  const operators = users.filter((u) => u?.role_name?.toLowerCase() === 'operator');

  const handleZonesChange = (event) => {
    const { value } = event.target;
    if (value.includes('All')) {
      setSelectedZones(selectedZones.length === filterItems?.zone?.length ? [] : filterItems?.zone?.map((zone) => zone.zone));
    } else {
      setSelectedZones(value.filter((v) => v !== 'All'));
    }
  };

  const handleWardsChange = (event) => {
    const { value } = event.target;
    if (value.includes('All')) {
      setSelectedWards(selectedWards.length === filterItems?.ward?.length ? [] : filterItems?.ward?.map((ward) => ward.ward_id));
    } else {
      setSelectedWards(value.filter((v) => v !== 'All'));
    }
  };

  const handleOperatorsChange = (event) => {
    const { value } = event.target;
    if (value.includes('All')) {
      setSelectedOperators(selectedOperators.length === operators?.length ? [] : operators?.map((op) => op.id));
    } else {
      setSelectedOperators(value.filter((v) => v !== 'All'));
    }
  };

  // Fetch all Filters
  useEffect(() => {
    if (selectedTown) {
      dispatch(
        getConsumerFilters({
          selectedTown,
          filters: {
            zone_no: selectedZones.join(','),
            ward_no: selectedWards.join(',')
          }
        })
      );
    }
  }, [dispatch, selectedTown, selectedZones, selectedWards]);

  useEffect(() => {
    dispatch(getUsers({}));
  }, [dispatch]);

  useEffect(() => {
    if (selectedTown) {
      dispatch(
        getReportCollection({
          selectedTown,
          startDate,
          endDate,
          selectedZones,
          selectedWards,
          selectedOperators
        })
      );
    }
  }, [dispatch, selectedTown, startDate, endDate, selectedZones, selectedWards, selectedOperators]);

  const handleCollectionDownload = async () => {
    try {
      await dispatch(
        downloadReportcollection({
          selectedTown,
          startDate,
          endDate,
          selectedZones,
          selectedWards,
          selectedOperators,
          key: 'download'
        })
      ).unwrap();
    } catch (error) {
      console.log(error);
      toast.error(error || 'Failed to download the collection report. Please try again');
    }
  };

  const columns = [
    { field: 'serialNo', headerName: 'S.No', width: 80 },
    { field: 'bill_number', headerName: 'Bill No', width: 150 },
    { field: 'consumer_name', headerName: 'Name', width: 150 },
    { field: 'consumer_no', headerName: 'Consumer No', width: 150 },
    { field: 'consumer_address', headerName: 'Address', width: 150 },
    { field: 'mobile_no', headerName: 'Mobile No', width: 120 },
    { field: 'meter_no', headerName: 'Meter No', width: 120 },
    { field: 'terrif_type', headerName: 'Tariff Type', width: 120 },
    { field: 'town_name', headerName: 'Town', width: 120 },
    { field: 'sub_division', headerName: 'Sub Division', width: 120 },
    { field: 'ward', headerName: 'Ward', width: 100 },
    { field: 'zone', headerName: 'Zone', width: 100 },
    { field: 'unit_consumed', headerName: 'Unit Consumed', width: 120 },
    { field: 'bill_amount', headerName: 'Bill Amount', width: 120 },
    { field: 'reading_date', headerName: 'Reading Date', width: 120 },
    { field: 'due_date', headerName: 'Due Date', width: 120 },
    { field: 'previous_reading', headerName: 'Previous Reading', width: 150 },
    { field: 'consumption', headerName: 'Consumption', width: 120 },
    { field: 'meter_status', headerName: 'Meter Status', width: 120 },
    { field: 'amount_paid', headerName: 'Amount Paid', width: 120 },
    { field: 'payment_mode', headerName: 'Payment Mode', width: 120 },
    { field: 'payment_date', headerName: 'Payment Date', width: 120 }
  ];

  const rows = reportCollection.data
    ? reportCollection.data.map((row, index) => ({
        ...row,
        serialNo: index + 1
      }))
    : [];

  return (
    <Box>
      {/* Date Filters */}
      <Box display="flex" gap={2} mb={4}>
        <TextField
          label="Start Date"
          type="date"
          fullWidth
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="End Date"
          type="date"
          fullWidth
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />

        {/* Multi-Select Dropdowns */}
        <FormControl fullWidth>
          <InputLabel>Zone</InputLabel>
          <Select
            multiple
            value={selectedZones}
            onChange={handleZonesChange}
            renderValue={(selected) =>
              selected.length === filterItems.zone.length
                ? 'All'
                : filterItems?.zone
                    ?.filter((zone) => selected.includes(zone.zone))
                    .map((zone) => zone.zone)
                    .join(', ')
            }
          >
            <MenuItem value="All">
              <Checkbox checked={selectedZones.length === filterItems?.zone?.length} />
              <ListItemText primary="All" />
            </MenuItem>
            {filterItems?.zone?.map((zone) => (
              <MenuItem key={zone.id} value={zone.zone}>
                <Checkbox checked={selectedZones.includes(zone.zone)} />
                <ListItemText primary={zone.zone} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth>
          <InputLabel>Ward</InputLabel>
          <Select
            multiple
            value={selectedWards}
            onChange={handleWardsChange}
            renderValue={(selected) =>
              selected.length === filterItems.ward.length
                ? 'All'
                : filterItems?.ward
                    ?.filter((ward) => selected.includes(ward.ward_id))
                    .map((ward) => ward.ward_id)
                    .join(', ')
            }
          >
            <MenuItem value="All">
              <Checkbox checked={selectedWards.length === filterItems?.ward?.length} />
              <ListItemText primary="All" />
            </MenuItem>
            {filterItems?.ward?.map((ward) => (
              <MenuItem key={ward.ward_id} value={ward.ward_id}>
                <Checkbox checked={selectedWards.includes(ward.ward_id)} />
                <ListItemText primary={ward.ward_no} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Operator</InputLabel>
          <Select
            multiple
            value={selectedOperators}
            onChange={handleOperatorsChange}
            renderValue={(selected) =>
              selected.length === operators.length
                ? 'All'
                : operators
                    .filter((op) => selected.includes(op.id))
                    .map((op) => op.name)
                    .join(', ')
            }
          >
            <MenuItem value="All">
              <Checkbox checked={selectedOperators.length === operators.length} />
              <ListItemText primary="All" />
            </MenuItem>
            {operators.map((op) => (
              <MenuItem key={op.id} value={op.id}>
                <Checkbox checked={selectedOperators.includes(op.id)} />
                <ListItemText primary={op.name} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Info Boxes */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={3}>
          <Box bgcolor="#f0f0f0" p={2} borderRadius={2}>
            <Typography variant="h6">No. of Wards</Typography>
            <Typography variant="h5">{reportCollection?.summary?.total_wards || 0}</Typography>
          </Box>
        </Grid>
        <Grid item xs={3}>
          <Box bgcolor="#f0f0f0" p={2} borderRadius={2}>
            <Typography variant="h6">No. of Bills</Typography>
            <Typography variant="h5">{reportCollection?.summary?.total_bills || 0}</Typography>
          </Box>
        </Grid>
        <Grid item xs={3}>
          <Box bgcolor="#f0f0f0" p={2} borderRadius={2}>
            <Typography variant="h6">Total Collected </Typography>
            <Typography variant="h5">{reportCollection?.summary?.total_collected || 0}</Typography>
          </Box>
        </Grid>
        <Grid item xs={3}>
          <Box bgcolor="#f0f0f0" p={2} borderRadius={2}>
            <Typography variant="h6">Total Transactions</Typography>
            <Typography variant="h5">{reportCollection?.summary?.total_transactions || 0}</Typography>
          </Box>
        </Grid>
      </Grid>

      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Tooltip title="Export Collection Data">
          <Button variant="text" color="primary" size="small" onClick={handleCollectionDownload}>
            EXPORT
          </Button>
        </Tooltip>
      </Box>

      {/* Data Table */}
      <Box style={{ height: 400, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          loading={isLoading}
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
          getRowId={(row) => row.collection_id}
        />
      </Box>
    </Box>
  );
}
