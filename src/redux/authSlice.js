// redux/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';
import LOCAL_STORAGE_KEYS from 'utils/storageKeys';
import { decryptData, encryptData } from 'utils/encryption';

export const loginUser = createAsyncThunk('auth/loginUser', async (userData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/auth/login', userData);
    return response.data; // Assuming the response contains a token
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

export const forgotPassword = createAsyncThunk('auth/forgotPassword', async (email, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/auth/forgot-password', email);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

export const generatePassword = createAsyncThunk('auth/generatePassword', async ({ email, password }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/auth/generate-password', { email, password });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

export const logoutUser = createAsyncThunk('auth/logoutUser', async (_, { rejectWithValue }) => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');

    if (!refreshToken) {
      throw new Error('Refresh token not available.');
    }

    const response = await axiosInstance.post('/auth/logout', { refreshToken });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

const initialState = {
  token: localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN) || null,
  name: localStorage.getItem(LOCAL_STORAGE_KEYS.NAME) || null,
  role: localStorage.getItem(LOCAL_STORAGE_KEYS.ROLE) || null,
  permissions: decryptData(localStorage.getItem(LOCAL_STORAGE_KEYS.PERMISSIONS), LOCAL_STORAGE_KEYS.SECRET_KEY) || [],
  isLoading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      const { name, role } = action.payload;
      state.name = name || '';
      state.role = role || '';

      // Update localStorage
      localStorage.setItem(LOCAL_STORAGE_KEYS.NAME, name || '');
      localStorage.setItem(LOCAL_STORAGE_KEYS.ROLE, role || '');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const { email, token, name, role, project, refreshToken, permissions, is_password_reset } = action.payload.data;

        // Update state and localStorage for name, role and email
        state.name = name;
        state.role = role;
        localStorage.setItem(LOCAL_STORAGE_KEYS.NAME, name);
        localStorage.setItem(LOCAL_STORAGE_KEYS.ROLE, role);
        localStorage.setItem(LOCAL_STORAGE_KEYS.EMAIL, email);

        // Only set the token if it has a valid value and if the password is reset
        if (token && is_password_reset) {
          state.token = token;
          state.permissions = permissions;
          localStorage.setItem(LOCAL_STORAGE_KEYS.TOKEN, token);
          localStorage.setItem(LOCAL_STORAGE_KEYS.PROJECT, project);
          localStorage.setItem(LOCAL_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
          const encryptedPermissions = encryptData(permissions, LOCAL_STORAGE_KEYS.SECRET_KEY);
          localStorage.setItem(LOCAL_STORAGE_KEYS.PERMISSIONS, encryptedPermissions);
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(generatePassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(generatePassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(generatePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.token = null;
        state.name = null;
        state.role = null;
        state.permissions = [];
        localStorage.clear();
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

export const { updateProfile } = authSlice.actions;

export default authSlice.reducer;
