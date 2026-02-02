// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import userReducer from './userSlice';
import wardReducer from './wardSlice';
import townReducer from './townSlice';
import projectReducer from './projectSlice';
import roleReducer from './roleSlice';
import consumerReducer from './consumerSlice';
import deviceReducer from './deviceSlice';
import rateReducer from './rateSlice';
import billReducer from './billslice';
import complaintReducer from './complaintSlice';
import reportReducer from './reportSlice';
import dashboardReducer from './dashboardSlice';
import consumerUploadReducer from './uploadConsumer';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    ward: wardReducer,
    town: townReducer,
    project: projectReducer,
    role: roleReducer,
    consumer: consumerReducer,
    device: deviceReducer,
    rate: rateReducer,
    bill: billReducer,
    complaint: complaintReducer,
    report: reportReducer,
    dashboard: dashboardReducer,
    consumerUpload: consumerUploadReducer
  }
});
