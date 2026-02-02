import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add Rate
export const addRate = createAsyncThunk('rate/addRate', async (rateData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/ward/rate', rateData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Rate
export const updateRate = createAsyncThunk('rate/updateRate', async ({ rateId, ...rateData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/ward/rate/${rateId}`, rateData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Rate
export const disableRate = createAsyncThunk('rate/disableRate', async (rateId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/ward/rate/${rateId}`, { data: { is_deleted: true } });
    return { id: rateId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Rate by ID
export const getRateById = createAsyncThunk('rate/getRateById', async (rateId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/ward/rate/${rateId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Rates
export const getRates = createAsyncThunk('rate/getRates', async ({ town_id, searchQuery = '' }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/ward/rate', {
      params: { town_id, search: searchQuery }
    });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  rates: [],
  rate: null,
  isLoading: false,
  error: null
};

// Rate slice
const rateSlice = createSlice({
  name: 'rate',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add Rate
    builder
      .addCase(addRate.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addRate.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addRate.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Rate
    builder
      .addCase(updateRate.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateRate.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateRate.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Rate
    builder
      .addCase(disableRate.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableRate.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableRate.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Rate by ID
    builder
      .addCase(getRateById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRateById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.rate = action.payload;
      })
      .addCase(getRateById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Rates
    builder
      .addCase(getRates.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRates.fulfilled, (state, action) => {
        state.isLoading = false;
        state.rates = action.payload;
      })
      .addCase(getRates.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the rate slice reducer
export default rateSlice.reducer;
