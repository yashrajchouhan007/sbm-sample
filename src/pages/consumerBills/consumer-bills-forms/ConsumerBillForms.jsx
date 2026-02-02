import React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, IconButton, Stack, Grid } from '@mui/material';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { CloseOutlined } from '@ant-design/icons';

const CosumerBillForms = ({ open, onClose, onSubmit, bill }) => {
  const handleSubmitForm = async (values) => {
    await onSubmit(values);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Edit Amount Cr (₹)</DialogTitle>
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
            credit: parseFloat(bill?.credit) || 0
          }}
          validationSchema={Yup.object().shape({
            credit: Yup.number().nullable()
          })}
          onSubmit={handleSubmitForm}
        >
          {({ errors, touched, handleChange, handleSubmit, values, isSubmitting }) => (
            <form noValidate onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <TextField
                      id="credit"
                      label="Amount Cr (₹)"
                      variant="outlined"
                      value={values.credit}
                      name="credit"
                      onChange={(e) => {
                        const value = e.target.value;

                        // Ensure numeric input with optional dots
                        if (/^\d{0,8}(\.\d{0,2})?$/.test(value)) {
                          // Parse the value as a float for comparison
                          const parsedValue = value === '' ? '' : parseFloat(value);

                          // Check if parsed value is within the limit
                          if (parsedValue <= 99999999) {
                            handleChange({
                              target: { name: e.target.name, value: value }
                            });
                          }
                        }
                      }}
                      error={Boolean(touched.credit && errors.credit)}
                      helperText={touched.credit && errors.credit}
                      fullWidth
                    />
                  </Stack>
                </Grid>
              </Grid>

              <DialogActions sx={{ mt: 2 }}>
                <Button onClick={onClose} color="primary">
                  CANCEL
                </Button>
                <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                  UPDATE
                </Button>
              </DialogActions>
            </form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default CosumerBillForms;
