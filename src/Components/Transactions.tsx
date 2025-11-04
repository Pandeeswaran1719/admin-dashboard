import { Box, Breadcrumbs, Card, CardContent, Grid, Typography, Link, Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Button, MenuItem, Select, Pagination, Modal } from "@mui/material"
import Avatar from '../assets/Avatar.svg'
import { Link as RouterLink } from "react-router-dom"
import Eye from '../assets/Eye.svg'
import filter from '../assets/filter.svg'
import { useState } from "react"
import Date from '../assets/Date.svg'
import Search from '../assets/Search.svg'
import Refresh from '../assets/Refresh.svg'
import { OutlinedInput, TextField, InputAdornment } from "@mui/material"
import Close from '../assets/Close.svg'
import InfoIcon from '@mui/icons-material/Info';
import NotificationBell from "./NotificationBell"
import NotificationPage from "./NotificationPage"
type TransactionType = {
  id: string;
  date: string;
  userName: string;
  product: string;
  paymentMode: string;
  amount: string;
  status: string;
};


const Transactions = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [orderViewDate, setOrderViewDate] = useState('');
  const [orderStatus, setOrderStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [orderMode, setOrderMode] = useState('');

  const handleResetFilters = () => {
    setOrderViewDate('');
    setOrderStatus('');
    setOrderMode(''),
      setSearchTerm(''),
      setFilteredRows(rows);
  }


  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
  const [openModal, setOpenModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<TransactionType | null>(null);

  const handleOpen = (transaction: TransactionType) => {

    setSelectedTransaction(transaction);
    setOpenModal(true);
  }
  const rows =
    [{ id: 'TXN1001', date: '15-Sep-2025', userName: 'Arjun R.', product: 'Small Box', paymentMode: 'Google Pay', amount: '₹250 ', status: 'Success' },
    { id: 'TXN1002', date: '10-Sep-2025', userName: 'Sneha K.', product: 'Medium Box', paymentMode: 'PhonePe', amount: '₹450 ', status: 'Pending' },
    { id: 'TXN1003', date: '05-Sep-2025', userName: 'Vikram S.', product: 'Large Box', paymentMode: 'Paytm', amount: '₹650 ', status: 'Failed' },
    { id: 'TXN1004', date: '05-Sep-2025', userName: 'Anita M.', product: 'Small Box', paymentMode: 'Google Pay', amount: '₹250 ', status: 'Paused' },
    { id: 'TXN1005', date: '02-Sep-2025', userName: 'Rohit J.', product: 'Medium Box', paymentMode: 'PhonePe', amount: '₹450 ', status: 'Success' },
    { id: 'TXN1006', date: '01-Sep-2025', userName: 'Priya L.', product: 'Large Box', paymentMode: 'Paytm', amount: '₹650 ', status: 'Pending' },
    { id: 'TXN1007', date: '01-Sep-2025', userName: 'Karan P.', product: 'Small Box', paymentMode: 'Google Pay', amount: '₹250 ', status: 'Failed' },
    { id: 'TXN1008', date: '10-Aug-2025', userName: 'Meera T.', product: 'Medium Box', paymentMode: 'PhonePe', amount: '₹450 ', status: 'Paused' },
    { id: 'TXN1009', date: '01-Aug-2025', userName: 'Amit D.', product: 'Large Box', paymentMode: 'Paytm', amount: '₹650 ', status: 'Success' },
    { id: 'TXN1010', date: '01-Jul-2025', userName: 'Sonal G.', product: 'Small Box', paymentMode: 'Google Pay', amount: '₹250 ', status: 'Pending' },

    ];

  const [showNotificationPage, setShowNotificationPage] = useState(false);

  const [filteredRows, setFilteredRows] = useState(rows)
  const handleApplyFilters = () => {
    let filtered = [...rows];

    if (orderMode) {
      filtered = filtered.filter(
        (row) => row.paymentMode.toLowerCase() === orderMode.toLowerCase()
      );
    }
    if (orderStatus) {
      filtered = filtered.filter((row) => row.status.toLowerCase() === orderStatus.toLowerCase());
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (row) =>
          row.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (orderViewDate === 'today') {
      filtered = filtered.slice(0, 3);
    } else if (orderViewDate === 'week') {
      filtered = filtered.slice(0, 5);
    } else if (orderViewDate === 'month') {
      filtered = filtered.slice(0, 8);
    }

    setFilteredRows(filtered);
  };
  const totalTransactionsToday = rows
    .reduce((acc, row) => acc + Number(row.amount.replace(/₹| /g, '')), 0);
  const pendingTransactions = rows.filter(row => row.status === 'Pending').length;
  const failedTransactions = rows.filter(row => row.status === 'Failed').length;
  return (
    <>
      <Box sx={{ width: '100vw', height: '100vh' }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            bgcolor: "#FFFFFF",
            height: 62,
            mb: 3,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          {showNotificationPage ? (<>

            <Breadcrumbs
              aria-label="breadcrumb"
              separator="›"
              sx={{
                mb: 3,
                bgcolor: "#FFFFFF",
                width: "100%",
                height: 62,
                px: 3,
                display: "flex",
                alignItems: "center",
                fontFamily: "Plus Jakarta Sans",
                fontWeight: 400,
                fontSize: 16,
                lineHeight: "100%",
                letterSpacing: "1.5%",
                color: "#0B1215",
              }}
            >

              <Link
                underline="hover"
                onClick={() => setShowNotificationPage(false)}
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#0B1215",
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                }}
              >
                Transactions
              </Link>

              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#FF6F00",
                }}
              >
                Notification
              </Typography>

            </Breadcrumbs></>) : (
            <> <Breadcrumbs
              aria-label="breadcrumb"
              separator="›"
              sx={{
                mb: 3,
                bgcolor: "#FFFFFF",
                width: "100%",
                height: 62,

                display: "flex",
                alignItems: "center",
                fontFamily: "Plus Jakarta Sans",
                fontWeight: 400,
                fontSize: 16,
                lineHeight: "100%",
                letterSpacing: "1.5%",
                color: "#0B1215",
              }}
            >

              <Link
                component={RouterLink}
                underline="hover"
                color="inherit"
                to="/"
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#0B1215",
                  ml: 3
                }}
              >
                Dashboard
              </Link>

              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#FF6F00",
                }}
              >
                Transactions
              </Typography>

            </Breadcrumbs></>)}
          <Box sx={{ display: "flex", alignItems: "center", mr: 33 }}>
            <NotificationBell onViewAll={() => setShowNotificationPage(true)} />
          </Box>
        </Box>

        {showNotificationPage ? (<NotificationPage />) : (
          <Typography
            variant="h5"
            sx={{
              color: "#0B1215",
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 600,
              fontSize: 20,
              lineHeight: "100%",
              letterSpacing: "1.5%",
              mb: 3,
              ml: 3
            }}
          >
            Transactions Overview
          </Typography>)}


        <Box sx={{ flexGrow: 1, width: '100vw', ml: 3 }}>
          <Grid container spacing={6}>
            {[
              { title: "Total Transactions Today", value: totalTransactionsToday },
              { title: "Revenue This Month", value: '3,20,000' },
              { title: "Pending Settlements", value: pendingTransactions },
              { title: "Failed Transactions(2)", value: failedTransactions },
            ].map((item, idx) => (
              <Grid key={idx}>
                <Card
                  sx={{
                    width: 274,
                    height: 97,
                    border: 1,
                    borderColor: "#D7D7D7",
                    borderRadius: 2,
                  }}
                >
                  <CardContent
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <Typography
                        variant="h6"
                        sx={{
                          fontSize: 14,
                          color: "#0B121580",
                          fontFamily: "Plus Jakarta Sans",
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 18,
                          fontWeight: 700,
                          fontFamily: "Plus Jakarta Sans",
                          color: "#FF6F00",
                          mt: 1,
                        }}
                      >
                        {item.value}
                      </Typography>
                    </div>
                    <img
                      src={Avatar}
                      alt="avatar"
                      style={{
                        borderRadius: "50%",
                        backgroundColor: "#E4E4E4",
                        padding: "4.8px",
                        width: 24,
                        height: 24,
                      }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>



        <Paper
          sx={{
            width: 1225,
            overflow: 'auto',
            bgcolor: '#FFFFFF',
            ml: 3,
            borderRadius: 2,
            p: 2,
            mt: 3

          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 20, color: '#212121' }}>Payments & Transactions </Typography>
            <Button
              sx={{
                border: 1,
                bgcolor: '#FFFFFF',
                borderRadius: 1,
                borderColor: '#E0E0E0',
                textTransform: 'none',

              }}
              onClick={() => setShowFilter(!showFilter)}
            >
              <img src={filter} />
              <Typography
                sx={{
                  ml: 1,
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#212121',
                  fontFamily: 'Plus Jakarta Sans',
                  width: 31,
                }}
              >
                Filter
              </Typography>
            </Button>
          </Box>
          {showFilter && (
            <Box sx={{ bgcolor: '#E6F4FF', height: 56, display: 'flex', alignItems: 'center', px: 2, borderRadius: 2, gap: 2, mb: 2 }} >
              <img src={Date} style={{ width: 20, height: 20 }} />
              <Select value={orderViewDate} onChange={(e) => setOrderViewDate(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, width: 90, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />} renderValue={(selected) => {
                if (!selected) {
                  return <span style={{ color: '#0B121580' }}>All</span>;
                }
                return selected;
              }}
              >

                <MenuItem value="Today">Today</MenuItem>
                <MenuItem value="Week">Week</MenuItem>
                <MenuItem value="Month">Month</MenuItem>
              </Select>
              <Select value={orderStatus} onChange={(e) => setOrderStatus(e.target.value)} size="small" displayEmpty sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, width: 140, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} renderValue={(selected) => {
                if (!selected) {
                  return <span style={{ color: '#0B121580' }}>Status</span>;
                }
                return selected;
              }}
              >

                <MenuItem value="Success">Success</MenuItem>
                <MenuItem value="Paused">Paused</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Failed"> Failed</MenuItem>
              </Select>
              <Select value={orderMode} onChange={(e) => setOrderMode(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />} renderValue={(selected) => {
                if (!selected) {
                  return <span style={{ color: '#0B121580' }}>Payment Mode</span>;
                }
                return selected;
              }} >

                <MenuItem value="Google Pay">Google Pay</MenuItem>
                <MenuItem value="PhonePe "> PhonePe</MenuItem>
                <MenuItem value="Paytm">Paytm</MenuItem>

              </Select>
              <TextField placeholder="Search by User name/Transaction ID" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: 700, height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
                InputProps={{
                  startAdornment: (<InputAdornment position="start">
                    <img src={Search} />
                  </InputAdornment>),
                }} />

              <img src={Refresh} style={{ width: '32px', height: '32px' }} onClick={handleResetFilters} />
              <Button onClick={handleApplyFilters} sx={{ borderRadius: 2, color: '#fff', fontWeight: 500, fontSize: 12, bgcolor: '#0091FF', textTransform: 'none', px: 2, width: 125, height: 32, fontFamily: 'Plus Jakarta Sans' }} > Apply Filters </Button>
            </Box>)}
          <TableContainer   >
            <Table  >
              <TableHead sx={{ bgcolor: '#FFF1E6' }}>
                <TableRow>
                  <TableCell align='center' sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 140, borderRight: '1px solid #FF6F00' }}>
                    Transaction ID
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Date
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 161, borderRight: '1px solid #FF6F00' }}>
                    User Name
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Product
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Payment Mode
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Amount
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Status
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody >
                {filteredRows.map((transaction) => (
                  <TableRow key={transaction.id} >
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{transaction.id}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{transaction.date}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{transaction.userName}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{transaction.product}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{transaction.paymentMode}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{transaction.amount}</TableCell>
                    <TableCell align="center">
                      <Button sx={{
                        textTransform: 'none', width: 88, height: 25, border: 1, borderRadius: 5, fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 10, color: (transaction.status === 'Success' ? '#4CAF50' : transaction.status === 'Paused' ? '#FFB03D' : transaction.status === 'Failed' ? '#F44336' : transaction.status === 'Pending' ? '#FFB03D' : '#21212180'),
                        bgcolor: (transaction.status === 'Success' ? '#4CAF5033' : transaction.status === 'Paused' ? '#FFB03D33' : transaction.status === 'Pending' ? '#FFB03D33' : transaction.status === 'Failed' ? '#F4433633' : '#FFFFFF'),
                      }}>
                        {transaction.status}
                      </Button>
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleOpen(transaction)}
                        sx={{
                          color: '#805B40',
                          bgcolor: '#CBBCB1',
                          borderColor: '#FFFFFF',
                          width: 110,
                          height: 24,
                          fontFamily: 'Plus Jakarta Sans',
                          fontWeight: 400,
                          p: '4px',
                          gap: '4px',
                          textTransform: 'none',
                        }}
                      >
                        <img src={Eye} alt="view" style={{ color: '#805B40' }} /> View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper >

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            px: 2,
            py: 2,
            mr: 30,


          }}
        >
          <Typography sx={{ fontSize: 14, color: "#21212180", fontFamily: 'Plus Jakarta Sans', fontWeight: 400, mr: 3 }}>
            Showing {paginationModel.page * paginationModel.pageSize + 1} to{" "}
            {Math.min((paginationModel.page + 1) * paginationModel.pageSize, filteredRows.length)} of{" "}
            {filteredRows.length} entries
          </Typography>

          <Box sx={{ display: "flex", justifyContent: 'flex-end', gap: 1 }}>


            <Pagination

              count={Math.ceil(filteredRows.length / paginationModel.pageSize)}
              page={paginationModel.page + 1}
              onChange={(_, value) =>
                setPaginationModel({ ...paginationModel, page: value - 1 })
              }
              sx={{ fontFamily: 'Plus Jakarta Sans', }}
            />
            <Select
              size="small"
              value={paginationModel.pageSize}
              onChange={(e) =>
                setPaginationModel({
                  ...paginationModel,
                  pageSize: Number(e.target.value),
                  page: 0,
                })
              }
              sx={{ fontSize: 12, height: 32, fontFamily: 'Plus Jakarta Sans', bgcolor: '#FFFFFF', borderRadius: 2, color: '#21212180' }}
            >
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={20}>20</MenuItem>
              <MenuItem value={50}>50</MenuItem>
            </Select>
          </Box>
        </Box>
      </Box>
      <Modal open={openModal} onClose={() => setOpenModal(false)} >
        <Box sx={{ bgcolor: '#FFFFFF', width: 'auto', maxHeight: 'auto', borderRadius: 2, p: 3, boxShadow: 24, position: 'absolute' as const, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', overflowY: 'auto' }}>


          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h1" color='#212121' sx={{ fontSize: 20, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
              View Details
            </Typography>

            <img src={Close} alt="Close" onClick={() => setOpenModal(false)} style={{ cursor: 'pointer', width: 24, height: 24 }} />
          </Box>
          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid >
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Transaction ID</Typography>
              <TextField
                fullWidth
                size="small"
                value={selectedTransaction?.id}
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}
              />
            </Grid>
            <Grid >
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>User Name</Typography>
              <TextField
                fullWidth
                size="small"
                value={selectedTransaction?.userName}
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}
              />
            </Grid>
          </Grid>


          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid >
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Date</Typography>
              <TextField
                fullWidth
                size="small"
                value={selectedTransaction?.date}
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}
              />
            </Grid>
            <Grid >
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Payment Mode</Typography>
              <TextField
                fullWidth
                size="small"
                value={selectedTransaction?.paymentMode}
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid >
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Amount</Typography>
              <TextField
                fullWidth
                size="small"
                value={selectedTransaction?.amount}
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}
              />
            </Grid>
            <Grid >
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}> Order Linked</Typography>
              <TextField
                onChange={() => { }}
                fullWidth
                size="small"
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}
              />
            </Grid>
          </Grid>




          <Box>
            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Status</Typography>
            <TextField
              fullWidth
              size='small'
              value={selectedTransaction?.status}
              InputProps={{
                readOnly: true,
                sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
              }}

            />
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', maxWidth: 500 }}>
              {selectedTransaction?.status === 'Success' ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <InfoIcon sx={{ fontSize: 16, color: '#4CAF50', }} />
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: '#4CAF50',
                      fontFamily: 'Plus Jakarta Sans',
                      fontWeight: 500,
                    }}
                  >
                    This payment has been successfully processed. No further action is required.
                  </Typography>
                </Box>
              ) : selectedTransaction?.status === 'Pending' ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <InfoIcon sx={{ fontSize: 16, color: '#FFB03D' }} />
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: '#FFB03D',
                      fontFamily: 'Plus Jakarta Sans',
                      fontWeight: 500,
                    }}
                  >
                    This payment is still pending confirmation. Please wait until the payment gateway updates the final status.
                  </Typography>
                </Box>
              ) : selectedTransaction?.status === 'Failed' ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <InfoIcon sx={{ fontSize: 16, color: '#F44336' }} />
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: '#F44336',
                      fontFamily: 'Plus Jakarta Sans',
                      fontWeight: 500,
                    }}
                  >
                    This payment attempt failed. Please ask the customer to retry with a valid payment method.
                  </Typography>
                </Box>
              ) : (
                'No payment is selected'
              )}
            </Box>

          </Box>









        </Box>



      </Modal >

    </>
  )
}

export default Transactions
