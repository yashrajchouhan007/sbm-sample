import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import MainCard from 'components/MainCard';
import BillingTab from './BillingTab';
import CollectionTab from './CollectionTab';
import ComplaintTab from './ComplaintTab';

export default function Reports() {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <MainCard title="Reports Card">
      {/* Tabs */}
      <Tabs value={selectedTab} onChange={handleTabChange} variant="fullWidth">
        <Tab label="Billing" />
        <Tab label="Collection" />
        <Tab label="Complaint" />
      </Tabs>

      {/* Tab Panels */}
      <Box sx={{ mt: 4 }}>
        {selectedTab === 0 && <BillingTab />}
        {selectedTab === 1 && <CollectionTab />}
        {selectedTab === 2 && <ComplaintTab />}
      </Box>
    </MainCard>
  );
}
