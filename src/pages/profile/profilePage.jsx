import { Grid, Stack, Typography, InputLabel, OutlinedInput, FormHelperText, Button } from '@mui/material';
import MainCard from 'components/MainCard';
import React, { useEffect } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { getUserById, profileUpdateUser } from 'redux/userSlice';
import { useTokenInfo } from 'routes/ProtectedRoute';
import ShowFullScreenBackdrop from 'components/ShowFullScreenBackdrop';
import { updateProfile } from 'redux/authSlice';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user, isLoading } = useSelector((state) => state.user);
  const { userId } = useTokenInfo();

  // Fetch user data when the component mounts
  useEffect(() => {
    dispatch(getUserById(userId));
  }, [dispatch, userId]);

  // Handle form submission
  const handleSubmitForm = async (values, { resetForm }) => {
    try {
      const updateResult = await dispatch(profileUpdateUser({ userId, ...values })).unwrap();
      if (updateResult) {
        const { name, role } = updateResult.data;

        // Update both Redux state and localStorage
        dispatch(updateProfile({ name, role }));

        await dispatch(getUserById(userId)).unwrap();
        toast.success('Profile updated successfully.');
        resetForm();
      }
    } catch (error) {
      toast.error(error || 'Failed to update profile.');
    }
  };

  if (isLoading) return <ShowFullScreenBackdrop open={isLoading} />;

  return (
    <MainCard title="Profile Card">
      <Grid container spacing={3} justifyContent="center">
        <Grid item xs={12}>
          <Stack direction="row" justifyContent="center" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
            <Typography variant="h3">Personal Information</Typography>
          </Stack>
        </Grid>
        <Grid item xs={8}>
          <Formik
            initialValues={{
              name: user?.name || '',
              email: user?.email || ''
            }}
            validationSchema={Yup.object().shape({
              name: Yup.string()
                .trim()
                .max(255)
                .matches(/^[A-Za-z\s.]*$/, 'Name can only contain letters.')
                .required('Name is required'),
              email: Yup.string().trim().email('Invalid email format').required('Email is required')
            })}
            onSubmit={handleSubmitForm}
          >
            {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
              <form noValidate onSubmit={handleSubmit}>
                <Grid container spacing={3} justifyContent="center" mb={10}>
                  <Grid item xs={8}>
                    <Stack spacing={1}>
                      <InputLabel htmlFor="name">Name</InputLabel>
                      <OutlinedInput
                        fullWidth
                        error={Boolean(touched.name && errors.name)}
                        id="name"
                        value={values.name}
                        name="name"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        placeholder="Enter your name"
                      />
                    </Stack>
                    {touched.name && errors.name && (
                      <FormHelperText error id="helper-text-name">
                        {errors.name}
                      </FormHelperText>
                    )}
                  </Grid>

                  <Grid item xs={8}>
                    <Stack spacing={1}>
                      <InputLabel htmlFor="email">Email</InputLabel>
                      <OutlinedInput
                        fullWidth
                        error={Boolean(touched.email && errors.email)}
                        id="email"
                        value={values.email}
                        name="email"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        placeholder="Enter your email"
                      />
                    </Stack>
                    {touched.email && errors.email && (
                      <FormHelperText error id="helper-text-email">
                        {errors.email}
                      </FormHelperText>
                    )}
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={8}>
                    <Button
                      disableElevation
                      disabled={isSubmitting}
                      fullWidth
                      size="large"
                      type="submit"
                      variant="contained"
                      color="primary"
                    >
                      Save Changes
                    </Button>
                  </Grid>
                </Grid>
              </form>
            )}
          </Formik>
        </Grid>
      </Grid>
    </MainCard>
  );
}
