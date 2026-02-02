import React from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  InputAdornment
} from '@mui/material';
import { DownOutlined } from '@ant-design/icons';

const CommonAccordion = ({ filters, onChange, onClear }) => {
  const handleButtonClick = (callback) => {
    callback();
  };
  return (
    <Accordion>
      <AccordionSummary expandIcon={<DownOutlined />}>
        <Typography variant="subtitle1">Filters</Typography>
      </AccordionSummary>

      <AccordionDetails>
        <Grid container spacing={2} alignItems="center">
          {/* Render filter fields */}
          {filters.map(({ label, name, value, type = 'text', options = [], disabled = false, loading = false }) => (
            <Grid item xs={12} sm={6} md={4} key={name}>
              <TextField
                fullWidth
                label={label}
                name={name}
                value={value}
                onChange={onChange}
                type={type}
                select={type === 'select'}
                SelectProps={type === 'select' ? { native: false } : {}}
                InputLabelProps={type === 'date' ? { shrink: true } : {}}
                disabled={disabled || loading}
                InputProps={{
                  endAdornment: loading ? (
                    <InputAdornment position="end">
                      <CircularProgress size={18} sx={{ marginRight: '16px' }} />
                    </InputAdornment>
                  ) : null
                }}
              >
                {type === 'select' &&
                  options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
              </TextField>
            </Grid>
          ))}

          {/* Clear Filter button aligned to the right */}
          <Grid item xs={12} display="flex" justifyContent="flex-end">
            <Button variant="outlined" size="small" onClick={(e) => handleButtonClick(onClear)}>
              CLEAR FILTER
            </Button>
          </Grid>
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
};

export default CommonAccordion;
