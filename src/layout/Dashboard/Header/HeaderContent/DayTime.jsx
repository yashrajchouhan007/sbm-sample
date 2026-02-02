import { useState, useEffect } from 'react';
import { Typography } from '@mui/material';
import Box from '@mui/material/Box';
import moment from 'moment';

// ==============================|| HEADER CONTENT - NOTIFICATION ||============================== //

export default function DateTime() {
  const [currentDate, setCurrentDate] = useState(moment());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(moment());
    }, 1000); // Update every second

    return () => clearInterval(intervalId);
  }, []);

  // Get the fiscal year based on the current date (April 1st to March 31st)
  const getFiscalYear = () => {
    const currentMonth = moment().month(); // 0 = January, 11 = December
    const currentYear = moment().year();

    // If the current month is before April (i.e. 0 - 2), the fiscal year is the previous year to the current year
    if (currentMonth < 3) {
      return `${currentYear - 1}-${currentYear}`;
    } else {
      return `${currentYear}-${currentYear + 1}`;
    }
  };

  // Format the time and day
  const formattedTime = currentDate.format('ddd, hh:mm A');

  return (
    <Box sx={{ width: '100%', ml: { xs: 0, md: 1 } }}>
      <Typography variant="body2">{`${getFiscalYear()} ${formattedTime}`}</Typography>
    </Box>
  );
}
