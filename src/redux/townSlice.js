import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add Town
export const addTown = createAsyncThunk('town/addTown', async (townData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/town', townData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Town
export const updateTown = createAsyncThunk('town/updateTown', async ({ townId, ...townData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/town/${townId}`, townData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Town
export const disableTown = createAsyncThunk('town/disableTown', async (townId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/town/${townId}`, { data: { is_deleted: true } });
    return { id: townId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Town by ID
export const getTownById = createAsyncThunk('town/getTownById', async (townId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/town/${townId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Towns
export const getTowns = createAsyncThunk('town/getTowns', async (searchQuery = '', { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/town?search=${searchQuery}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  towns: [],
  town: null,
  selectedTown: '',
  isLoading: false,
  error: null
};

// Town slice
const townSlice = createSlice({
  name: 'town',
  initialState,
  reducers: {
    setSelectedTown: (state, action) => {
      state.selectedTown = action.payload;
    },
    resetState: () => initialState
  },
  extraReducers: (builder) => {
    // Add Town
    builder
      .addCase(addTown.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addTown.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addTown.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Town
    builder
      .addCase(updateTown.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateTown.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateTown.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Town
    builder
      .addCase(disableTown.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableTown.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableTown.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Town by ID
    builder
      .addCase(getTownById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTownById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.town = action.payload;
      })
      .addCase(getTownById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Towns
    builder
      .addCase(getTowns.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTowns.fulfilled, (state, action) => {
        state.isLoading = false;
        state.towns = action.payload;
      })
      .addCase(getTowns.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

export const { setSelectedTown, resetState } = townSlice.actions;

// Export the town slice reducer
export default townSlice.reducer;
