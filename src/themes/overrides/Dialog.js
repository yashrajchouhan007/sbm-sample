// ==============================|| OVERRIDES - DIALOG ||============================== //

export default function Dialog() {
  return {
    MuiDialog: {
      styleOverrides: {
        root: {
          '& .MuiDialogTitle-root': {
            fontSize: '1.2rem'
          }
        },
        paper: {
          width: '550px'
        }
      }
    }
  };
}
