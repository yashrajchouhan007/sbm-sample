// ==============================|| LOGO SVG ||============================== //

import { Box, Typography } from '@mui/material';
import LogoImage from 'assets/images/Daco_4442855.png';

const Logo = () => {
  return (
    <Box display="flex" alignItems="center">
      <img src={LogoImage} alt="Logo" style={{ width: '40px', height: '40px', marginRight: '8px' }} />
      <Typography variant="h2" style={{ fontWeight: 'bold' }}>
        JalMitra
      </Typography>
    </Box>
  );
};

export default Logo;
