import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Get Dashboard
export const getDashboard = createAsyncThunk('dashboard/getRates', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/dashboard');
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Dashboard Details
export const getDashboardDetails = createAsyncThunk('dashboardDetails/getRates', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/dashboard/box');
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  dashboard: [],
  dashboardDetails: [],
  isLoading: false,
  error: null
};

// Dashboard slice
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getDashboard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDashboard.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dashboard = action.payload;
      })
      .addCase(getDashboard.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(getDashboardDetails.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDashboardDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dashboardDetails = action.payload;
      })
      .addCase(getDashboardDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the dashboard slice reducer
export default dashboardSlice.reducer;
