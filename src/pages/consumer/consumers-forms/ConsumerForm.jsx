import React, { useEffect } from 'react';

// material-ui
import {
  Button,
  Grid,
  Stack,
  Dialog,
  MenuItem,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  IconButton,
  InputAdornment
} from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from 'redux/projectSlice';
import { getWards } from 'redux/wardSlice';
import { CloseOutlined } from '@ant-design/icons';
import { getTowns } from 'redux/townSlice';

const ConsumerForm = ({ open, onClose, onSubmit, consumer }) => {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);
  const { towns, selectedTown } = useSelector((state) => state.town);
  const { wards } = useSelector((state) => state.ward);
  const townId = parseInt(localStorage.getItem('townId'), 10);

  useEffect(() => {
    dispatch(getProjects());
    dispatch(getTowns());
  }, [dispatch]);

  useEffect(() => {
    if (selectedTown) {
      dispatch(getWards({ town_id: selectedTown }));
    }
  }, [dispatch, selectedTown]);

  const handleSubmitForm = async (values) => {
    try {
      await onSubmit(values);
      onClose();
    } catch (error) {
      toast.error('Failed to save consumer details.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{consumer ? 'Edit Consumer' : 'Add New Consumer'}</DialogTitle>
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={(theme) => ({
          position: 'absolute',
          right: 8,
          top: 8,
          color: theme.palette.grey[500]
        })}
      >
        <CloseOutlined />
      </IconButton>
      <DialogContent>
        <Formik
          initialValues={{
            project_id: consumer?.project_id || (projects?.length === 1 ? projects[0].id : ''),
            town_id: consumer?.town_id || townId || '',
            ward_id: consumer?.ward_id || '',
            zone: consumer?.zone || '',
            consumer_no: consumer?.consumer_no || '',
            old_consumer_no: consumer?.old_consumer_no || '',
            meter_no: consumer?.meter_no || '',
            refrence_no: consumer?.refrence_no || '',
            terrif_type: consumer?.terrif_type || '',
            node_start: consumer?.node_start || '',
            node_end: consumer?.node_end || '',
            consumer_name: consumer?.consumer_name || '',
            phone_no: consumer?.phone_no || '',
            secondary_phone_1: consumer?.secondary_phone_1 || '',
            secondary_phone_2: consumer?.secondary_phone_2 || '',
            phone_no: consumer?.phone_no || '',
            aadhaar_no: consumer?.aadhaar_no || '',
            // number_of_occupants: consumer?.number_of_occupants || '',
            consumer_address: consumer?.consumer_address || ''
          }}
          validationSchema={Yup.object().shape({
            project_id: Yup.string().trim().required('Project is required'),
            town_id: Yup.string().trim().required('Town is required'),
            ward_id: Yup.string().trim().required('Ward is required'),
            zone: Yup.string().trim().nullable(),
            consumer_no: Yup.string().trim().required('Consumer number is required'),
            old_consumer_no: Yup.string().trim().nullable(),
            meter_no: Yup.string().trim().required('Meter number is required'),
            refrence_no: Yup.string().trim().nullable(),
            terrif_type: Yup.string().trim().required('Tariff type is required'),
            node_start: Yup.string().trim().nullable(),
            node_end: Yup.string().trim().nullable(),
            consumer_name: Yup.string().trim().max(255).required('Consumer name is required'),
            phone_no: Yup.string().trim().nullable(),
            secondary_phone_1: Yup.string().trim().nullable(),
            secondary_phone_2: Yup.string().trim().nullable(),
            aadhaar_no: Yup.number()
              .nullable()
              .test('len', 'Aadhaar number must be exactly 12 digits', (value) => {
                return !value || value.toString().length === 12;
              }),
            // number_of_occupants: Yup.number().nullable(),
            consumer_address: Yup.string().trim().nullable()
          })}
          onSubmit={handleSubmitForm}
        >
          {({ errors, touched, handleChange, handleSubmit, isSubmitting, values, setFieldValue }) => (
            <form noValidate onSubmit={handleSubmit}>
              <Grid container spacing={3} mt={0}>
                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="project_id"
                      label="Project"
                      value={values.project_id || (projects?.length === 1 ? projects[0].id : '')}
                      name="project_id"
                      onChange={handleChange}
                      select
                      disabled={projects?.length === 1}
                      required
                      error={Boolean(touched.project_id && errors.project_id)}
                      helperText={touched.project_id && errors.project_id}
                    >
                      {projects?.map((project) => (
                        <MenuItem key={project.id} value={project.id}>
                          {project.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="town_id"
                      value={values?.town_id}
                      label="Town"
                      name="town_id"
                      onChange={handleChange}
                      select
                      required
                      disabled={Boolean(townId)}
                      error={Boolean(touched.town_id && errors.town_id)}
                      helperText={touched.town_id && errors.town_id}
                    >
                      {towns?.map((project) => (
                        <MenuItem key={project.id} value={project.id}>
                          {project.name}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="ward_id"
                      label="Ward"
                      value={values.ward_id}
                      name="ward_id"
                      onChange={(e) => {
                        const selectedWardId = e.target.value;
                        handleChange(e);
                        // Automatically set the corresponding zone name
                        const zoneName = wards.find((ward) => ward.id === selectedWardId)?.zone || '';
                        setFieldValue('zone', zoneName);
                      }}
                      select
                      required
                      error={Boolean(touched.ward_id && errors.ward_id)}
                      helperText={touched.ward_id && errors.ward_id}
                    >
                      {wards?.map((ward) => (
                        <MenuItem key={ward.id} value={ward.id}>
                          {ward.ward_no}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="zone"
                      label="Zone"
                      value={values.zone}
                      name="zone"
                      onChange={handleChange}
                      disabled
                      error={Boolean(touched.zone && errors.zone)}
                      helperText={touched.zone && errors.zone}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="old_consumer_no"
                      label="Old Consumer Number"
                      value={values.old_consumer_no}
                      name="old_consumer_no"
                      onChange={handleChange}
                      error={Boolean(touched.old_consumer_no && errors.old_consumer_no)}
                      helperText={touched.old_consumer_no && errors.old_consumer_no}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="consumer_no"
                      label="Consumer Number"
                      value={values.consumer_no}
                      name="consumer_no"
                      onChange={handleChange}
                      required
                      error={Boolean(touched.consumer_no && errors.consumer_no)}
                      helperText={touched.consumer_no && errors.consumer_no}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="meter_no"
                      label="Meter Number"
                      value={values.meter_no}
                      name="meter_no"
                      required
                      onChange={handleChange}
                      error={Boolean(touched.meter_no && errors.meter_no)}
                      helperText={touched.meter_no && errors.meter_no}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="refrence_no"
                      label="Reference Number"
                      value={values.refrence_no}
                      name="refrence_no"
                      onChange={handleChange}
                      error={Boolean(touched.refrence_no && errors.refrence_no)}
                      helperText={touched.refrence_no && errors.refrence_no}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="terrif_type"
                      label="Terrif Type"
                      value={values.terrif_type}
                      name="terrif_type"
                      onChange={handleChange}
                      select
                      required
                      error={Boolean(touched.terrif_type && errors.terrif_type)}
                      helperText={touched.terrif_type && errors.terrif_type}
                    >
                      <MenuItem value="residential">Residential</MenuItem>
                      <MenuItem value="commercial">Commercial</MenuItem>
                      <MenuItem value="institutional">Institutional</MenuItem>
                      <MenuItem value="govt_or_semi_govt">Govt or Semi Govt</MenuItem>
                    </TextField>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="consumer_name"
                      label="Consumer Name"
                      value={values.consumer_name}
                      name="consumer_name"
                      onChange={handleChange}
                      required
                      error={Boolean(touched.consumer_name && errors.consumer_name)}
                      helperText={touched.consumer_name && errors.consumer_name}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="node_start"
                      label="Node From"
                      value={values.node_start}
                      name="node_start"
                      onChange={handleChange}
                      InputProps={{
                        startAdornment: <InputAdornment position="start">J -</InputAdornment>
                      }}
                      error={Boolean(touched.node_start && errors.node_start)}
                      helperText={touched.node_start && errors.node_start}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="node_end"
                      label="Node To"
                      value={values.node_end}
                      name="node_end"
                      onChange={handleChange}
                      InputProps={{
                        startAdornment: <InputAdornment position="start">J -</InputAdornment>
                      }}
                      error={Boolean(touched.node_end && errors.node_end)}
                      helperText={touched.node_end && errors.node_end}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="phone_no"
                      label="Reg. Mobile No."
                      value={values.phone_no}
                      name="phone_no"
                      onChange={(e) => {
                        if (/^[0-9]*$/.test(e.target.value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.phone_no && errors.phone_no)}
                      helperText={touched.phone_no && errors.phone_no}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}></Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="secondary_phone_1"
                      label="Secondary Mobile 1"
                      value={values.secondary_phone_1}
                      name="secondary_phone_1"
                      onChange={(e) => {
                        if (/^[0-9]*$/.test(e.target.value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.secondary_phone_1 && errors.secondary_phone_1)}
                      helperText={touched.secondary_phone_1 && errors.secondary_phone_1}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="secondary_phone_2"
                      label="Secondary Mobile 2"
                      value={values.secondary_phone_2}
                      name="secondary_phone_2"
                      onChange={(e) => {
                        if (/^[0-9]*$/.test(e.target.value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.secondary_phone_2 && errors.secondary_phone_2)}
                      helperText={touched.secondary_phone_2 && errors.secondary_phone_2}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="aadhaar_no"
                      label="Aadhaar Number"
                      type="number"
                      value={values.aadhaar_no}
                      name="aadhaar_no"
                      onChange={(e) => {
                        let value = e.target.value;

                        // Allow only numeric values and limit to exactly 12 digits
                        if (/^\d{0,12}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.aadhaar_no && errors.aadhaar_no)}
                      helperText={touched.aadhaar_no && errors.aadhaar_no}
                    />
                  </Stack>
                </Grid>

                {/* <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="number_of_occupants"
                      label="No. of Occupants"
                      type="number"
                      value={values.number_of_occupants}
                      name="number_of_occupants"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.number_of_occupants && errors.number_of_occupants)}
                      helperText={touched.number_of_occupants && errors.number_of_occupants}
                    />
                  </Stack>
                </Grid> */}

                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <TextField
                      id="consumer_address"
                      label="Address"
                      value={values.consumer_address}
                      name="consumer_address"
                      onChange={handleChange}
                      error={Boolean(touched.consumer_address && errors.consumer_address)}
                      helperText={touched.consumer_address && errors.consumer_address}
                      multiline
                      rows={2}
                    />
                  </Stack>
                </Grid>
              </Grid>

              <Grid mt={4}>
                <DialogActions>
                  <Button onClick={onClose} color="primary">
                    CANCEL
                  </Button>
                  <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                    {consumer ? 'UPDATE CONSUMER' : 'ADD CONSUMER'}
                  </Button>
                </DialogActions>
              </Grid>
            </form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default ConsumerForm;
