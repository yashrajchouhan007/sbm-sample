import { useEffect, useState } from 'react';

// material-ui
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import MainCard from 'components/MainCard';

// project import
import AnimateButton from 'components/@extended/AnimateButton';
import { strengthColor, strengthIndicator } from 'utils/password-strength';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { toast } from 'react-toastify';

import EyeOutlined from '@ant-design/icons/EyeOutlined';
import EyeInvisibleOutlined from '@ant-design/icons/EyeInvisibleOutlined';
import { useTokenInfo } from 'routes/ProtectedRoute';
import { useDispatch } from 'react-redux';
import { generatePassword } from 'redux/authSlice';

export default function ChangePassword() {
  const [level, setLevel] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();
  const { email } = useTokenInfo();

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleClickShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const changePassword = (value) => {
    const temp = strengthIndicator(value);
    setLevel(strengthColor(temp));
  };

  useEffect(() => {
    changePassword('');
  }, []);

  const handleSubmitForm = async (values, { resetForm }) => {
    try {
      // Assuming you have a generatePassword thunk with the token passed in the URL
      await dispatch(generatePassword({ email, password: values.password })).unwrap();
      toast.success('Password changed successful.');
      resetForm();
    } catch (error) {
      toast.error(error || 'Failed to change password.');
    }
  };

  return (
    <MainCard title="Change Password Card">
      <Grid container spacing={3} justifyContent="center">
        <Grid item xs={12}>
          <Stack direction="row" justifyContent="center" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
            <Typography variant="h3">Change Password</Typography>
          </Stack>
        </Grid>
        <Grid item xs={8}>
          <Formik
            initialValues={{
              password: '',
              confirmPassword: ''
            }}
            validationSchema={Yup.object().shape({
              password: Yup.string().trim().max(255).required('Password is required'),
              confirmPassword: Yup.string()
                .trim()
                .oneOf([Yup.ref('password'), null], 'Passwords must match')
                .required('Confirm Password is required')
            })}
            onSubmit={handleSubmitForm}
          >
            {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
              <form noValidate onSubmit={handleSubmit}>
                <Grid container spacing={3} justifyContent="center" mb={6}>
                  {/* Password Field */}
                  <Grid item xs={8}>
                    <Stack spacing={1}>
                      <InputLabel htmlFor="password-reset">Password</InputLabel>
                      <OutlinedInput
                        fullWidth
                        error={Boolean(touched.password && errors.password)}
                        id="password-reset"
                        type={showPassword ? 'text' : 'password'}
                        value={values.password}
                        name="password"
                        onBlur={handleBlur}
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(/\s+/g, '');
                          handleChange({
                            target: { name: 'password', value: sanitizedValue }
                          });
                          changePassword(sanitizedValue);
                        }}
                        endAdornment={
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
                        }
                        placeholder="******"
                        inputProps={{
                          onCopy: (e) => e.preventDefault(),
                          onPaste: (e) => e.preventDefault(),
                          onCut: (e) => e.preventDefault()
                        }}
                      />
                    </Stack>
                    {touched.password && errors.password && (
                      <FormHelperText error id="helper-text-password-reset">
                        {errors.password}
                      </FormHelperText>
                    )}
                    <FormControl fullWidth sx={{ mt: 2 }}>
                      <Grid container spacing={2} alignItems="center">
                        <Grid item>
                          <Box
                            sx={{
                              bgcolor: level?.color,
                              width: 85,
                              height: 8,
                              borderRadius: '7px'
                            }}
                          />
                        </Grid>
                        <Grid item>
                          <Typography variant="subtitle1" fontSize="0.75rem">
                            {level?.label}
                          </Typography>
                        </Grid>
                      </Grid>
                    </FormControl>
                  </Grid>

                  {/* Confirm Password Field */}
                  <Grid item xs={8}>
                    <Stack spacing={1}>
                      <InputLabel htmlFor="confirm-password-reset">Confirm Password</InputLabel>
                      <OutlinedInput
                        fullWidth
                        error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                        id="confirm-password-reset"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={values.confirmPassword}
                        name="confirmPassword"
                        onBlur={handleBlur}
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(/\s+/g, '');
                          handleChange({
                            target: { name: 'confirmPassword', value: sanitizedValue }
                          });
                        }}
                        placeholder="******"
                        inputProps={{
                          onCopy: (e) => e.preventDefault(),
                          onPaste: (e) => e.preventDefault(),
                          onCut: (e) => e.preventDefault()
                        }}
                        endAdornment={
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="toggle confirm password visibility"
                              onClick={handleClickShowConfirmPassword}
                              onMouseDown={handleMouseDownPassword}
                              edge="end"
                              color="secondary"
                            >
                              {showConfirmPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                            </IconButton>
                          </InputAdornment>
                        }
                      />
                    </Stack>
                    {touched.confirmPassword && errors.confirmPassword && (
                      <FormHelperText error id="helper-text-confirm-password-reset">
                        {errors.confirmPassword}
                      </FormHelperText>
                    )}
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={8}>
                    <AnimateButton>
                      <Button
                        disableElevation
                        disabled={isSubmitting}
                        fullWidth
                        size="large"
                        type="submit"
                        variant="contained"
                        color="primary"
                      >
                        Change Password
                      </Button>
                    </AnimateButton>
                  </Grid>
                  {errors.submit && (
                    <Grid item xs={12}>
                      <FormHelperText error>{errors.submit}</FormHelperText>
                    </Grid>
                  )}
                </Grid>
              </form>
            )}
          </Formik>
        </Grid>
      </Grid>
    </MainCard>
  );
}
