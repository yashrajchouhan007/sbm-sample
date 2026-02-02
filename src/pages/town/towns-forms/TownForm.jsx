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

// ============================|| ADD/EDIT TOWN FORM MODAL ||============================ //

const TownForm = ({ open, onClose, onSubmit, town }) => {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);

  useEffect(() => {
    dispatch(getProjects());
  }, [dispatch]);

  const handleSubmitForm = async (values) => {
    try {
      await onSubmit(values);
      onClose();
    } catch (error) {
      toast.error('Failed to add town.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{town ? 'Edit Town' : 'Add New Town'}</DialogTitle>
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
            project_id: town?.project_id || (projects?.length === 1 ? projects[0].id : ''),
            name: town?.name || '',
            header_link: town?.header_link || '',
            footer_link: town?.footer_link || '',
            payment_link: town?.payment_link || ''
          }}
          validationSchema={Yup.object().shape({
            project_id: Yup.string().trim().required('Project is required'),
            name: Yup.string().trim().max(255).required('Town name is required'),
            header_link: Yup.string().trim().nullable(),
            footer_link: Yup.string().trim().nullable(),
            payment_link: Yup.string().trim().nullable()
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
                      id="name"
                      label="Town Name"
                      variant="outlined"
                      value={values.name}
                      name="name"
                      onChange={handleChange}
                      required
                      error={Boolean(touched.name && errors.name)}
                      helperText={touched.name && errors.name}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <TextField
                      id="header_link"
                      label="Header Link"
                      variant="outlined"
                      value={values.header_link}
                      name="header_link"
                      onChange={handleChange}
                      error={Boolean(touched.header_link && errors.header_link)}
                      helperText={touched.header_link && errors.header_link}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <TextField
                      id="footer_link"
                      label="Footer Link"
                      variant="outlined"
                      value={values.footer_link}
                      name="footer_link"
                      onChange={handleChange}
                      error={Boolean(touched.footer_link && errors.footer_link)}
                      helperText={touched.footer_link && errors.footer_link}
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <TextField
                      id="payment_link"
                      label="Payment Link"
                      variant="outlined"
                      value={values.payment_link}
                      name="payment_link"
                      onChange={handleChange}
                      error={Boolean(touched.payment_link && errors.payment_link)}
                      helperText={touched.payment_link && errors.payment_link}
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
                    {town ? 'UPDATE TOWN' : 'ADD TOWN'}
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

export default TownForm;
