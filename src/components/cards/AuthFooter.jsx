// material-ui
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

// ==============================|| FOOTER - AUTHENTICATION ||============================== //

export default function AuthFooter() {
  return (
    <Container maxWidth="xl">
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="center" spacing={2} textAlign="center">
        <Typography variant="subtitle2" color="secondary">
          © {new Date().getFullYear()} Spot Billing Management | JalMitra. All rights reserved.
        </Typography>
      </Stack>
    </Container>
  );
}
