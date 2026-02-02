// material-ui
import { Typography } from '@mui/material';
import Box from '@mui/material/Box';

// ==============================|| HEADER CONTENT - Text ||============================== //

export default function Text() {
  const projectName = localStorage.getItem('project');

  return (
    <Box sx={{ width: '100%', ml: { xs: 0, md: 1 } }}>
      <Typography variant="h6">Project - {projectName || 'N/A'} </Typography>
    </Box>
  );
}
