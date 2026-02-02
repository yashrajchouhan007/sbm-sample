// material-ui
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';

// project import
import Text from './Text';
import Profile from './Profile';
import MobileSection from './MobileSection';
import TownDropDown from './TownDropdown';
import DayTime from './DayTime';

// ==============================|| HEADER - CONTENT ||============================== //

export default function HeaderContent() {
  const downLG = useMediaQuery((theme) => theme.breakpoints.down('lg'));

  return (
    <>
      {!downLG && <Text />}
      {downLG && <Box sx={{ width: '100%', ml: 1 }} />}
      <DayTime />
      <TownDropDown />
      {!downLG && <Profile />}
      {downLG && <MobileSection />}
    </>
  );
}
