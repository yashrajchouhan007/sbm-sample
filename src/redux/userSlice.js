import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add User
export const addUser = createAsyncThunk('user/addUser', async (userData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/project-user', userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update User
export const updateUser = createAsyncThunk('user/updateUser', async ({ userId, ...userData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/project-user/${userId}`, userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Profile User
export const profileUpdateUser = createAsyncThunk('user/profileUpdateUser', async ({ userId, ...userData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/project-user/profile/${userId}`, userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable User
export const disableUser = createAsyncThunk('user/disableUser', async (userId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/project-user/${userId}`, { data: { is_deleted: true } });
    return { id: userId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get User by ID
export const getUserById = createAsyncThunk('user/getUserById', async (userId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/project-user/${userId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all users
export const getUsers = createAsyncThunk('user/getUsers', async ({ town_id = '', searchQuery = '' }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/project-user', {
      params: { town_id, search: searchQuery }
    });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all users
export const getOperators = createAsyncThunk('operator/getOperators', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/project-user/operators');
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  users: [],
  user: null,
  operators: [],
  isLoading: false,
  error: null
};

// User slice
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add user
    builder
      .addCase(addUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update user
    builder
      .addCase(updateUser.pending, (state) => {
        state.isLoading = false;
      })
      .addCase(updateUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Updateprofile  user
    builder
      .addCase(profileUpdateUser.pending, (state) => {
        state.isLoading = false;
      })
      .addCase(profileUpdateUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(profileUpdateUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable user
    builder
      .addCase(disableUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get user by ID
    builder
      .addCase(getUserById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all users
    builder
      .addCase(getUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all users
    builder
      .addCase(getOperators.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOperators.fulfilled, (state, action) => {
        state.isLoading = false;
        state.operators = action.payload;
      })
      .addCase(getOperators.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the user slice reducer
export default userSlice.reducer;
