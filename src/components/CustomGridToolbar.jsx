import { GridToolbarExport } from '@mui/x-data-grid';
import { Box } from '@mui/material';

const CustomGridToolbar = () => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginBottom: '2px' }}>
      <GridToolbarExport printOptions={{ disableToolbarButton: true }} />
    </Box>
  );
};

export default CustomGridToolbar;
