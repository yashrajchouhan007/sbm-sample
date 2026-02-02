import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add Device
export const addDevice = createAsyncThunk('device/addDevice', async (deviceData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/device', deviceData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Device
export const updateDevice = createAsyncThunk('device/updateDevice', async ({ deviceId, ...deviceData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/device/${deviceId}`, deviceData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Device
export const disableDevice = createAsyncThunk('device/disableDevice', async (deviceId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/device/${deviceId}`, { data: { is_deleted: true } });
    return { id: deviceId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Device by ID
export const getDeviceById = createAsyncThunk('device/getDeviceById', async (deviceId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/device/${deviceId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Devices
export const getDevices = createAsyncThunk('device/getDevices', async (searchQuery = '', { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/device?search=${searchQuery}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  devices: [],
  device: null,
  isLoading: false,
  error: null
};

// Device slice
const deviceSlice = createSlice({
  name: 'device',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add Device
    builder
      .addCase(addDevice.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addDevice.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addDevice.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Device
    builder
      .addCase(updateDevice.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateDevice.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateDevice.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Device
    builder
      .addCase(disableDevice.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableDevice.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableDevice.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Device by ID
    builder
      .addCase(getDeviceById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDeviceById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.device = action.payload;
      })
      .addCase(getDeviceById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Devices
    builder
      .addCase(getDevices.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDevices.fulfilled, (state, action) => {
        state.isLoading = false;
        state.devices = action.payload;
      })
      .addCase(getDevices.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the device slice reducer
export default deviceSlice.reducer;
