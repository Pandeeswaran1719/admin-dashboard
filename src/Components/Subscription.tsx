import { Box, Breadcrumbs, Card, CardContent, Grid, Typography, Link, Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Button, MenuItem, Select, Pagination, Modal } from "@mui/material"
import Avatar from '../assets/Avatar.svg'
import { Link as RouterLink } from "react-router-dom"
import Eye from '../assets/Eye.svg'
import filter from '../assets/filter.svg'
import { useEffect, useState } from "react"
import Date from '../assets/Date.svg'
import Search from '../assets/Search.svg'
import Refresh from '../assets/Refresh.svg'
import { OutlinedInput, TextField, InputAdornment } from "@mui/material"
import Close from '../assets/Close.svg'
import Info from '../assets/Info.svg'
import emailjs from '@emailjs/browser';
import NotificationBell from "./NotificationBell"
import NotificationPage from "./NotificationPage"
import { useApp } from "./Context"

type SubscriptionType = {
  id: string;
  userName: string;
  product: string;
  mode: string;
  status: string;
  startDate: string;
  endDate: string;
  nextDelivery: string;
};


const Subscription = () => {
  const { subscriptions, setSubscriptions } = useApp()
  const [showFilter, setShowFilter] = useState(false);
  const [orderViewDate, setOrderViewDate] = useState('');
  const [orderStatus, setOrderStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [orderMode, setOrderMode] = useState('');

  const handleResetFilters = () => {
    setOrderViewDate('');
    setOrderStatus('');
    setOrderMode('');
    setSearchTerm('');
    setFilteredRows(rows);
  };



  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
  const [openModal, setOpenModal] = useState(false);
  const [selectedSubscription, setSelectedSubscription] = useState<SubscriptionType | null>(null);
  const [showNotificationPage, setShowNotificationPage] = useState(false);

  const handleOpen = (subscription: SubscriptionType) => {
    setSelectedSubscription(subscription);
    setOpenModal(true);
  }

  const rows: SubscriptionType[] = [
    { id: 'SUB-1001', userName: 'Arjun R.', product: 'Small Box', mode: 'Daily', status: 'Active', startDate: '01-Sept-2025', endDate: '30-Sept-2025', nextDelivery: '21-Sept-2025' },
    { id: 'SUB-1002', userName: 'Priya K.', product: 'Medium Box', mode: 'Alternate Days', status: 'Paused', startDate: '10-Aug-2025', endDate: '10-Oct-2025', nextDelivery: '22-Sept-2025' },
    { id: 'SUB-1003', userName: 'Vikram S.', product: 'Large Box', mode: 'Weekly', status: 'Cancelled', startDate: '15-July-2025', endDate: '15-Sept-2025', nextDelivery: 'N/A' },
    { id: 'SUB-1004', userName: 'Sneha M.', product: 'Small Box', mode: 'Custom', status: 'Expired', startDate: '05-Sept-2025', endDate: '05-Oct-2025', nextDelivery: '21-Sept-2025' },
    { id: 'SUB-1005', userName: 'Rohan T.', product: 'Medium Box', mode: 'Weekly', status: 'Expiring Soon', startDate: '20-Aug-2025', endDate: '20-Oct-2025', nextDelivery: '25-Sept-2025' },
    { id: 'SUB-1006', userName: 'Anita P.', product: 'Large Box', mode: 'Alternate Days', status: 'Active', startDate: '12-Sept-2025', endDate: '12-Nov-2025', nextDelivery: '22-Sept-2025' },
    { id: 'SUB-1007', userName: 'Karan V.', product: 'Small Box', mode: 'Daily', status: 'Paused', startDate: '01-Aug-2025', endDate: '01-Oct-2025', nextDelivery: '21-Sept-2025' },
    { id: 'SUB-1008', userName: 'Meera L.', product: 'Medium Box', mode: 'Custom', status: 'Cancelled', startDate: '18-July-2025', endDate: '18-Sept-2025', nextDelivery: 'N/A' },
    { id: 'SUB-1009', userName: 'Sanjay D.', product: 'Large Box', mode: 'Alternate Days', status: 'Active', startDate: '25-Sept-2025', endDate: '25-Nov-2025', nextDelivery: '26-Sept-2025' },
  ];

  useEffect(() => {
    setSubscriptions(rows);
  }, [setSubscriptions])
  const totalActiveSubscriptions = rows.filter(sub => sub.status === 'Active').length;
  const pausedSubscriptions = rows.filter(sub => sub.status === 'Paused').length;
  const cancelledSubscriptions = rows.filter(sub => sub.status === 'Cancelled').length;
  const revenueFromSubscriptions = '1,20,200';
  const [filteredRows, setFilteredRows] = useState(rows)
  const handleApplyFilters = () => {
    let filtered = [...rows];

    if (orderMode) {
      filtered = filtered.filter(
        (row) => row.mode.toLowerCase() === orderMode.toLowerCase()
      );
    }

    if (orderStatus) {
      filtered = filtered.filter(
        (row) => row.status.toLowerCase() === orderStatus.toLowerCase()
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (row) =>
          row.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (orderViewDate === 'Today') {
      filtered = filtered.slice(0, 3);
    } else if (orderViewDate === 'Week') {
      filtered = filtered.slice(0, 5);
    } else if (orderViewDate === 'Month') {
      filtered = filtered.slice(0, 8);
    }

    setFilteredRows(filtered);
  };

  const handleAlert = () => {
    const templateParams = {
      name: "Pandeeswaran",
      email: "pandeeswaran1724@gmail.com",
      subscriptionLink: "http://localhost:5173/subscription"
    };

    emailjs
      .send(
        "service_zr9e7ed",
        "template_19lfwyu",
        templateParams,
        "kwipVC1sQrco96N3k"
      )
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          alert("Notification email sent successfully!");
        },
        (error) => {
          console.log("FAILED...", error);
          alert("Failed to send email. Check console for details.");
        }
      );
  };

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
          }}>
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
                Subscription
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
                Subscription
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
            Subscriptions Overview
          </Typography>)}


        <Box sx={{ flexGrow: 1, width: '100vw', ml: 3 }}>
          <Grid container spacing={6}>
            {[
              { title: "Total Active Subscriptions", value: totalActiveSubscriptions },
              { title: "Paused Subscriptions", value: pausedSubscriptions },
              { title: "Cancelled Subscriptions", value: cancelledSubscriptions },
              { title: "Revenue from Subscriptions", value: revenueFromSubscriptions },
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
            <Typography sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 20, color: '#212121' }}>Subscriptions Management </Typography>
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

                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Paused">Paused</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
                <MenuItem value="Expiring soon">Expiring Soon</MenuItem>
                <MenuItem value="Expired">Expired</MenuItem>
              </Select>
              <Select value={orderMode} onChange={(e) => setOrderMode(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />} renderValue={(selected) => {
                if (!selected) {
                  return <span style={{ color: '#0B121580' }}>Choose Mode</span>;
                }
                return selected;
              }} >

                <MenuItem value="Daily">Daily</MenuItem>
                <MenuItem value="Alternate Days">Alternate Days</MenuItem>
                <MenuItem value="Weekly">Weekly</MenuItem>
                <MenuItem value="Custom">Custom</MenuItem>

              </Select>
              <TextField placeholder="Search by User name/ID" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: 700, height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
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
                    Subscription ID
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 161, borderRight: '1px solid #FF6F00' }}>
                    User Name
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Product
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Mode
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Status
                  </TableCell>

                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Start Date
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    End Date
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, borderRight: '1px solid #FF6F00' }}>
                    Next Delivery
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 120.14, }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody >
                {filteredRows.map((subscription) => (
                  <TableRow key={subscription.id} >
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{subscription.id}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{subscription.userName}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{subscription.product}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{subscription.mode}</TableCell>
                    <TableCell align="center">
                      <Button sx={{
                        textTransform: 'none', width: 88, height: 25, border: 1, borderRadius: 5, fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 10, color: (subscription.status === 'Active' ? '#4CAF50' : subscription.status === 'Paused' ? '#FF9800' : subscription.status === 'Expiring Soon' ? '#AA6704' : subscription.status === 'Cancelled' ? '#F44336' : subscription.status === 'Expired' ? '#212121' : '#21212180'),
                        bgcolor: (subscription.status === 'Active' ? '#4CAF5033' : subscription.status === 'Paused' ? '#FFB03D33' : subscription.status === 'Expiring Soon' ? '#AA670433' : subscription.status === 'Cancelled' ? '#F4433633' : subscription.status === 'Expired' ? '#21212133' : '#FFFFFF'),
                      }}>
                        {subscription.status}
                      </Button>
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{subscription.startDate}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{subscription.endDate}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{subscription.nextDelivery}</TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleOpen(subscription)}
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
      </Box >
      <Modal open={openModal} onClose={() => setOpenModal(false)} >
        <Box sx={{ bgcolor: '#FFFFFF', width: 573.31, maxHeight: '80vh', borderRadius: 2, p: 3, boxShadow: 24, position: 'absolute' as const, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', overflowY: 'auto' }}>

          {selectedSubscription?.mode === 'Custom' ? (<>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h1" color='#212121' sx={{ fontSize: 20, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
                View Details
              </Typography>

              <img src={Close} alt="Close" onClick={() => setOpenModal(false)} style={{ cursor: 'pointer', width: 24, height: 24 }} />
            </Box>
            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Start Date</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription?.startDate}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>End Date</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription.endDate}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
            </Grid>


            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Mode</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription.mode}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Next Delivery</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription.nextDelivery}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
            </Grid>

            <Grid sx={{ mb: 2, gap: 1 }}>
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Frequency</Typography>


              <Button className="one" sx={{
                fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#0B1215', border: 1, borderRadius: 2, bgcolor: '#F3F3F3', borderColor: '#E0E0E0', textTransform: 'none', width: 125.33, height: 40, mr: 2,




                "&.Mui-selected": {
                  backgroundColor: "#E6F4FF",
                  color: "#212121",
                  borderColor: '#0091FF',


                }
              }} >Week-1</Button>
              <Button sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#0B1215', border: 1, borderRadius: 2, bgcolor: '#F3F3F3', borderColor: '#E0E0E0', textTransform: 'none', width: 125.33, height: 40, mr: 2 }}>Week-2</Button>
              <Button sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#0B1215', border: 1, borderRadius: 2, bgcolor: '#F3F3F3', borderColor: '#E0E0E0', textTransform: 'none', width: 125.33, height: 40, mr: 2 }}>Week-3</Button>
              <Button sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#0B1215', border: 1, borderRadius: 2, bgcolor: '#F3F3F3', borderColor: '#E0E0E0', textTransform: 'none', width: 125.33, height: 40, }}>Week-4</Button>

              <Paper sx={{ mt: 3, p: 1, border: 1, borderColor: '#E0E0E0', borderRadius: 2, width: 'auto', height: 'auto', bgcolor: '#F3F3F3' }}>
                <Paper >
                  <TableContainer sx={{ borderRadius: 2 }}>
                    <Table sx={{ mb: 2, width: 'auto', height: 'auto' }}>
                      <TableHead sx={{ bgcolor: '#FFF1E6' }}>
                        <TableRow>
                          <TableCell align='center' sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, color: '#212121', width: 254.66, borderColor: '#E9E9E9', bgcolor: '#CBBCB1', borderRight: '1px solid #E9E9E9' }}>
                            Day
                          </TableCell>
                          <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, color: '#212121', width: 254.66, borderColor: '#E9E9E9', bgcolor: '#CBBCB1' }}>
                            Qty Selected
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody >
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                          <TableRow key={day} >
                            <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, color: '#212121', borderRight: '1px solid #E9E9E9' }}>{day}</TableCell>
                            <TableCell align="center" className="one">
                              1
                            </TableCell>

                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              </Paper>
            </Grid>



            <Box>
              <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Status</Typography>
              <TextField
                fullWidth
                size='small'
                value={selectedSubscription.status}
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}

              />


            </Box>
            {selectedSubscription?.status === 'Expiring Soon' && (
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'flex-start', gap: 2, justifyContent: 'space-between', }}>
                <Typography sx={{ fontSize: 12, color: '#2196F3', py: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 500, justifyContent: 'space-between', display: 'flex' }}>
                  <img src={Info} alt="Info" style={{ marginRight: 5 }} />
                  Remind user about subscription renewal:
                </Typography>
                <Button variant="contained" color="primary" onClick={() => handleAlert()} sx={{ mt: 1, textTransform: 'none', bgcolor: '#FF6F00', borderRadius: 2, width: 240.31, height: 40, fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>
                  Send Notification
                </Button>

              </Box>
            )}
          </>) : (<>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h1" color='#212121' sx={{ fontSize: 20, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
                View Details
              </Typography>

              <img src={Close} alt="Close" onClick={() => setOpenModal(false)} style={{ cursor: 'pointer', width: 24, height: 24 }} />
            </Box>
            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Start Date</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription?.startDate}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>End Date</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription?.endDate}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
            </Grid>


            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Mode</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription?.mode}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Next Delivery</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription?.nextDelivery}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
            </Grid>
            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Frequency</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedSubscription?.mode === 'Daily' ? 'Every Day' : selectedSubscription?.mode === 'Alternate Days' ? 'Every Alternate Day' : selectedSubscription?.mode === 'Weekly' ? 'Once a Week' : 'Custom'}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Quantity</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={'1 ' + selectedSubscription?.product}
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
                value={selectedSubscription?.status}
                InputProps={{
                  readOnly: true,
                  sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                }}

              />
              {selectedSubscription?.status === 'Expiring Soon' && (
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'flex-start', gap: 2, justifyContent: 'space-between', }}>
                  <Typography sx={{ fontSize: 12, color: '#2196F3', py: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 500, justifyContent: 'space-between', display: 'flex' }}>
                    <img src={Info} alt="Info" style={{ marginRight: 5 }} />
                    Remind user about subscription renewal:
                  </Typography>
                  <Button variant="contained" onClick={handleAlert} color="primary" sx={{ mt: 1, textTransform: 'none', bgcolor: '#FF6F00', borderRadius: 2, width: 240.31, height: 40, fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>
                    Send Notification
                  </Button>

                </Box>
              )}

            </Box>
          </>)}
        </Box>

      </Modal >

    </>
  )
}

export default Subscription
