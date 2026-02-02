import React, { useEffect } from 'react';
import { Grid, Typography, TextField, Divider, Box, Stack, Button, MenuItem } from '@mui/material';
import MainCard from 'components/MainCard';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { createBill, getBillById } from 'redux/billslice';
import { useParams } from 'react-router';
import ShowFullScreenBackdrop from 'components/ShowFullScreenBackdrop';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Payment() {
  const dispatch = useDispatch();
  const { bill, isLoading } = useSelector((state) => state.bill);
  const { id } = useParams();

  useEffect(() => {
    dispatch(getBillById(id));
  }, [dispatch, id]);

  const handleSubmitForm = async (values, { resetForm }) => {
    try {
      // Submit payment details
      await dispatch(createBill({ consumer_id: Number(id), ...values })).unwrap();

      await dispatch(getBillById(id)).unwrap();
      toast.success('Payment details saved successfully!');
      resetForm();
    } catch (error) {
      toast.error(error || 'Failed to save payment details. Please try again.');
    }
  };

  if (isLoading) return <ShowFullScreenBackdrop open={isLoading} />;

  return (
    <MainCard title="Payment Card" backPath={"/consumers"}>
      {/* Bill Details Section (Only showing details with labels) */}
      <Typography variant="h6" gutterBottom>
        Bill Details
      </Typography>

      <Grid container spacing={2}>
        {/* Consumer Details */}
        <Grid item xs={12} sm={6}>
          <Typography variant="body1">
            <strong>Consumer : </strong> {bill?.consumer_no || 'N/A'} | {bill?.consumer_name || 'N/A'} | {bill?.consumer_address || 'N/A'}
          </Typography>
        </Grid>

        {/* Meter Number */}
        <Grid item xs={12} sm={3}>
          <Typography variant="body1">
            <strong>Meter Number : </strong> {bill?.meter_no || 'N/A'}
          </Typography>
        </Grid>

        {/* Tariff */}
        <Grid item xs={12} sm={3}>
          <Typography variant="body1">
            <strong>Tariff : </strong> {bill?.terrif_type || 'N/A'}
          </Typography>
        </Grid>

        {/* Previous Date Bill */}
        <Grid item xs={12} sm={6}>
          <Typography variant="body1">
            <strong>Previous Date Bill : </strong> {bill?.payment_history?.bill_date || 'N/A'}
          </Typography>
        </Grid>

        {/* Link */}
        <Grid item xs={12} sm={3}>
          <Typography variant="body1">
            <strong>Consumer History : </strong>
            <Link to={`/consumer/history/${id}`}>Click here</Link>
          </Typography>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12} sm={3}>
          <Box sx={{ textAlign: 'center' }} bgcolor="#f0f0f0" p={2} borderRadius={2}>
            <Typography variant="body2">Previous Bill</Typography>
            <Typography variant="h6">Rs. {bill?.payment_history?.total_bill_amount ?? '0'}</Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Divider between Bill Details and Payment Details */}
      <Divider sx={{ my: 2 }} />

      {/* Payment Details Section (With input fields) */}
      <Typography variant="h6" gutterBottom>
        Payment Details
      </Typography>
      <Formik
        initialValues={{
          payment_date: '',
          payment_mode: '',
          amount_paid: '',
          remarks: ''
        }}
        validationSchema={Yup.object().shape({
          payment_date: Yup.date().required('Payment date is required'),
          payment_mode: Yup.string().trim().max(255).required('Payment mode is required'),
          amount_paid: Yup.number().required('Amount paid is required').min(1, 'Amount must be greater than 0'),
          remarks: Yup.string().trim().max(255)
        })}
        onSubmit={handleSubmitForm}
      >
        {({ errors, touched, handleChange, handleSubmit, isSubmitting, values }) => (
          <form noValidate onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Stack spacing={1}>
                  <TextField
                    label="Payment Date"
                    type="date"
                    variant="outlined"
                    fullWidth
                    name="payment_date"
                    value={values.payment_date}
                    onChange={handleChange}
                    InputLabelProps={{
                      shrink: true
                    }}
                    error={Boolean(touched.payment_date && errors.payment_date)}
                    helperText={touched.payment_date && errors.payment_date}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Stack spacing={1}>
                  <TextField
                    label="Payment Mode"
                    variant="outlined"
                    fullWidth
                    select
                    name="payment_mode"
                    value={values.payment_mode}
                    onChange={handleChange}
                    error={Boolean(touched.payment_mode && errors.payment_mode)}
                    helperText={touched.payment_mode && errors.payment_mode}
                  >
                    <MenuItem value="UPI">UPI</MenuItem>
                    <MenuItem value="Cash">Cash</MenuItem>
                    <MenuItem value="NEFT">NEFT</MenuItem>
                    <MenuItem value="Cheque">Cheque</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </TextField>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Stack spacing={1}>
                  <TextField
                    label="Amount Paid"
                    type="number"
                    variant="outlined"
                    fullWidth
                    name="amount_paid"
                    value={values.amount_paid}
                    onChange={(e) => {
                      let value = e.target.value;
                      if (/^\d*\.?\d{0,2}$/.test(value)) {
                        handleChange(e);
                      }
                    }}
                    error={Boolean(touched.amount_paid && errors.amount_paid)}
                    helperText={touched.amount_paid && errors.amount_paid}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Stack spacing={1}>
                  <TextField
                    label="Remarks"
                    variant="outlined"
                    fullWidth
                    name="remarks"
                    value={values.remarks}
                    onChange={handleChange}
                    error={Boolean(touched.remarks && errors.remarks)}
                    helperText={touched.remarks && errors.remarks}
                  />
                </Stack>
              </Grid>
            </Grid>

            <Grid container justifyContent="flex-end" mt={2}>
              <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                SAVE
              </Button>
            </Grid>
          </form>
        )}
      </Formik>
    </MainCard>
  );
}
