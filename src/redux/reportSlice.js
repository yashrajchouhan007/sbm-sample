import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';
import { downloadExcelFile } from 'utils/excelService';

// Get all report Billing
export const getReportBilling = createAsyncThunk(
  'report/getBilling',
  async ({ selectedTown, startDate, endDate, selectedZones, selectedWards, selectedOperators }, { rejectWithValue }) => {
    try {
      // Build params dynamically to include only non-empty values
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;
      if (selectedZones?.length) params.zone = selectedZones.join(',');
      if (selectedWards?.length) params.ward_id = selectedWards.join(',');
      if (selectedOperators?.length) params.operator_id = selectedOperators.join(',');

      const response = await axiosInstance.get('/report/bill', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Download Billing Report
export const downloadReportBilling = createAsyncThunk(
  'report/downloadBilling',
  async ({ selectedTown, startDate, endDate, selectedZones, selectedWards, selectedOperators, key }, { rejectWithValue }) => {
    try {
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;
      if (selectedZones?.length) params.zone = selectedZones.join(',');
      if (selectedWards?.length) params.ward_id = selectedWards.join(',');
      if (selectedOperators?.length) params.operator_id = selectedOperators.join(',');
      if (key) params.key = key;

      const response = await axiosInstance.get('/report/bill', {
        params,
        responseType: 'blob' // Important for handling file downloads
      });

      // Extract filename if provided in response headers
      let fileName = 'billing_report.xlsx';
      const contentDisposition = response.headers['content-disposition'];

      if (contentDisposition) {
        const matches = contentDisposition.match(/filename="?(.+?)"?$/);
        if (matches && matches[1]) {
          fileName = matches[1].trim();
        }
      }

      // Pass the received blob to your modified function
      downloadExcelFile(response.data, fileName, true);

      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to download the billing report');
    }
  }
);

// Get all report Collection
export const getReportCollection = createAsyncThunk(
  'report/getCollection',
  async ({ selectedTown, startDate, endDate, selectedZones, selectedWards, selectedOperators }, { rejectWithValue }) => {
    try {
      // Build params dynamically to include only non-empty values
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;
      if (selectedZones?.length) params.zone = selectedZones.join(',');
      if (selectedWards?.length) params.ward_id = selectedWards.join(',');
      if (selectedOperators?.length) params.operator_id = selectedOperators.join(',');

      const response = await axiosInstance.get('/report/collection', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Download collection Report
export const downloadReportcollection = createAsyncThunk(
  'report/downloadColleaction',
  async ({ selectedTown, startDate, endDate, selectedZones, selectedWards, selectedOperators, key }, { rejectWithValue }) => {
    try {
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;
      if (selectedZones?.length) params.zone = selectedZones.join(',');
      if (selectedWards?.length) params.ward_id = selectedWards.join(',');
      if (selectedOperators?.length) params.operator_id = selectedOperators.join(',');
      if (key) params.key = key;

      const response = await axiosInstance.get('/report/collection', {
        params,
        responseType: 'blob' // Important for handling file downloads
      });

      // Extract filename if provided in response headers
      let fileName = 'collection_report.xlsx';
      const contentDisposition = response.headers['content-disposition'];

      if (contentDisposition) {
        const matches = contentDisposition.match(/filename="?(.+?)"?$/);
        if (matches && matches[1]) {
          fileName = matches[1].trim();
        }
      }

      // Pass the received blob to your modified function
      downloadExcelFile(response.data, fileName, true);

      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to download the collection report');
    }
  }
);

// Get all report Complaint
export const getReportComplaint = createAsyncThunk(
  'report/getComplaint',
  async ({ selectedTown, startDate, endDate, selectedZones, selectedWards, selectedOperators }, { rejectWithValue }) => {
    try {
      // Build params dynamically to include only non-empty values
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;
      if (selectedZones?.length) params.zone = selectedZones.join(',');
      if (selectedWards?.length) params.ward_id = selectedWards.join(',');
      if (selectedOperators?.length) params.operator_id = selectedOperators.join(',');

      const response = await axiosInstance.get('/report/complaint', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Download Complaint Report
export const downloadReportComplaint = createAsyncThunk(
  'report/downloadComplaint',
  async ({ selectedTown, startDate, endDate,selectedZones, selectedWards, selectedOperators, key }, { rejectWithValue }) => {
    try {
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (startDate) params.start_date = startDate;
      if (endDate) params.end_date = endDate;
      if (selectedZones?.length) params.zone = selectedZones.join(',');
      if (selectedWards?.length) params.ward_id = selectedWards.join(',');
      if (selectedOperators?.length) params.operator_id = selectedOperators.join(',');
      if (key) params.key = key;

      const response = await axiosInstance.get('/report/complaint', {
        params,
        responseType: 'blob' // Important for handling file downloads
      });

      // Extract filename if provided in response headers
      let fileName = 'complaint_report.xlsx';
      const contentDisposition = response.headers['content-disposition'];

      if (contentDisposition) {
        const matches = contentDisposition.match(/filename="?(.+?)"?$/);
        if (matches && matches[1]) {
          fileName = matches[1].trim();
        }
      }
      // Pass the received blob to your modified function
      downloadExcelFile(response.data, fileName, true);

      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to download the complaint report');
    }
  }
);

// Initial state
const initialState = {
  reportBilling: [],
  reportCollection: [],
  reportComplaint: [],
  isLoading: false,
  error: null
};

// Report slice
const reportSlice = createSlice({
  name: 'report',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Get all billing
    builder
      .addCase(getReportBilling.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getReportBilling.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reportBilling = action.payload;
      })
      .addCase(getReportBilling.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Download all billing
    builder
      .addCase(downloadReportBilling.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(downloadReportBilling.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(downloadReportBilling.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all collection
    builder
      .addCase(getReportCollection.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getReportCollection.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reportCollection = action.payload;
      })
      .addCase(getReportCollection.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Download all collection
    builder
      .addCase(downloadReportcollection.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(downloadReportcollection.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(downloadReportcollection.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all complaint
    builder
      .addCase(getReportComplaint.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getReportComplaint.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reportComplaint = action.payload;
      })
      .addCase(getReportComplaint.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Download all complaint
    builder
      .addCase(downloadReportComplaint.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(downloadReportComplaint.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(downloadReportComplaint.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the report slice reducer
export default reportSlice.reducer;
