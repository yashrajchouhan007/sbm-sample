import React, { useEffect, useState } from 'react';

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
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer
} from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from 'redux/projectSlice';

// ============================|| ADD/EDIT ROLE FORM MODAL ||============================ //

const permissionData = [
  { module: 'Towns', access: 'hide' },
  { module: 'Wards', access: 'hide' },
  { module: 'Rates', access: 'hide' },
  { module: 'Users', access: 'hide' },
  { module: 'Consumers', access: 'hide' },
  { module: 'Devices', access: 'hide' },
  { module: 'Complaints', access: 'hide' },
  { module: 'Reports', access: 'hide' }
];

const RoleForm = ({ open, onClose, onSubmit, role }) => {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);
  const [permissions, setPermissions] = useState(role?.permissions || permissionData);

  useEffect(() => {
    dispatch(getProjects());
  }, [dispatch]);

  useEffect(() => {
    // Update permissions if role changes
    if (role?.permissions) {
      setPermissions(role.permissions);
    } else {
      setPermissions(permissionData);
    }
  }, [role]);

  const handlePermissionChange = (index, value) => {
    setPermissions((prevPermissions) =>
      prevPermissions.map((permission, i) => (i === index ? { ...permission, access: value } : permission))
    );
  };

  const handleSubmitForm = async (values) => {
    try {
      await onSubmit({ ...values, permissions });
      onClose();
    } catch (error) {
      toast.error('Failed to save role.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{role ? 'Edit Role' : 'Add New Role'}</DialogTitle>
      <DialogContent>
        <Formik
          initialValues={{
            project_id: role?.project_id || (projects?.length === 1 ? projects[0].id : ''),
            name: role?.name || ''
          }}
          validationSchema={Yup.object().shape({
            project_id: Yup.string().trim().required('Project is required'),
            name: Yup.string().trim().max(255).required('Role name is required')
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
                      label="Role Name"
                      variant="outlined"
                      value={values.name}
                      name="name"
                      onChange={handleChange}
                      error={Boolean(touched.name && errors.name)}
                      helperText={touched.name && errors.name}
                    />
                  </Stack>
                </Grid>
              </Grid>

              <Grid container spacing={3} mt={1}>
                <Grid item xs={12}>
                  <TableContainer
                    sx={{
                      maxHeight: '230px',
                      overflowY: 'auto'
                    }}
                  >
                    <Table aria-label="permissions-table" size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>S.NO</TableCell>
                          <TableCell>LIST OF MODULES</TableCell>
                          <TableCell>PERMISSION</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {permissions.map((permission, index) => (
                          <TableRow key={permission.module}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{permission.module}</TableCell>
                            <TableCell align="center">
                              <TextField
                                select
                                size="small"
                                value={permission.access}
                                color="secondary"
                                onChange={(e) => handlePermissionChange(index, e.target.value)}
                                sx={{
                                  width: '10rem'
                                }}
                              >
                                <MenuItem value="viewOnly">View Only</MenuItem>
                                <MenuItem value="hide">Hide</MenuItem>
                                <MenuItem value="write">Write</MenuItem>
                              </TextField>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>

              <Grid mt={4}>
                <DialogActions>
                  <Button onClick={onClose} color="primary">
                    CANCEL
                  </Button>
                  <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                    {role ? 'UPDATE ROLE' : 'ADD ROLE'}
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

export default RoleForm;
