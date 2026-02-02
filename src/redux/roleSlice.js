import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add Role
export const addRole = createAsyncThunk('role/addRole', async (roleData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/role', roleData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Role
export const updateRole = createAsyncThunk('role/updateRole', async ({ roleId, ...roleData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/role/${roleId}`, roleData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Role
export const disableRole = createAsyncThunk('role/disableRole', async ({ roleId, projectId }, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/role/${roleId}`, { data: { is_deleted: true, project_id: projectId } });
    return { id: roleId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Role by ID
export const getRoleById = createAsyncThunk('role/getRoleById', async (roleId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/role/${roleId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Roles
export const getRoles = createAsyncThunk('role/getRoles', async (searchQuery = '', { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/role?search=${searchQuery}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  roles: [],
  role: null,
  isLoading: false,
  error: null
};

// Role slice
const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add Role
    builder
      .addCase(addRole.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addRole.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addRole.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Role
    builder
      .addCase(updateRole.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateRole.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Role
    builder
      .addCase(disableRole.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableRole.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableRole.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Role by ID
    builder
      .addCase(getRoleById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRoleById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.role = action.payload;
      })
      .addCase(getRoleById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Roles
    builder
      .addCase(getRoles.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRoles.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roles = action.payload;
      })
      .addCase(getRoles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the role slice reducer
export default roleSlice.reducer;
