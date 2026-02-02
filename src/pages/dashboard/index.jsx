import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// Project imports
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';
import MainCard from 'components/MainCard';
import { getDashboard, getDashboardDetails } from 'redux/dashboardSlice';
import Skeleton from '@mui/material/Skeleton';

export default function DashboardDefault() {
  const dispatch = useDispatch();
  const { dashboard, isLoading } = useSelector((state) => state.dashboard);
  const { dashboardDetails, isLoading: isLoadingDetails } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getDashboard());
    dispatch(getDashboardDetails());
  }, [dispatch]);

  return (
    <Grid container spacing={4.5}>
      {/* Header */}
      <Grid item xs={12} sx={{ mb: -2.25 }}>
        <Typography variant="h5">Dashboard</Typography>
      </Grid>

      {/* Analytics Section */}
      <Grid container spacing={3} item xs={12}>
        {isLoadingDetails ? (
          Array.from({ length: 4 }).map((_, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Skeleton variant="rounded" height={100} />
            </Grid>
          ))
        ) : (
          <>
            <Grid item xs={12} sm={6} md={3}>
              <AnalyticEcommerce title="Total No. of Consumers" count={String(dashboardDetails?.total_consumers || 0)} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <AnalyticEcommerce title="Total No. of Towns" count={String(dashboardDetails?.total_towns || 0)} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <AnalyticEcommerce title="Total No. of Wards" count={String(dashboardDetails?.total_wards || 0)} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <AnalyticEcommerce title="Total No. of Operators" count={String(dashboardDetails?.total_operators || 0)} />
            </Grid>
          </>
        )}
      </Grid>

      {/* Location Details Section */}
      <Grid container spacing={2} item xs={12}>
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Skeleton variant="rounded" height={300} />
              </Grid>
            ))
          : dashboard?.map((dash, index) => (
              <Grid item xs={12} md={4} key={index}>
                <MainCard>
                  <Typography variant="h6" gutterBottom>
                    <strong>{dash?.town_name}</strong>
                  </Typography>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" color="text.secondary">
                        Active Consumers
                      </Typography>
                      <Typography variant="body1">{dash?.activeConsumers || 0}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" color="text.secondary">
                        Total Bill Amount
                      </Typography>
                      <Typography variant="body1">{dash?.totalBillAmount || 0}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" color="text.secondary">
                        Recovery
                      </Typography>
                      <Typography variant="body1">{dash?.recovery || 0}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" color="text.secondary">
                        Outstanding
                      </Typography>
                      <Typography variant="body1">{dash?.outstanding || 0}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body1" color="text.secondary">
                        Total Complaints:
                      </Typography>
                      <Typography variant="body1">{dash?.total_complaints || 0}</Typography>
                    </Box>

                    <Box sx={{ pl: 2, mt: 0.5 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Active
                        </Typography>
                        <Typography variant="body2">{dash?.active_complaints || 0}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          In Progress
                        </Typography>
                        <Typography variant="body2">{dash?.inprogress_complaints || 0}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Resolved
                        </Typography>
                        <Typography variant="body2">{dash?.resolved_complaints || 0}</Typography>
                      </Box>
                    </Box>
                  </Box>
                </MainCard>
              </Grid>
            ))}
      </Grid>
    </Grid>
  );
}
