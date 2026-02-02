import { TextField, MenuItem, Switch, FormControlLabel } from '@mui/material';
import Box from '@mui/material/Box';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { getTowns, setSelectedTown, updateTown } from 'redux/townSlice';

// ==============================|| HEADER CONTENT - TEXT ||============================== //

export default function TownDropDown() {
  const dispatch = useDispatch();
  const { towns, selectedTown } = useSelector((state) => state.town);

  const selectedTownData = towns.find((town) => town.id === Number(selectedTown)) || {};

  const [isSwitchOn, setIsSwitchOn] = useState(selectedTownData.arrears_status === 'on');

  useEffect(() => {
    dispatch(getTowns());
  }, [dispatch]);

  useEffect(() => {
    if (towns.length > 0 && !selectedTown) {
      const storedTownId = localStorage.getItem('townId');
      const defaultTownId = storedTownId ? storedTownId : towns[0].id;
      dispatch(setSelectedTown(defaultTownId));
      localStorage.setItem('townId', defaultTownId);
    }
  }, [dispatch, towns]);

  useEffect(() => {
    setIsSwitchOn(selectedTownData.arrears_status === 'on');
  }, [selectedTown, towns]);

  const handleChange = (event) => {
    const value = event.target.value;
    dispatch(setSelectedTown(value));
    localStorage.setItem('townId', value);
  };

  const handleSwitchChange = async () => {
    try {
      const newStatus = isSwitchOn ? 'off' : 'on';
      setIsSwitchOn(!isSwitchOn);

      await dispatch(updateTown({ townId: selectedTown, arrears_status: newStatus })).unwrap();
      dispatch(getTowns());
      // toast.success(`Arrears status updated to ${newStatus.toUpperCase()}`);
    } catch (error) {
      toast.error(error || 'Failed to update arrears status. Please try again.');
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
      <FormControlLabel
        control={<Switch checked={isSwitchOn} onChange={handleSwitchChange} inputProps={{ 'aria-label': 'controlled switch' }} />}
        label="Arrears"
      />
      <TextField
        select
        fullWidth
        label="Town"
        value={selectedTown || ''}
        onChange={handleChange}
        size="small"
        sx={{
          width: 150,
          '& .MuiInputLabel-root': { mt: 0.5 },
          '& .MuiInputBase-root': { fontSize: '0.8rem', borderRadius: 2 }
        }}
      >
        {towns?.map((town) => (
          <MenuItem key={town.id} value={town.id}>
            {town.name}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
}
