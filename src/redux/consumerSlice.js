import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';
import { downloadExcelFile } from 'utils/excelService';

// Add Consumer
export const addConsumer = createAsyncThunk('consumer/addConsumer', async (consumerData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/consumer', consumerData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Consumer
export const updateConsumer = createAsyncThunk('consumer/updateConsumer', async ({ consumerId, ...consumerData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/consumer/${consumerId}`, consumerData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Consumer
export const disableConsumer = createAsyncThunk('consumer/disableConsumer', async (consumerId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/consumer/${consumerId}`, { data: { is_deleted: true } });
    return { id: consumerId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Consumer by ID
export const getConsumerById = createAsyncThunk('consumer/getConsumerById', async (consumerId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/consumer/${consumerId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Consumers
export const getConsumers = createAsyncThunk(
  'consumer/getConsumers',
  async ({ selectedTown, searchQuery = '', filters = {} }, { rejectWithValue }) => {
    try {
      const params = { search: searchQuery, type: 'admin' };

      // Conditionally add parameters only if they have values
      if (selectedTown) params.town_id = selectedTown;
      if (filters.terrif_type) params.terrif_type = filters.terrif_type;
      if (filters.zone_no) params.zone_no = filters.zone_no;
      if (filters.ward_no) params.ward_no = filters.ward_no;
      if (filters.date_filter) params.date_filter = filters.date_filter;
      if (filters.start_date) params.start_date = filters.start_date;
      if (filters.end_date) params.end_date = filters.end_date;

      const response = await axiosInstance.get('/consumer', { params });

      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Get consumers based on search term
export const fetchConsumers = createAsyncThunk(
  'consumer/fetchConsumers',
  async ({ searchTerm = '', townId = null }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/consumer/search', {
        params: { name: searchTerm, town_id: townId }
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Download Consumers
export const downloadConsumer = createAsyncThunk(
  'consumer/downloadConsumer',
  async ({ selectedTown, type, key, filters }, { rejectWithValue }) => {
    try {
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (type) params.type = type;
      if (key) params.key = key;
      if (filters.terrif_type) params.terrif_type = filters.terrif_type;
      if (filters.zone_no) params.zone_no = filters.zone_no;
      if (filters.ward_no) params.ward_no = filters.ward_no;
      if (filters.date_filter) params.date_filter = filters.date_filter;
      if (filters.start_date) params.start_date = filters.start_date;
      if (filters.end_date) params.end_date = filters.end_date;

      const response = await axiosInstance.get('/consumer', {
        params,
        responseType: 'blob' // Important for handling file downloads
      });

      // Extract filename if provided in response headers
      const contentDisposition = response.headers['content-disposition'];
      const fileName = contentDisposition ? contentDisposition.split('filename=')[1]?.trim() || 'consumers.xlsx' : 'consumers.xlsx';

      // Pass the received blob to your modified function
      downloadExcelFile(response.data, fileName, true);

      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to download the consumers data');
    }
  }
);

// Get Consumer Filters
export const getConsumerFilters = createAsyncThunk(
  'consumer/getConsumerFilters',
  async ({ selectedTown, filters = {} }, { rejectWithValue }) => {
    try {
      const params = {};
      if (selectedTown) params.town_id = selectedTown;
      if (filters.zone_no) params.zone = filters.zone_no;
      if (filters.ward_no) params.ward = filters.ward_no;
      const response = await axiosInstance.get('/consumer/filters', {
        params
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Initial state
const initialState = {
  consumers: [],
  consumer: null,
  searchItem: [],
  filterItems: [],
  isLoading: false,
  isFilterLoading: false,
  error: null
};

// Consumer slice
const consumerSlice = createSlice({
  name: 'consumer',
  initialState,
  reducers: {
    clearSearchItems: (state) => {
      state.searchItem = [];
    }
  },
  extraReducers: (builder) => {
    // Add Consumer
    builder
      .addCase(addConsumer.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addConsumer.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addConsumer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Consumer
    builder
      .addCase(updateConsumer.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateConsumer.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateConsumer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Consumer
    builder
      .addCase(disableConsumer.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableConsumer.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableConsumer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Consumer by ID
    builder
      .addCase(getConsumerById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getConsumerById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.consumer = action.payload;
      })
      .addCase(getConsumerById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Consumers
    builder
      .addCase(getConsumers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getConsumers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.consumers = action.payload;
      })
      .addCase(getConsumers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Fetch all Consumers
    builder
      .addCase(fetchConsumers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchConsumers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.searchItem = action.payload;
      })
      .addCase(fetchConsumers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Download Consumers
    builder
      .addCase(downloadConsumer.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(downloadConsumer.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(downloadConsumer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      // Get Consumer Filters
      .addCase(getConsumerFilters.pending, (state) => {
        state.isFilterLoading = true;
      })
      .addCase(getConsumerFilters.fulfilled, (state, action) => {
        state.isFilterLoading = false;
        state.filterItems = action.payload;
      })
      .addCase(getConsumerFilters.rejected, (state, action) => {
        state.isFilterLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

export const { clearSearchItems } = consumerSlice.actions;

// Export the consumer slice reducer
export default consumerSlice.reducer;
