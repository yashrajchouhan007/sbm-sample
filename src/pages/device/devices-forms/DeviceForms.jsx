import React, { useEffect } from 'react';

// material-ui
import { Button, Grid, Stack, Dialog, MenuItem, DialogActions, DialogContent, DialogTitle, TextField, IconButton } from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from 'redux/projectSlice';
import { CloseOutlined } from '@ant-design/icons';

const DeviceForm = ({ open, onClose, onSubmit, device }) => {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);
  const { users } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getProjects());
  }, [dispatch]);

  const handleSubmitForm = async (values) => {
    try {
      await onSubmit(values);
      onClose();
    } catch (error) {
      toast.error('Failed to save device details.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{device ? 'Edit Device' : 'Add New Device'}</DialogTitle>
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
            project_id: device?.project_id || (projects?.length === 1 ? projects[0].id : ''),
            device_name: device?.device_name || '',
            device_type: device?.device_type || '',
            serial_number: device?.serial_number || '',
            purchase_date: device?.purchase_date || '',
            maintenance_date: device?.maintenance_date || '',
            status: device?.status || '',
            user_id: device?.project_user_id || ''
          }}
          validationSchema={Yup.object().shape({
            project_id: Yup.string().trim().required('Project is required'),
            device_name: Yup.string().trim().max(255).required('Device name is required'),
            device_type: Yup.string().trim().max(255).nullable(),
            serial_number: Yup.string().trim().required('Serial number is required'),
            purchase_date: Yup.date().nullable(),
            maintenance_date: Yup.date()
              .nullable()
              .min(Yup.ref('purchase_date'), 'Maintenance date cannot be earlier than the purchase date'),
            status: Yup.string().trim().required('Status is required'),
            user_id: Yup.string().trim().required('Operator is required')
          })}
          onSubmit={handleSubmitForm}
        >
          {({ errors, touched, handleChange, handleSubmit, isSubmitting, values }) => (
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
                      required
                      disabled={projects?.length === 1}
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
                      id="device_name"
                      label="Device Name"
                      value={values.device_name}
                      name="device_name"
                      onChange={handleChange}
                      required
                      error={Boolean(touched.device_name && errors.device_name)}
                      helperText={touched.device_name && errors.device_name}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="device_type"
                      label="Device Type"
                      value={values.device_type}
                      name="device_type"
                      onChange={handleChange}
                      error={Boolean(touched.device_type && errors.device_type)}
                      helperText={touched.device_type && errors.device_type}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="serial_number"
                      label="Serial Number"
                      value={values.serial_number}
                      name="serial_number"
                      required
                      onChange={handleChange}
                      error={Boolean(touched.serial_number && errors.serial_number)}
                      helperText={touched.serial_number && errors.serial_number}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="purchase_date"
                      label="Purchase Date"
                      type="date"
                      value={values.purchase_date}
                      name="purchase_date"
                      onChange={handleChange}
                      InputLabelProps={{ shrink: true }}
                      error={Boolean(touched.purchase_date && errors.purchase_date)}
                      helperText={touched.purchase_date && errors.purchase_date}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="maintenance_date"
                      label="Maintenance Date"
                      type="date"
                      value={values.maintenance_date}
                      name="maintenance_date"
                      onChange={handleChange}
                      InputLabelProps={{ shrink: true }}
                      error={Boolean(touched.maintenance_date && errors.maintenance_date)}
                      helperText={touched.maintenance_date && errors.maintenance_date}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="status"
                      label="Status"
                      value={values.status}
                      name="status"
                      onChange={handleChange}
                      select
                      required
                      error={Boolean(touched.status && errors.status)}
                      helperText={touched.status && errors.status}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                      <MenuItem value="Under Maintenance">Under Maintenance</MenuItem>
                    </TextField>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="user_id"
                      value={values?.user_id}
                      label="Operator"
                      name="user_id"
                      onChange={handleChange}
                      select
                      required
                      error={Boolean(touched.user_id && errors.user_id)}
                      helperText={touched.user_id && errors.user_id}
                    >
                      {users
                        ?.filter((operator) => operator?.role_name?.toLowerCase() === 'operator')
                        .map((operator) => (
                          <MenuItem key={operator.id} value={operator.id}>
                            {operator.name}
                          </MenuItem>
                        ))}
                    </TextField>
                  </Stack>
                </Grid>
              </Grid>

              <Grid mt={4}>
                <DialogActions>
                  <Button onClick={onClose} color="primary">
                    CANCEL
                  </Button>
                  <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                    {device ? 'UPDATE DEVICE' : 'ADD DEVICE'}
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

export default DeviceForm;
