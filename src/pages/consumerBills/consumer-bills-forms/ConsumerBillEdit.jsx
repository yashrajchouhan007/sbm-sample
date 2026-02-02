import React, { useEffect } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import MainCard from 'components/MainCard';
import { TextField, MenuItem, Button, Grid, Typography, Box, Divider, InputAdornment, CircularProgress } from '@mui/material';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import ShowFullScreenBackdrop from 'components/ShowFullScreenBackdrop';
import { calculateBillHistory, getBillHistoryById, updateDrBillHistory } from 'redux/billslice';
import { toast } from 'react-toastify';

export default function ConsumerBillEdit() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { billHistory, isLoading, isBillCalculateLoading } = useSelector((state) => state.bill);

  useEffect(() => {
    dispatch(getBillHistoryById(id));
  }, [dispatch, id]);

  const handleCalculate = async (values) => {
    const { consumer_id, meter_no, previous_reading } = billHistory || {};

    if (!consumer_id || !meter_no) {
      toast.error('Consumer or meter information is missing. Please check the details and try again.');
      return;
    }

    const updatedValues = {
      ...values,
      current_reading: values.current_reading || null,
      no_of_person: values.no_of_person || null
    };

    let dataToSend = {
      consumer_id,
      meter_no,
      meter_status: updatedValues.meter_status
    };

    if (updatedValues.meter_status === 'Active') {
      dataToSend = {
        ...dataToSend,
        previous_reading: parseInt(previous_reading, 10),
        current_reading: updatedValues.current_reading
      };
    } else {
      dataToSend = {
        ...dataToSend,
        no_of_person: updatedValues.no_of_person
      };
    }

    try {
      await dispatch(calculateBillHistory(dataToSend)).unwrap();
      toast.success('Bill calculated successfully!');
    } catch (error) {
      toast.error(error || 'An error occurred while calculating the bill. Please try again.');
    }
  };

  const handleSubmit = async (values) => {
    const { previous_reading, terrif_type } = billHistory || {};

    const updatedValues = {
      ...values,
      current_reading: values.current_reading || null,
      no_of_person: values.no_of_person || null
    };

    // Prepare data to send
    const dataToSend = {
      meter_status: updatedValues.meter_status,
      terrif_type,
      no_of_person: updatedValues.no_of_person,
      ...(updatedValues.meter_status === 'Active' && {
        previous_reading: parseInt(previous_reading, 10) || null,
        current_reading: parseInt(updatedValues.current_reading, 10) || null
      })
    };

    try {
      await dispatch(updateDrBillHistory({ billId: id, ...dataToSend })).unwrap();
      toast.success('Bill updated successfully!');
      dispatch(getBillHistoryById(id));
    } catch (error) {
      toast.error(error || 'An error occurred while updating the bill. Please try again.');
    }
  };

  if (isLoading) return <ShowFullScreenBackdrop open={isLoading} />;

  return (
    <MainCard title="Consumer Bill Edit" backPath={`/consumer/history/${billHistory?.consumer_id}`}>
      <Box padding={2}>
        <Formik
          initialValues={{
            meter_status: billHistory?.meter_status || 'Active',
            current_reading: parseInt(billHistory?.current_reading, 10) || 0,
            no_of_person: parseInt(billHistory?.no_of_person, 10) || 0
          }}
          validationSchema={Yup.object().shape({
            meter_status: Yup.string().required('Meter status is required'),
            current_reading: Yup.number().nullable(),
            no_of_person: Yup.number().nullable()
          })}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleSubmit, errors, touched, isSubmitting }) => (
            <form onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                {/* Consumer Details Section */}
                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>
                    Consumer Details
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography variant="body1">
                    <strong>Consumer : </strong> {billHistory?.consumer_no || 'N/A'} | {billHistory?.consumer_name || 'N/A'} |{' '}
                    {billHistory?.consumer_address || 'N/A'}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body1">
                    <strong>Meter Number : </strong> {billHistory?.meter_no || 'N/A'}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body1">
                    <strong>Tariff : </strong> {billHistory?.terrif_type || 'N/A'}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body1">
                    <strong>Previous Date Bill : </strong> {billHistory?.previous_bill_date || 'N/A'}
                  </Typography>
                </Grid>

                {/* Previous Details Section */}
                <Grid item xs={12}>
                  <Divider sx={{ marginY: 1 }} />
                  <Typography variant="h6" gutterBottom>
                    Previous Details
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={4}>
                  <Box sx={{ textAlign: 'center', bgcolor: '#f0f0f0', p: 2, borderRadius: 2 }}>
                    <Typography>Previous Bill</Typography>
                    <Typography>{billHistory?.previous_bill_amount ?? '0'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ textAlign: 'center', bgcolor: '#f0f0f0', p: 2, borderRadius: 2 }}>
                    <Typography>Total Amount Paid</Typography>
                    <Typography>Rs. {billHistory?.amount_paid ?? '0'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ textAlign: 'center', bgcolor: '#f0f0f0', p: 2, borderRadius: 2 }}>
                    <Typography>Prev. Reading</Typography>
                    <Typography>{billHistory?.previous_reading ?? '0'}</Typography>
                  </Box>
                </Grid>

                {/* Meter Status Section */}
                <Grid item xs={12}>
                  <Divider sx={{ marginY: 1 }} />
                  <Typography variant="h6" gutterBottom>
                    Meter Status
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Meter Status"
                    name="meter_status"
                    value={values.meter_status}
                    onChange={handleChange}
                    error={touched.meter_status && Boolean(errors.meter_status)}
                    helperText={touched.meter_status && errors.meter_status}
                  >
                    <MenuItem value="Active">Active / Normal</MenuItem>
                    <MenuItem value="Faulty">Faulty</MenuItem>
                    <MenuItem value="Bypass">Bypass</MenuItem>
                    <MenuItem value="Unavailable">Unavailable</MenuItem>
                  </TextField>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label={values.meter_status === 'Active' ? 'Your Current Meter Reading' : 'No. of Person'}
                    name={values.meter_status === 'Active' ? 'current_reading' : 'no_of_person'}
                    value={values.meter_status === 'Active' ? values.current_reading : values.no_of_person}
                    onChange={(e) => {
                      const parsedValue = parseInt(e.target.value, 10) || 0;
                      handleChange({
                        target: {
                          name: e.target.name,
                          value: parsedValue
                        }
                      });
                    }}
                    error={Boolean(values.meter_status === 'Active' ? errors.current_reading : errors.no_of_person)}
                    helperText={values.meter_status === 'Active' ? errors.current_reading : errors.no_of_person}
                    InputProps={{
                      inputMode: 'numeric',
                      endAdornment: (
                        <InputAdornment position="end">
                          <Button size="small" variant="outlined" disabled={isBillCalculateLoading} onClick={() => handleCalculate(values)}>
                            {isBillCalculateLoading ? <CircularProgress size={20} /> : 'Enter'}
                          </Button>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>

                {/* Bill Details Section */}
                <Grid item xs={12}>
                  <Divider sx={{ marginY: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Bill Calculation
                  </Typography>
                </Grid>

                <Grid item xs={12} container>
                  <Grid item xs={6} mb={1}>
                    <Typography>Arrears / Balance :</Typography>
                  </Grid>
                  <Grid item xs={6} mb={1}>
                    <Typography>{billHistory?.arrears ?? '0'}</Typography>
                  </Grid>

                  <Grid item xs={6} mb={1}>
                    <Typography>Penalty / Interest :</Typography>
                  </Grid>
                  <Grid item xs={6} mb={1}>
                    <Typography>{billHistory?.penalty ?? '0'}</Typography>
                  </Grid>

                  <Grid item xs={6} mb={1}>
                    <Typography>Consumption :</Typography>
                  </Grid>
                  <Grid item xs={6} mb={1}>
                    <Typography>{billHistory?.consumption ?? '0'}</Typography>
                  </Grid>

                  <Grid item xs={6} mb={1}>
                    <Typography>Water Charges :</Typography>
                  </Grid>
                  <Grid item xs={6} mb={1}>
                    <Typography>{billHistory?.water_charges ?? '0'}</Typography>
                  </Grid>

                  <Grid item xs={6} mb={1}>
                    <Typography>Service Charges :</Typography>
                  </Grid>
                  <Grid item xs={6} mb={1}>
                    <Typography>{billHistory?.service_charges ?? '0'}</Typography>
                  </Grid>

                  <Grid item xs={6} mb={1}>
                    <Typography>Other Charges :</Typography>
                  </Grid>
                  <Grid item xs={6} mb={1}>
                    <Typography>{billHistory?.other_charges ?? '0'}</Typography>
                  </Grid>

                  {/* Total */}
                  <Grid item xs={6} mb={1}>
                    <Typography variant="h6" fontWeight="bold">
                      Total :
                    </Typography>
                  </Grid>
                  <Grid item xs={6} mb={1}>
                    <Typography variant="h6" fontWeight="bold">
                      {billHistory?.total ?? '0'}
                    </Typography>
                  </Grid>
                </Grid>

                <Grid container justifyContent="flex-end">
                  <Button variant="contained" color="primary" type="submit" disabled={isSubmitting}>
                    UPDATE
                  </Button>
                </Grid>
              </Grid>
            </form>
          )}
        </Formik>
      </Box>
    </MainCard>
  );
}
