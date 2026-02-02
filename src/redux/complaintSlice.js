import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Add complaint
export const addComplaint = createAsyncThunk('complaint/addComplaint', async (formData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/complaint', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update complaint
export const updateComplaint = createAsyncThunk('complaint/updateComplaint', async ({ complaintId, formData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/complaint/${complaintId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Disable Complaint
export const disableComplaint = createAsyncThunk('complaint/disableComplaint', async (complaintId, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/complaint/${complaintId}`, { data: { is_deleted: true } });
    return { id: complaintId, is_deleted: true };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Complaint by ID
export const getComplaintById = createAsyncThunk('complaint/getComplaintById', async (complaintId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/complaint/${complaintId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get all Complaints
export const getComplaints = createAsyncThunk('complaint/getComplaints', async ({ town_id, searchQuery = '' }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/complaint', {
      params: { town_id, search: searchQuery }
    });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Delete Images
export const deleteImage = createAsyncThunk('complaint/deleteImage', async ({ imageId, imageData }, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/complaint/image/${imageId}`, {
      data: { fileUrl: imageData }
    });
    return { id: imageId };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  complaints: [],
  complaint: null,
  isLoading: false,
  error: null
};

// Complaint slice
const complaintSlice = createSlice({
  name: 'complaint',
  initialState,
  reducers: {
    clearComplaint: (state) => {
      state.complaint = null;
    }
  },
  extraReducers: (builder) => {
    // Add Complaint
    builder
      .addCase(addComplaint.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addComplaint.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(addComplaint.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Complaint
    builder
      .addCase(updateComplaint.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateComplaint.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateComplaint.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Disable Complaint
    builder
      .addCase(disableComplaint.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(disableComplaint.fulfilled, (state, action) => {
        state.isLoading = false;
        state.complaints = state.complaints.map((complaint) =>
          complaint.id === action.payload.id ? { ...complaint, is_deleted: true } : complaint
        );
      })
      .addCase(disableComplaint.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Complaint by ID
    builder
      .addCase(getComplaintById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getComplaintById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.complaint = action.payload;
      })
      .addCase(getComplaintById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get all Complaints
    builder
      .addCase(getComplaints.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getComplaints.fulfilled, (state, action) => {
        state.isLoading = false;
        state.complaints = action.payload;
      })
      .addCase(getComplaints.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Delete Images
    builder
      .addCase(deleteImage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteImage.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteImage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

export const { clearComplaint } = complaintSlice.actions;

// Export the complaint slice reducer
export default complaintSlice.reducer;
