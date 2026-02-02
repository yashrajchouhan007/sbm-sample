import React from 'react';
import { Button, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import Error404Image from '../../assets/images/Error404-BY9on4wS.png';

export default function PageNotFound() {
  return (
    <Box
      sx={{
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontFamily: 'Arial, sans-serif',
        padding: 2
      }}
    >
      {/* 404 Image */}
      <Box component="img" src={Error404Image} alt="404 - Page Not Found" sx={{ maxWidth: '400px', marginBottom: 3 }} />

      {/* Title */}
      <Typography variant="h4" gutterBottom sx={{ color: '#333' }}>
        Page Not Found
      </Typography>

      {/* Subtitle */}
      <Typography variant="body1" sx={{ color: '#555', marginBottom: 3 }}>
        The page you are looking for was moved, removed, renamed, or might never exist!
      </Typography>

      {/* Back to Home Button */}
      <Button
        component={Link}
        to="/dashboard"
        variant="contained"
        color="primary"
        sx={{
          textTransform: 'none',
          fontSize: '1rem',
          padding: '10px 20px'
        }}
      >
        Back To Home
      </Button>
    </Box>
  );
}
