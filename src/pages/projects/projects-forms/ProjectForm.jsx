import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Stack, TextField } from '@mui/material';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';

// ============================|| ADD/EDIT PROJECT FORM MODAL ||============================ //

const ProjectForm = ({ open, onClose, onSubmit, project }) => {
  const handleSubmitForm = async (values) => {
    try {
      await onSubmit(values);
      onClose();
    } catch (error) {
      toast.error('Failed to save project.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{project ? 'Edit Project' : 'Add New Project'}</DialogTitle>
      <DialogContent>
        <Formik
          initialValues={{
            name: project?.name || '',
            description: project?.description || ''
          }}
          validationSchema={Yup.object().shape({
            name: Yup.string().trim().max(255).required('Project name is required'),
            description: Yup.string().trim().max(500).required('Description is required')
          })}
          onSubmit={handleSubmitForm}
        >
          {({ errors, touched, handleChange, handleSubmit, isSubmitting, values }) => (
            <form noValidate onSubmit={handleSubmit}>
              <Grid container spacing={3} mt={0}>
                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <TextField
                      id="name"
                      label="Project Name"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      error={Boolean(touched.name && errors.name)}
                      helperText={touched.name && errors.name}
                      fullWidth
                    />
                  </Stack>
                </Grid>

                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <TextField
                      id="description"
                      label="Description"
                      name="description"
                      value={values.description}
                      onChange={handleChange}
                      error={Boolean(touched.description && errors.description)}
                      helperText={touched.description && errors.description}
                      fullWidth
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
                    {project ? 'UPDATE PROJECT' : 'ADD PROJECT'}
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

export default ProjectForm;
