import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add Ward
export const addWard = createAsyncThunk('ward/addWard', async (wardData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/ward', wardData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Ward
export const updateWard = createAsyncThunk('ward/updateWard', async ({ wardId, ...wardData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/ward/${wardId}`, wardData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Ward
export const disableWard = createAsyncThunk('ward/disableWard', async (wardId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/ward/${wardId}`, { data: { is_deleted: true } });
    return { id: wardId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Ward by ID
export const getWardById = createAsyncThunk('ward/getWardById', async (wardId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/ward/${wardId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Wards
export const getWards = createAsyncThunk('ward/getWards', async ({ town_id, searchQuery = '' }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/ward', {
      params: { town_id, search: searchQuery }
    });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  wards: [],
  ward: null,
  isLoading: false,
  error: null
};

// Ward slice
const wardSlice = createSlice({
  name: 'ward',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add Ward
    builder
      .addCase(addWard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addWard.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addWard.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Ward
    builder
      .addCase(updateWard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateWard.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateWard.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Ward
    builder
      .addCase(disableWard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableWard.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableWard.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Ward by ID
    builder
      .addCase(getWardById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getWardById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ward = action.payload;
      })
      .addCase(getWardById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Wards
    builder
      .addCase(getWards.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getWards.fulfilled, (state, action) => {
        state.isLoading = false;
        state.wards = action.payload;
      })
      .addCase(getWards.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the ward slice reducer
export default wardSlice.reducer;
