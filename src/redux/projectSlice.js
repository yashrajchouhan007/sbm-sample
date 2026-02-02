import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add Project
export const addProject = createAsyncThunk('project/addProject', async (projectData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/project', projectData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Project
export const updateProject = createAsyncThunk('project/updateProject', async ({ projectId, ...projectData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/project/${projectId}`, projectData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Project
export const disableProject = createAsyncThunk('project/disableProject', async (projectId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/project/${projectId}`, { data: { is_deleted: true } });
    return { id: projectId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Project by ID
export const getProjectById = createAsyncThunk('project/getProjectById', async (projectId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/project/${projectId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Projects
export const getProjects = createAsyncThunk('project/getProjects', async (searchQuery = '', { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/project?search=${searchQuery}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  projects: [],
  project: null,
  isLoading: false,
  error: null
};

// Project slice
const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add Project
    builder
      .addCase(addProject.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addProject.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Project
    builder
      .addCase(updateProject.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProject.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Project
    builder
      .addCase(disableProject.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableProject.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(disableProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Project by ID
    builder
      .addCase(getProjectById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProjectById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.project = action.payload;
      })
      .addCase(getProjectById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Projects
    builder
      .addCase(getProjects.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.projects = action.payload;
      })
      .addCase(getProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the project slice reducer
export default projectSlice.reducer;
