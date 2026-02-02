// ==============================|| OVERRIDES - NATIVE DATE PICKER ICON ||============================== //

export function DatePicker() {
  return {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& input[type="date"]::-webkit-calendar-picker-indicator': {
            cursor: 'pointer' // Set hand cursor on the calendar icon
          },
          '& input[type="date"]::-moz-calendar-picker-indicator': {
            cursor: 'pointer' // For Firefox (in case it's needed)
          }
        }
      }
    }
  };
}
