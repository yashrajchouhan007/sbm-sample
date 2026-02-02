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
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  Checkbox,
  ListItemText,
  FormHelperText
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

const RateForm = ({ open, onClose, onSubmit, rate }) => {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);
  const { wards } = useSelector((state) => state.ward);
  const { towns, selectedTown } = useSelector((state) => state.town);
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
      toast.error('Failed to save rate details.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{rate ? 'Edit Rate' : 'Add New Rate'}</DialogTitle>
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
            project_id: rate?.project_id || (projects?.length === 1 ? projects[0].id : ''),
            town_id: rate?.town_id || townId || '',
            ward_id: rate?.ward_id || (Array.isArray(rate?.ward_id) ? rate.ward_id : []),
            zone: rate?.zone || '',
            terrif_type: rate?.terrif_type || '',
            per_capita: rate?.per_capita || '',
            fix_rate: rate?.fix_rate || '',
            unit_rate: rate?.unit_rate || '',
            late_fee: rate?.late_fee || '',
            late_fee_percent: rate?.late_fee_percent || '',
            effective_date: rate?.effective_date || '',
            due_date: rate?.due_date || '',
            start_range: rate?.start_range || '',
            end_range: rate?.end_range || ''
          }}
          validationSchema={Yup.object().shape({
            project_id: Yup.string().trim().required('Project is required'),
            town_id: Yup.string().trim().required('Town is required'),
            ward_id: rate
              ? Yup.string().trim().required('Ward is required')
              : Yup.array().min(1, 'At least one ward must be selected').required('Ward is required'),
            zone: Yup.string().trim().nullable(),
            terrif_type: Yup.string().trim().required('Terrif type is required'),
            per_capita: Yup.number().nullable(),
            fix_rate: Yup.number().required('Fixed rate is required').min(0, 'Fixed rate must be greater than or equal to 0'),
            unit_rate: Yup.number().required('Unit rate is required').min(0, 'Unit rate must be greater than or equal to 0'),
            late_fee: Yup.number()
              .min(0, 'Late fee must be greater than or equal to 0')
              .test('one-of-late-fee', 'Either Late fee or Late fee percent is required', (value, context) => {
                const { late_fee_percent } = context.parent;
                if ((value === null || value === undefined) && (late_fee_percent === null || late_fee_percent === undefined)) {
                  return context.createError({ message: 'Either Late fee or Late fee percent is required' });
                }
                return true;
              }),
            late_fee_percent: Yup.number()
              .min(0, 'Late fee percent must be greater than or equal to 0')
              .test('one-of-late-fee-percent', 'Either Late fee or Late fee percent is required', (value, context) => {
                const { late_fee } = context.parent;
                if ((value === null || value === undefined) && (late_fee === null || late_fee === undefined)) {
                  return context.createError({ message: 'Either Late fee or Late fee percent is required' });
                }
                return true;
              }),

            effective_date: Yup.date().required('Effective date is required'),
            due_date: Yup.string().required('Due date is required'),
            start_range: Yup.number()
              .required('Start range is required')
              .min(0, 'Start range must be greater than or equal to 0')
              .max(Yup.ref('end_range'), 'Start range must be less than End range')
              .notOneOf([Yup.ref('end_range')], 'Start range cannot be equal to End range'),
            end_range: Yup.number().required('End range is required').min(0, 'End range must be greater than or equal to 0')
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
                    <FormControl fullWidth error={Boolean(touched.ward_id && errors.ward_id)}>
                      <InputLabel>Ward</InputLabel>
                      <Select
                        id="ward_id"
                        value={Array.isArray(values.ward_id) ? values.ward_id : values.ward_id ? [values.ward_id] : []}
                        onChange={(e) => {
                          const selectedWardIds = e.target.value;

                          if (!rate) {
                            // For adding rates (multiple selection)
                            setFieldValue('ward_id', selectedWardIds);
                            if (selectedWardIds.length === 1) {
                              const zoneName = wards.find((ward) => ward.id === selectedWardIds[0])?.zone || '';
                              setFieldValue('zone', zoneName);
                            } else {
                              setFieldValue('zone', '');
                            }
                          } else {
                            // For editing rates (single selection)
                            if (selectedWardIds) {
                              setFieldValue('ward_id', selectedWardIds);
                              const zoneName = wards.find((ward) => ward.id === selectedWardIds)?.zone || '';
                              setFieldValue('zone', zoneName);
                            } else {
                              setFieldValue('ward_id', selectedWardIds);
                              setFieldValue('zone', '');
                            }
                          }
                        }}
                        name="ward_id"
                        multiple={!rate} // Enable multiple selection only for adding rates
                        required
                        renderValue={(selected) =>
                          wards
                            .filter((ward) => selected.includes(ward.id))
                            .map((ward) => ward.ward_no)
                            .join(', ')
                        }
                      >
                        {wards?.map((ward) => (
                          <MenuItem key={ward.id} value={ward.id}>
                            {!rate && (
                              <Checkbox
                                checked={Array.isArray(values.ward_id) ? values.ward_id.includes(ward.id) : values.ward_id === ward.id}
                              />
                            )}
                            <ListItemText primary={ward.ward_no} />
                          </MenuItem>
                        ))}
                      </Select>
                      {touched.ward_id && errors.ward_id && <FormHelperText>{errors.ward_id}</FormHelperText>}
                    </FormControl>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  {(values.ward_id.length <= 1 || rate) && (
                    <Stack spacing={1}>
                      <TextField
                        id="zone"
                        label="Zone"
                        value={values.zone}
                        name="zone"
                        onChange={handleChange}
                        disabled // Read-only
                        error={Boolean(touched.zone && errors.zone)}
                        helperText={touched.zone && errors.zone}
                      />
                    </Stack>
                  )}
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
                      id="per_capita"
                      label="Per Capita"
                      value={values.per_capita}
                      name="per_capita"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (value === '' || /^(10(\.0{0,3})?|[0-9](\.\d{0,3})?)$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.per_capita && errors.per_capita)}
                      type="number"
                      InputProps={{
                        endAdornment: <InputAdornment position="end">M³</InputAdornment>
                      }}
                      helperText={values?.per_capita ? `${(values?.per_capita * 1000).toLocaleString('en-IN')} Liters per capita` : ''}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="fix_rate"
                      label="Fixed Rate"
                      value={values.fix_rate}
                      name="fix_rate"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      required
                      error={Boolean(touched.fix_rate && errors.fix_rate)}
                      helperText={touched.fix_rate && errors.fix_rate}
                      type="number"
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="unit_rate"
                      label="Unit Rate"
                      value={values.unit_rate}
                      name="unit_rate"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.unit_rate && errors.unit_rate)}
                      helperText={touched.unit_rate && errors.unit_rate}
                      type="number"
                      required
                      InputProps={{
                        endAdornment: <InputAdornment position="end">M³</InputAdornment>
                      }}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="late_fee"
                      label="Late Fee"
                      value={values.late_fee}
                      name="late_fee"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.late_fee && errors.late_fee)}
                      helperText={touched.late_fee && errors.late_fee}
                      type="number"
                      required={values.late_fee != null && values.late_fee !== ''}
                      disabled={values.late_fee_percent != null && values.late_fee_percent !== ''}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="late_fee_percent"
                      label="Late Fee Percent"
                      value={values.late_fee_percent}
                      name="late_fee_percent"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      error={Boolean(touched.late_fee_percent && errors.late_fee_percent)}
                      helperText={touched.late_fee_percent && errors.late_fee_percent}
                      type="number"
                      required={values.late_fee_percent != null && values.late_fee_percent !== ''}
                      disabled={values.late_fee != null && values.late_fee !== ''}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="effective_date"
                      label="Effective Date"
                      type="date"
                      value={values.effective_date}
                      name="effective_date"
                      onChange={handleChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      error={Boolean(touched.effective_date && errors.effective_date)}
                      helperText={touched.effective_date && errors.effective_date}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="due_date"
                      label="Due Date"
                      select
                      value={values.due_date}
                      name="due_date"
                      onChange={handleChange}
                      required
                      error={Boolean(touched.due_date && errors.due_date)}
                      helperText={touched.due_date && errors.due_date}
                      sx={{
                        '& .MuiSelect-icon': {
                          marginRight: '120px'
                        }
                      }}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end" sx={{ marginRight: 2 }}>
                            of every Month
                          </InputAdornment>
                        )
                      }}
                    >
                      {Array.from({ length: 31 }, (_, index) => (
                        <MenuItem key={index + 1} value={index + 1}>
                          {index + 1}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="start_range"
                      label="Start Range"
                      value={values.start_range}
                      name="start_range"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      required
                      error={Boolean(touched.start_range && errors.start_range)}
                      helperText={touched.start_range && errors.start_range}
                      type="number"
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="end_range"
                      label="End Range"
                      value={values.end_range}
                      name="end_range"
                      onChange={(e) => {
                        let value = e.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                          handleChange(e);
                        }
                      }}
                      required
                      error={Boolean(touched.end_range && errors.end_range)}
                      helperText={touched.end_range && errors.end_range}
                      type="number"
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
                    {rate ? 'UPDATE RATE' : 'ADD RATE'}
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

export default RateForm;
