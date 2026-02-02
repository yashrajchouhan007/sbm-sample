import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Download Consumer Template
export const downloadConsumerTemplate = createAsyncThunk('consumer/downloadTemplate', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/consumer/download-excel', {
      responseType: 'blob' // To handle file download
    });
    // Create a downloadable link for the file
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'consumer_template.xlsx'); // File name
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to download template');
  }
});

// Upload Consumer Data
export const uploadConsumerData = createAsyncThunk('consumer/uploadData', async ({ town_id, formData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post(`/consumer/upload?town_id=${town_id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data' // Required for file uploads
      }
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to upload consumer data');
  }
});

// Initial state
const initialState = {
  isDownloading: false,
  isUploading: false,
  error: null
};

// Consumer slice
const consumerUploadSlice = createSlice({
  name: 'consumerUpload',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Download Template
    builder
      .addCase(downloadConsumerTemplate.pending, (state) => {
        state.isDownloading = true;
        state.error = null;
      })
      .addCase(downloadConsumerTemplate.fulfilled, (state) => {
        state.isDownloading = false;
      })
      .addCase(downloadConsumerTemplate.rejected, (state, action) => {
        state.isDownloading = false;
        state.error = action.payload || action.error.message;
      });

    // Upload Consumer Data
    builder
      .addCase(uploadConsumerData.pending, (state) => {
        state.isUploading = true;
        state.error = null;
      })
      .addCase(uploadConsumerData.fulfilled, (state) => {
        state.isUploading = false;
      })
      .addCase(uploadConsumerData.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the consumer slice reducer
export default consumerUploadSlice.reducer;
