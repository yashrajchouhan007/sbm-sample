// material-ui
import { EditOutlined } from '@ant-design/icons';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

// project import
import MainCard from 'components/MainCard';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { getConsumerBillHistory, updateCrBillHistory } from 'redux/billslice';
import CosumerBillForms from './consumer-bills-forms/ConsumerBillForms';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function ConsumerBills() {
  const dispatch = useDispatch();
  const { bills, isLoading } = useSelector((state) => state.bill);
  const { id } = useParams();
  const [open, setOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [hoveredCell, setHoveredCell] = useState(null);
  const billId = selectedBill?.bill_id;
  const billHistoryId = selectedBill?.bill_history_id;

  const handleOpenEditModal = (device) => {
    setSelectedBill(device);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedBill(null);
    }, 300);
  };

  useEffect(() => {
    dispatch(getConsumerBillHistory(id));
  }, [dispatch, id]);

  const handleEditSubmit = async (values) => {
    try {
      const payload = {
        billId: billId,
        ...{ credit: values.credit, bill_history_id: billHistoryId }
      };
      await dispatch(updateCrBillHistory(payload)).unwrap();
      toast.success('Bill History Updated.');
      dispatch(getConsumerBillHistory(id));
    } catch (error) {
      toast.error(error || 'Failed to update bill history. Please try again.');
    }
  };

  const columns = [
    {
      field: 'serialNo',
      headerName: 'S.No',
      width: 100,
      renderCell: (params) =>
        params.row.description === 'Opening Balance'
          ? '' // Hide serial number for "Opening Balance"
          : params.api.getAllRowIds().indexOf(params.row.id) + 1
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 120,
      renderCell: (params) => (params.row.description === 'Opening Balance' ? '' : params.value || '-')
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 230
    },
    {
      field: 'debit',
      headerName: 'Amount Dr (₹)',
      width: 150,
      renderCell: (params) => {
        // Fetch all rows and check for the last row with a 'debit' value
        const rows = Array.from(params.api.getRowModels().values());
        const lastDebitRow = rows.filter((row) => row.debit).pop();

        const isLastDebitRow = lastDebitRow?.id === params.row.id;

        return (
          <div
            onMouseEnter={() => isLastDebitRow && setHoveredCell({ id: params.row.id, field: 'debit' })}
            onMouseLeave={() => setHoveredCell(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
          >
            {params.row.description === 'Opening Balance' ? '' : params.value || '-'}
            {hoveredCell?.id === params.row.id && hoveredCell?.field === 'debit' && isLastDebitRow && (
              <Link to={`/consumer/history/edit/${params.row.bill_id}`}>
                <EditOutlined
                  style={{
                    cursor: 'pointer'
                  }}
                />
              </Link>
            )}
          </div>
        );
      }
    },
    {
      field: 'credit',
      headerName: 'Amount Cr (₹)',
      width: 150,
      renderCell: (params) => (
        <div
          onMouseEnter={() => params.value && setHoveredCell({ id: params.row.id, field: 'debit' })}
          onMouseLeave={() => setHoveredCell(null)}
          style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
        >
          {params.row.description === 'Opening Balance' ? '' : params.value || '-'}
          {hoveredCell?.id === params.row.id && hoveredCell?.field === 'debit' && params.value && (
            <EditOutlined onClick={() => handleOpenEditModal(params.row)} />
          )}
        </div>
      )
    },
    {
      field: 'balance',
      headerName: 'Balance (₹)',
      width: 160
    }
  ];

  const isOpeningBalanceRow = (row) => row.description === 'Opening Balance';

  return (
    <MainCard title="Consumer Bills History Card" backPath={'/consumers'}>
      <Box style={{ height: 400, width: '100%' }}>
        <DataGrid
          rows={bills || []}
          loading={isLoading}
          columns={columns}
          pagination
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
                page: 0
              }
            }
          }}
          getRowId={(row) => row.id}
          getRowClassName={(params) => (isOpeningBalanceRow(params.row) ? 'opening-balance-row' : '')}
          sx={{
            '& .opening-balance-row': {
              fontWeight: 'bold',
              backgroundColor: '#E6F4FF',
              '&:hover': {
                backgroundColor: '#E6F4FF'
              }
            }
          }}
        />
      </Box>
      <CosumerBillForms open={open} onClose={handleCloseModal} onSubmit={handleEditSubmit} bill={selectedBill} />
    </MainCard>
  );
}
