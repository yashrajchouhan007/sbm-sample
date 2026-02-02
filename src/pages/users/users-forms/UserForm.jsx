import React, { useEffect } from 'react';

// material-ui
import {
  Button,
  FormHelperText,
  Grid,
  MenuItem,
  Stack,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Select,
  InputLabel,
  FormControl,
  Checkbox,
  ListItemText,
  InputAdornment,
  IconButton
} from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from 'redux/projectSlice';
import { getWards } from 'redux/wardSlice';
import { getRoles } from 'redux/roleSlice';

import EyeOutlined from '@ant-design/icons/EyeOutlined';
import EyeInvisibleOutlined from '@ant-design/icons/EyeInvisibleOutlined';
import { CloseOutlined } from '@ant-design/icons';
import { getTowns } from 'redux/townSlice';

// ============================|| ADD USER FORM MODAL ||============================ //

const UserForm = ({ open, onClose, onSubmit, user }) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);
  const { roles } = useSelector((state) => state.role);
  const { towns, selectedTown } = useSelector((state) => state.town);
  const { wards } = useSelector((state) => state.ward);
  const townId = parseInt(localStorage.getItem('townId'), 10);

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    dispatch(getProjects());
    dispatch(getTowns());
    dispatch(getRoles());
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
      toast.error('Failed to add user.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{user ? 'Edit User' : 'Add New User'}</DialogTitle>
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
            project_id: user?.project_id || (projects?.length === 1 ? projects[0].id : ''),
            town_id: user?.town_id || townId || '',
            ward_id: user?.ward.map((wardItem) => wardItem.ward_id) || [],
            name: user?.name || '',
            email: user?.email || '',
            temp_password: '',
            role_id: user?.role_id || ''
          }}
          validationSchema={Yup.object().shape({
            project_id: Yup.string().trim().required('Project is required'),
            town_id: Yup.string().trim().required('Town is required'),
            ward_id: Yup.array().min(1, 'At least one ward must be selected').required('Ward is required'), // Validate multiple selections
            name: Yup.string().trim().max(255).required('Name is required'),
            email: Yup.string().trim().email('Must be a valid email').required('Email is required'),
            ...(user
              ? {}
              : {
                  temp_password: Yup.string().trim().min(6, 'Password must be at least 6 characters').required('Password is required')
                }),
            role_id: Yup.string().trim().required('Role is required')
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
                    <FormControl fullWidth error={Boolean(touched.ward_id && errors.ward_id)}>
                      <InputLabel>Ward</InputLabel>
                      <Select
                        id="ward_id"
                        value={values.ward_id}
                        onChange={handleChange}
                        name="ward_id"
                        multiple
                        required
                        renderValue={(selected) => {
                          return wards
                            .filter((ward) => selected.includes(ward.id))
                            .map((ward) => ward.ward_no)
                            .join(', ');
                        }}
                      >
                        {wards?.map((ward) => (
                          <MenuItem key={ward.id} value={ward.id}>
                            <Checkbox checked={values?.ward_id?.indexOf(ward.id) > -1} />
                            <ListItemText primary={ward.ward_no} />
                          </MenuItem>
                        ))}
                      </Select>
                      {touched.ward_id && errors.ward_id && <FormHelperText>{errors.ward_id}</FormHelperText>}
                    </FormControl>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="name"
                      label="Name"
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

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="email"
                      label="Email"
                      variant="outlined"
                      type="email"
                      value={values.email}
                      name="email"
                      required
                      onChange={handleChange}
                      error={Boolean(touched.email && errors.email)}
                      helperText={touched.email && errors.email}
                    />
                  </Stack>
                </Grid>

                {!user && (
                  <Grid item xs={12} sm={6}>
                    <Stack spacing={1}>
                      <TextField
                        id="temp_password"
                        label="Password"
                        variant="outlined"
                        type={showPassword ? 'text' : 'password'}
                        value={values.temp_password}
                        name="temp_password"
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(/\s+/g, '');
                          handleChange({
                            target: { name: 'temp_password', value: sanitizedValue }
                          });
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                                color="secondary"
                              >
                                {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                              </IconButton>
                            </InputAdornment>
                          )
                        }}
                        required
                        error={Boolean(touched.temp_password && errors.temp_password)}
                        helperText={touched.temp_password && errors.temp_password}
                      />
                    </Stack>
                  </Grid>
                )}

                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <TextField
                      id="role_id"
                      value={values?.role_id}
                      label="Role"
                      name="role_id"
                      onChange={handleChange}
                      select
                      required
                      error={Boolean(touched.role_id && errors.role_id)}
                      helperText={touched.role_id && errors.role_id}
                    >
                      {roles?.map((role) => (
                        <MenuItem key={role.id} value={role.id}>
                          {role.name}
                        </MenuItem>
                      ))}
                    </TextField>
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
                    {user ? 'UPDATE USER' : 'ADD USER'}{' '}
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

export default UserForm;
