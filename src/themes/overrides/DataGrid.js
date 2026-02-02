// ==============================|| OVERRIDES - DATA GRID ||============================== //

export default function DataGrid() {
  return {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          fontSize: '0.5rem',
          '& .MuiDataGrid-cell': {
            fontSize: '0.8rem'
          },
          '& .MuiDataGrid-columnHeaders': {
            fontSize: '0.8rem'
          }
        }
      }
    }
  };
}
