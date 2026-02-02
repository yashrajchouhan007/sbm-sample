import React, { useEffect } from 'react';

// material-ui
import {
  Button,
  FormHelperText,
  Grid,
  Stack,
  Dialog,
  MenuItem,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  IconButton
} from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from 'redux/projectSlice';
import { CloseOutlined } from '@ant-design/icons';
import { getTowns } from 'redux/townSlice';

// ============================|| ADD/EDIT WARD FORM MODAL ||============================ //

const WardForm = ({ open, onClose, onSubmit, ward }) => {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);
  const { towns } = useSelector((state) => state.town);
  const townId = parseInt(localStorage.getItem('townId'), 10);

  useEffect(() => {
    dispatch(getProjects());
    dispatch(getTowns());
  }, [dispatch]);

  const handleSubmitForm = async (values) => {
    try {
      await onSubmit(values);
      onClose();
    } catch (error) {
      toast.error('Failed to add ward.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{ward ? 'Edit Ward' : 'Add New Ward'}</DialogTitle>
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
            project_id: ward?.project_id || (projects?.length === 1 ? projects[0].id : ''),
            town_id: ward?.town_id || townId || '',
            zone: ward?.zone || '',
            ward_no: ward?.ward_no || '',
            name: ward?.name || '',
            sub_division: ward?.sub_division || '',
            division: ward?.division || ''
          }}
          validationSchema={Yup.object().shape({
            project_id: Yup.string().trim().required('Project is required'),
            town_id: Yup.string().trim().required('Town is required'),
            zone: Yup.string().trim().max(255).required('Zone is required'),
            ward_no: Yup.string().trim().required('Ward Number is required'),
            name: Yup.string().trim().max(255).required('Ward name is required'),
            sub_division: Yup.string().trim().nullable(),
            division: Yup.string().trim().nullable()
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
                      value={values?.project_id || (projects?.length === 1 ? projects[0].id : '')}
                      label="Project"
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
                    <TextField
                      id="zone"
                      label="Zone/DMA"
                      variant="outlined"
                      value={values.zone}
                      name="zone"
                      required
                      onChange={handleChange}
                      error={Boolean(touched.zone && errors.zone)}
                      helperText={touched.zone && errors.zone}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="ward_no"
                      label="Ward Number"
                      variant="outlined"
                      value={values.ward_no}
                      name="ward_no"
                      required
                      onChange={handleChange}
                      error={Boolean(touched.ward_no && errors.ward_no)}
                      helperText={touched.ward_no && errors.ward_no}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="name"
                      label="Ward Name"
                      variant="outlined"
                      value={values.name}
                      name="name"
                      required
                      onChange={handleChange}
                      error={Boolean(touched.name && errors.name)}
                      helperText={touched.name && errors.name}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}></Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="sub_division"
                      label="Sub Division"
                      variant="outlined"
                      value={values.sub_division}
                      name="sub_division"
                      onChange={handleChange}
                      error={Boolean(touched.sub_division && errors.sub_division)}
                      helperText={touched.sub_division && errors.sub_division}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="division"
                      label="Division"
                      variant="outlined"
                      value={values.division}
                      name="division"
                      onChange={handleChange}
                      error={Boolean(touched.division && errors.division)}
                      helperText={touched.division && errors.division}
                    />
                  </Stack>
                </Grid>

                {errors.submit && (
                  <Grid item xs={12}>
                    <FormHelperText error>{errors.submit}</FormHelperText>
                  </Grid>
                )}
              </Grid>

              <Grid mt={4}>
                <DialogActions>
                  <Button onClick={onClose} color="primary">
                    CANCEL
                  </Button>
                  <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                    {ward ? 'UPDATE WARD' : 'ADD WARD'}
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

export default WardForm;
