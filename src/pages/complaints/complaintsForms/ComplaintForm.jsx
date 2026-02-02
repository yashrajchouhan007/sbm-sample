import React, { useCallback, useEffect, useRef, useState } from 'react';

// material-ui
import {
  Button,
  Grid,
  Stack,
  MenuItem,
  DialogActions,
  TextField,
  Autocomplete,
  CircularProgress,
  Typography,
  CardMedia,
  IconButton,
  Box
} from '@mui/material';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { clearSearchItems, fetchConsumers } from 'redux/consumerSlice';
import { getComplaintById, addComplaint, updateComplaint, getComplaints, deleteImage } from 'redux/complaintSlice';
import { useParams } from 'react-router';

// components
import MainCard from 'components/MainCard';
import { debounce } from 'lodash';
import ShowFullScreenBackdrop from 'components/ShowFullScreenBackdrop';
import { CloseCircleOutlined, CloudUploadOutlined } from '@ant-design/icons';
import { useSearchParams } from 'react-router-dom';
import VisuallyHiddenInput from 'components/VisuallyHiddenInput';

// Static complaint types
const complaintTypes = [
  { id: 1, name: 'Meter Damage/Not Working' },
  { id: 2, name: 'Pipeline Leakage' },
  { id: 3, name: 'HSC Damage' },
  { id: 4, name: 'Water Quality Issue' },
  { id: 5, name: 'Other' }
];

// Static statuses
const status = [
  { id: 1, name: 'Open' },
  { id: 2, name: 'In Progress' },
  { id: 3, name: 'Completed' }
];

const ComplaintForm = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { selectedTown } = useSelector((state) => state.town);
  const [inputValue, setInputValue] = useState('');
  const [complaintDetails, setComplaintDetails] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const { searchItem, isLoading: isSearchLoading } = useSelector((state) => state.consumer);
  const { complaint, isLoading: isComplaintLoading } = useSelector((state) => state.complaint);
  const isSelecting = useRef(false);

  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode');
  const isViewMode = mode === 'view';

  const handleFileChange = (event, setFieldValue) => {
    const files = event.currentTarget.files;

    // Check if the number of files exceeds 5
    if (files.length > 5) {
      toast.error('You can only upload a maximum of 5 images.');
      return;
    }

    const fileArray = Array.from(files);
    setFieldValue('files', fileArray);

    // Generate image previews
    const previews = fileArray.map((file) => {
      const reader = new FileReader();
      return new Promise((resolve) => {
        reader.onload = () => resolve({ file, src: reader.result });
        reader.readAsDataURL(file);
      });
    });

    // Wait for all previews to be generated
    Promise.all(previews).then((previewsArray) => {
      setImagePreviews(previewsArray);
      setFieldValue('files', fileArray);
    });
  };

  useEffect(() => {
    if (id) {
      dispatch(getComplaintById(id));
    }
  }, [dispatch, id]);

  // Debounced function to reduce API calls
  const debouncedFetchConsumers = useCallback(
    debounce((term, townId) => {
      if (term.trim()) {
        dispatch(fetchConsumers({ searchTerm: term, townId }));
      }
    }, 500),
    [dispatch]
  );

  // UseEffect for handling API call triggering and search item clearing
  useEffect(() => {
    if (inputValue.trim()) {
      if (!isSelecting.current) {
        debouncedFetchConsumers(inputValue, selectedTown || null);
      }
    } else {
      dispatch(clearSearchItems()); // Clear search items if input is empty
    }

    return () => {
      debouncedFetchConsumers.cancel(); // Cancel debounce on unmount to prevent memory leaks
    };
  }, [inputValue, selectedTown, debouncedFetchConsumers, dispatch]);

  const handleSubmitForm = async (values, { setSubmitting, resetForm, setFieldValue }) => {
    try {
      const formData = new FormData();
      formData.append('consumer_id', values.consumer_id);
      formData.append('complaint_type', values.complaint_type);
      formData.append('status', values.status);
      formData.append('title', values.title);
      formData.append('edr', values.edr);
      formData.append('description', values.description);
      if (values.files) {
        values.files.forEach((file) => {
          formData.append('files', file);
        });
      }

      if (id) {
        // Update complaint
        await dispatch(updateComplaint({ complaintId: id, formData })).unwrap();
        toast.success('Complaint updated successfully!');
        dispatch(getComplaintById(id));
        // Reset only on success
        resetForm();
        setImagePreviews([]);
        setComplaintDetails([]);
        dispatch(clearSearchItems());
        setFieldValue('files', null);
      } else {
        // Add complaint
        await dispatch(addComplaint(formData)).unwrap();
        toast.success('Complaint added successfully!');
        dispatch(getComplaints());
        // Reset only on success
        resetForm();
        setImagePreviews([]);
        setComplaintDetails([]);
        dispatch(clearSearchItems());
        setFieldValue('files', null);
      }
    } catch (error) {
      toast.error(error.message || 'Failed to process the complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleImageRemove = (index, setFieldValue, imagePreviews) => {
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(updatedPreviews);

    // Update the form state by removing the corresponding file
    const updatedFiles = updatedPreviews.map((preview) => preview.file);
    setFieldValue('files', updatedFiles);
  };

  const handleImageDelete = async (imageId, imageData) => {
    try {
      if (!window.confirm('Are you sure you want to delete this image?')) {
        return;
      }

      // Dispatch deleteImage thunk
      await dispatch(deleteImage({ imageId, imageData })).unwrap();
      dispatch(getComplaintById(id));

      toast.success('Image deleted successfully');
    } catch (error) {
      toast.error(error || 'Failed to delete the image');
    }
  };

  if (isComplaintLoading) return <ShowFullScreenBackdrop open={isComplaintLoading} />;

  return (
    <MainCard title={isViewMode ? 'View Complaint' : id ? 'Update Complaint' : 'Add Complaint'} backPath={'/complaints'}>
      <Formik
        initialValues={{
          consumer_id: complaint?.consumer_id || '',
          complaint_type: complaint?.complaint_type || '',
          status: complaint?.status || '',
          title: complaint?.title || '',
          edr: complaint?.edr || '',
          files: complaint?.files || null,
          description: complaint?.description || ''
        }}
        validationSchema={Yup.object().shape({
          consumer_id: Yup.string().required('Consumer is required'),
          complaint_type: Yup.string().required('Complaint type is required'),
          status: Yup.string().required('Status is required'),
          title: Yup.string().trim().max(255).required('Title is required'),
          edr: Yup.date().nullable(),
          files: Yup.array()
            .of(
              Yup.mixed().test('fileSize', 'File size is too large', (value) => {
                return !value || value.size <= 30 * 1024 * 1024; // 30MB size limit
              })
            )
            .nullable(),
          description: Yup.string().trim().max(1000).nullable()
        })}
        onSubmit={handleSubmitForm}
      >
        {({ errors, touched, handleChange, handleSubmit, setFieldValue, isSubmitting, values }) => (
          <form noValidate onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Consumer Dropdown */}
              <Grid item xs={12} sm={8}>
                <Stack spacing={1}>
                  <Autocomplete
                    id="consumer_id"
                    options={searchItem || []}
                    loading={isSearchLoading}
                    filterOptions={(x) => x}
                    value={searchItem.find((consumer) => consumer.id === values.consumer_id) || null}
                    noOptionsText="No consumers found"
                    onChange={(event, newValue) => {
                      isSelecting.current = true;
                      setFieldValue('consumer_id', newValue?.id || '');
                      setComplaintDetails(newValue || null);
                    }}
                    onInputChange={(event, newInputValue) => {
                      isSelecting.current = false;
                      setInputValue(newInputValue);
                      if (!newInputValue.trim()) {
                        dispatch(clearSearchItems());
                      }
                    }}
                    getOptionLabel={(consumer) => consumer?.name || ''}
                    getOptionKey={(consumer) => consumer?.id}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    disabled={isViewMode}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Consumer"
                        placeholder="Search by Consumer Name, Number, Meter No, or Mobile..."
                        required
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <>
                              {isSearchLoading ? <CircularProgress size={20} /> : null}
                              {params.InputProps.endAdornment}
                            </>
                          )
                        }}
                      />
                    )}
                    sx={{
                      '& .MuiAutocomplete-inputRoot': {
                        padding: '3px'
                      }
                    }}
                  />
                </Stack>
              </Grid>

              {/* Meter No / Consumer No and Name */}
              <Grid item xs={12} sm={6}>
                <Typography variant="body1">
                  <strong>Meter No / Consumer No: </strong>&nbsp;
                  {complaintDetails?.meter_no || complaint?.meter_no || 'N/A'} || {''}
                  {complaintDetails?.consumer_no || complaint?.consumer_no || 'N/A'}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="body1">
                  <strong>Name: </strong>&nbsp; {complaintDetails?.name || complaint?.consumer_name || 'N/A'}
                </Typography>
              </Grid>

              {/* Mobile No*/}
              <Grid item xs={12} sm={6}>
                <Typography variant="body1">
                  <strong>Mobile No: </strong>&nbsp; {complaintDetails?.phone || complaint?.phone || 'N/A'}
                </Typography>
              </Grid>

              {/* Terrif Type*/}
              <Grid item xs={12} sm={6}>
                <Typography variant="body1">
                  <strong>Terrif Type: </strong>&nbsp; {complaintDetails?.terrif_type || complaint?.terrif_type || 'N/A'}
                </Typography>
              </Grid>

              {/* Address Type*/}
              <Grid item xs={12} sm={12}>
                <Typography variant="body1">
                  <strong>Address: </strong>&nbsp; {complaintDetails?.address || complaint?.address || 'N/A'}
                </Typography>
              </Grid>

              {/* Complaint Type Dropdown */}
              <Grid item xs={12} sm={4}>
                <Stack spacing={1}>
                  <TextField
                    id="complaint_type"
                    value={values.complaint_type}
                    label="Complaint Type"
                    name="complaint_type"
                    onChange={handleChange}
                    select
                    required
                    disabled={isViewMode}
                    error={Boolean(touched.complaint_type && errors.complaint_type)}
                    helperText={touched.complaint_type && errors.complaint_type}
                  >
                    {complaintTypes.map((type) => (
                      <MenuItem key={type.id} value={type.name}>
                        {type.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Stack>
              </Grid>

              {/* Status Dropdown */}
              <Grid item xs={12} sm={4}>
                <Stack spacing={1}>
                  <TextField
                    id="status"
                    value={values.status}
                    label="Status"
                    name="status"
                    onChange={handleChange}
                    select
                    disabled={isViewMode}
                    required
                    error={Boolean(touched.status && errors.status)}
                    helperText={touched.status && errors.status}
                  >
                    {status.map((type) => (
                      <MenuItem key={type.id} value={type.name}>
                        {type.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Stack>
              </Grid>

              {/* Title */}
              <Grid item xs={12} sm={4}>
                <Stack spacing={1}>
                  <TextField
                    id="title"
                    label="Title"
                    variant="outlined"
                    value={values.title}
                    name="title"
                    required
                    disabled={isViewMode}
                    onChange={handleChange}
                    error={Boolean(touched.title && errors.title)}
                    helperText={touched.title && errors.title}
                  />
                </Stack>
              </Grid>

              <Grid item xs={12} sm={4}>
                <Stack spacing={1}>
                  <TextField
                    id="edr"
                    label="Est. Date of Resolution"
                    type="date"
                    value={values.edr}
                    name="edr"
                    onChange={handleChange}
                    disabled={isViewMode}
                    InputLabelProps={{ shrink: true }}
                    error={Boolean(touched.edr && errors.edr)}
                    helperText={touched.edr && errors.edr}
                  />
                </Stack>
              </Grid>

              {/* File Upload (Multiple Images) */}
              <Grid item xs={12} sm={4}>
                <Stack spacing={1}>
                  <Button component="label" variant="contained" startIcon={<CloudUploadOutlined />} tabIndex={-1} disabled={isViewMode}>
                    Upload files
                    <VisuallyHiddenInput
                      type="file"
                      onChange={(event) => handleFileChange(event, setFieldValue)}
                      multiple
                      accept=".jpeg, .jpg, .png, .gif"
                    />
                  </Button>
                  {touched.files && errors.files && <p style={{ color: 'red', marginTop: '0.5rem' }}>{errors.files}</p>}
                </Stack>
              </Grid>

              {/* Description */}
              <Grid item xs={12} sm={4}>
                <Stack spacing={1}>
                  <TextField
                    id="description"
                    label="Description"
                    variant="outlined"
                    value={values.description}
                    name="description"
                    onChange={handleChange}
                    multiline
                    rows={2}
                    disabled={isViewMode}
                    error={Boolean(touched.description && errors.description)}
                    helperText={touched.description && errors.description}
                  />
                </Stack>
              </Grid>

              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <Grid item xs={12} mt={2}>
                  <Stack direction="row" spacing={2} flexWrap="wrap">
                    {imagePreviews?.map(({ file, src }, index) => (
                      <Box key={index} style={{ position: 'relative', width: 170 }}>
                        <CardMedia
                          component="img"
                          height="100"
                          width="100"
                          image={src}
                          alt={file.name}
                          style={{
                            objectFit: 'cover',
                            borderRadius: 8
                          }}
                        />
                        <IconButton
                          style={{
                            position: 'absolute',
                            top: -24,
                            right: -24,
                            borderRadius: '50%'
                          }}
                          onClick={() => handleImageRemove(index, setFieldValue, imagePreviews)}
                        >
                          <CloseCircleOutlined />
                        </IconButton>
                      </Box>
                    ))}
                  </Stack>
                </Grid>
              )}

              {id && imagePreviews.length === 0 && (
                <Grid item xs={12} mt={2}>
                  <Stack direction="row" spacing={2} flexWrap="wrap">
                    {complaint?.images.map(({ image_url, image_id }, index) => (
                      <Box key={index} style={{ position: 'relative', width: 170 }}>
                        <CardMedia
                          component="img"
                          height="100"
                          width="100"
                          image={image_url}
                          alt={`Image ${index + 1}`}
                          style={{
                            objectFit: 'cover',
                            borderRadius: 8
                          }}
                        />
                        <IconButton
                          style={{
                            position: 'absolute',
                            top: -24,
                            right: -24,
                            borderRadius: '50%'
                          }}
                          onClick={() => handleImageDelete(image_id, image_url)}
                          disabled={isViewMode}
                        >
                          <CloseCircleOutlined />
                        </IconButton>
                      </Box>
                    ))}
                  </Stack>
                </Grid>
              )}
            </Grid>

            <Grid mt={4}>
              <DialogActions>
                <Button type="submit" variant="contained" color="primary" disabled={isSubmitting || isComplaintLoading || isViewMode}>
                  {id ? 'UPDATE COMPLAINT' : 'ADD COMPLAINT'}
                </Button>
              </DialogActions>
            </Grid>
          </form>
        )}
      </Formik>
    </MainCard>
  );
};

export default ComplaintForm;
