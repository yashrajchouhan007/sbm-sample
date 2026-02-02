import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from 'api/axiosInterceptor';

// Create Bill
export const createBill = createAsyncThunk('bill/createBill', async (billData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/bill/payment', billData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Bill by ID
export const getBillById = createAsyncThunk('bill/getBillById', async (consumerId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/bill/payment/history/${consumerId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Consumer Bill History
export const getConsumerBillHistory = createAsyncThunk('bill/getConsumerBillHistory', async (consumerId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/bill/history/${consumerId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Get Bill by ID
export const getBillHistoryById = createAsyncThunk('bill/getBillHistoryById', async (billId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/bill/${billId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Update Consumer Bill History For Credit
export const updateCrBillHistory = createAsyncThunk(
  'bill/updateCrBillHistory',
  async ({ billId, ...billHistoryData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/bill/history/${billId}`, billHistoryData);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Update Consumer Bill History For Debit
export const updateDrBillHistory = createAsyncThunk(
  'bill/updateDrBillHistory',
  async ({ billId, ...billHistoryData }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/bill/history/${billId}`, billHistoryData);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Something went wrong');
    }
  }
);

// Calculate Bill History
export const calculateBillHistory = createAsyncThunk('bill/calculateBillHistory', async (billUpdateData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/bill/calculation/admin', billUpdateData);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Something went wrong');
  }
});

// Initial state
const initialState = {
  bills: [],
  bill: null,
  billHistory: null,
  isLoading: false,
  isBillCalculateLoading: false,
  error: null
};

// Bill slice
const billSlice = createSlice({
  name: 'bill',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Create Bill
    builder
      .addCase(createBill.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createBill.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(createBill.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Bill by ID
    builder
      .addCase(getBillById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBillById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bill = action.payload;
      })
      .addCase(getBillById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Get Consumer Bill History
    builder
      .addCase(getConsumerBillHistory.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getConsumerBillHistory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bills = action.payload;
      })
      .addCase(getConsumerBillHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
        state.bills = [];
      });

    // Get Consumer Bill History by Id
    builder
      .addCase(getBillHistoryById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBillHistoryById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.billHistory = action.payload;
      })
      .addCase(getBillHistoryById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Consumer Cr Bill History
    builder
      .addCase(updateCrBillHistory.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateCrBillHistory.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateCrBillHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Update Consumer Cr Bill History
    builder
      .addCase(updateDrBillHistory.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateDrBillHistory.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateDrBillHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });

    // Calculation Bill History
    builder
      .addCase(calculateBillHistory.pending, (state) => {
        state.isBillCalculateLoading = true;
      })
      .addCase(calculateBillHistory.fulfilled, (state, action) => {
        state.isBillCalculateLoading = false;
        state.billHistory = { ...state.billHistory, ...action.payload };
      })
      .addCase(calculateBillHistory.rejected, (state, action) => {
        state.isBillCalculateLoading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

// Export the bill slice reducer
export default billSlice.reducer;
