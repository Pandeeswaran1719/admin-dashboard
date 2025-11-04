import { Box, Breadcrumbs, Card, CardContent, Grid, Typography, Link, Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Button, MenuItem, Select, Pagination, Modal, Accordion, AccordionSummary, AccordionDetails, } from "@mui/material"
import Avatar from '../assets/Avatar.svg'
import { Link as RouterLink } from "react-router-dom"
import Eye from '../assets/Eye.svg'
import filter from '../assets/filter.svg'
import { useState } from "react"
import Date from '../assets/Date.svg'
import Search from '../assets/Search.svg'
import Refresh from '../assets/Refresh.svg'
import { OutlinedInput, TextField, InputAdornment } from "@mui/material"
import Plus from '../assets/Plus.svg'
import Location from '../assets/Location.svg'
import Close from '../assets/Close.svg'
import InfoIcon from '@mui/icons-material/Info';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useNavigate } from "react-router-dom"
import NotificationBell from "./NotificationBell"
import NotificationPage from "./NotificationPage"
type DeliveryType = {
  id: string;
  partnerName: string;
  contact: string;
  serviceArea: string;
  assignedOrders: string;
  completedOrders: number;
  status: string;
  pincode?: string;
};

const Delivery = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [orderViewDate, setOrderViewDate] = useState('');
  const [orderStatus, setOrderStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [openModal, setOpenModal] = useState(false);


  const handleResetFilters = () => {
    setOrderViewDate('');
    setOrderStatus('');
    setSearchTerm(''),
      setFilteredRows(rows);
    setSelectedArea('');
  }


  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
  const [showNotificationPage, setShowNotificationPage] = useState(false);

  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryType | null>(null)
  const handleOpen = (delivery?: DeliveryType) => {
    setSelectedDelivery(delivery || null)
    setOpenModal(true)
  }
  const handleClose = () => {
    setOpenModal(false)
  }


  const [rows, setRows] = useState<DeliveryType[]>([
    { id: 'DP-001', partnerName: 'Arjun R.', contact: '8220211484', serviceArea: 'T.Nagar', assignedOrders: '2', completedOrders: 120, status: 'Active', pincode: '600017' },
    { id: 'DP-002', partnerName: 'Karthik S.', contact: '9894917795', serviceArea: 'Adyar & Anna Nagar', assignedOrders: '5', completedOrders: 98, status: 'Busy', pincode: '600020,600040' },
    { id: 'DP-003', partnerName: 'Vikram P.', contact: '9003417795', serviceArea: 'Mylapore, Velachery & Nungambakkam ', assignedOrders: '1', completedOrders: 110, status: 'Offline', pincode: '600004,600042,600007' },
    { id: 'DP-004', partnerName: 'Suresh K.', contact: '8098010347', serviceArea: 'Ambattur', assignedOrders: '4', completedOrders: 150, status: 'Active', pincode: '600053' },
    { id: 'DP-005', partnerName: 'Ramesh L.', contact: '9791214848', serviceArea: 'Guindy', assignedOrders: '3', completedOrders: 130, status: 'Busy', pincode: '600032' },
    { id: 'DP-006', partnerName: 'Mani V.', contact: '6385859479', serviceArea: 'Perambur', assignedOrders: '2', completedOrders: 140, status: 'Active', pincode: '600011' },
    { id: 'DP-007', partnerName: 'Ajay M.', contact: '9787968144', serviceArea: 'Medavakkam', assignedOrders: '6', completedOrders: 160, status: 'Offline', pincode: '600100' },
    { id: 'DP-008', partnerName: 'Vijay N.', contact: '6382674314', serviceArea: 'Adyar', assignedOrders: '2', completedOrders: 170, status: 'Active', pincode: '600020' },
    { id: 'DP-009', partnerName: 'Kumar O.', contact: '9361744055', serviceArea: 'Anna Nagar', assignedOrders: '4', completedOrders: 180, status: 'Busy', pincode: '600040' },
    { id: 'DP-010', partnerName: 'Ravi P.', contact: '6379162325', serviceArea: 'Velachery', assignedOrders: '3', completedOrders: 190, status: 'Active', pincode: '600042' },
  ])



  const formatServiceArea = (serviceArea: string) => {
    const areas = serviceArea.split(/\s*[,&]\s*/).map(a => a.trim());

    if (areas.length <= 1) return areas[0];
    return `${areas[0]} & ${areas.length - 1} more`;
  };



  const [filteredRows, setFilteredRows] = useState<DeliveryType[]>(rows)

  const [newPartner, setNewPartner] = useState({
    partnerName: '',
    contact: '',
    email: '',
    serviceArea: '',
  });
  const handleInputChange = (field: string, value: string) => {
    setNewPartner((prev) => ({ ...prev, [field]: value }));
  };
  const handleSave = () => {
    if (!newPartner.partnerName || !newPartner.contact || !newPartner.serviceArea) {
      alert("Please fill in all required fields.");
      return;
    }

    const newId = `DP-${(rows.length + 1).toString().padStart(3, '0')}`;
    const newEntry = {
      id: newId,
      partnerName: newPartner.partnerName,
      contact: newPartner.contact,
      serviceArea: newPartner.serviceArea,
      assignedOrders: '0',
      completedOrders: 0,
      status: 'Active',
      pincode: '',
    };
    const updatedRows = [...rows, newEntry];
    setRows(updatedRows);
    setFilteredRows(updatedRows);
    setNewPartner({ partnerName: '', contact: '', email: '', serviceArea: '' });
    setOpenModal(false);
  };
  const handleApplyFilters = () => {
    let filtered = [...rows];

    if (selectedArea) {
      filtered = filtered.filter(
        (row) =>
          row.serviceArea.toLowerCase().replace(/\s+/g, '') ===
          selectedArea.toLowerCase().replace(/\s+/g, '')
      );
    }

    if (orderStatus) {
      filtered = filtered.filter((row) => row.status.toLowerCase() === orderStatus.toLowerCase());
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (row) =>
          row.partnerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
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

  const orders = [
    { id: "ORD-105", customer: "R. Mahesh", location: "T. Nagar - 600017", eta: "07-Sep-2025" },
    { id: "ORD-104", customer: "S. Priya", location: "Velachery - 600042", eta: "07-Sep-2025" },
    { id: "ORD-103", customer: "K. Vignesh", location: "Anna Nagar - 600040", eta: "06-Sep-2025" },
    { id: "ORD-102", customer: "P. Kavitha", location: "T. Nagar - 600017", eta: "06-Sep-2025" },
    { id: "ORD-101", customer: "A. Suresh", location: "Velachery - 600042", eta: "06-Sep-2025" },
  ];

  const totalPartners = rows.filter(row => row.partnerName).length;
  const activePartners = rows.filter(row => row.status === 'Active').length;
  const assignedOrders = rows.filter(row => row.assignedOrders).length;
  const UnassignedOrders = rows.filter(row => row.assignedOrders === '0').length;
  const navigate = useNavigate()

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
                to="/delivery"
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#0B1215",
                  ml: 3
                }}
              >
                Delivery Partners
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
                Delivery Partners
              </Typography>

            </Breadcrumbs></>)}
          <Box sx={{ display: "flex", alignItems: "center", mr: 33,bgcolor:'#FFFFFF' }}>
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
            Delivery Partners Overview
          </Typography>)}


        <Box sx={{ flexGrow: 1, width: '100vw', ml: 3 }}>
          <Grid container spacing={6}>
            {[
              { title: "Total Partners", value: totalPartners },
              { title: "Active Partners", value: activePartners },
              { title: "Assigned Orders", value: assignedOrders },
              { title: "Unassigned Orders", value: UnassignedOrders },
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
            <Typography sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 20, color: '#212121' }}>Delivery Partners </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', }}>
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
              <Button variant="contained" onClick={() => handleOpen(undefined)} sx={{ ml: 2, bgcolor: '#FF6F00', borderRadius: 1, width: 133, height: 40, float: 'right', mr: 2, textTransform: 'none', '&:hover': { bgcolor: '#FF6F00' } }}>
                <img src={Plus} alt="Plus" />
                <Typography sx={{ ml: 1, fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, width: 76 }}>Add Partner</Typography>
              </Button>
            </Box>
          </Box>
          {showFilter && (
            <Box sx={{ bgcolor: '#E6F4FF', height: 56, display: 'flex', alignItems: 'center', px: 2, borderRadius: 2, gap: 2, mb: 2 }} >
              <img src={Date} style={{ width: 20, height: 20 }} />
              <Select value={orderViewDate} onChange={(e) => setOrderViewDate(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, width: 90, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                renderValue={(selected) => selected || 'All'}
              >

                <MenuItem value="Today">Today</MenuItem>
                <MenuItem value="Week">Week</MenuItem>
                <MenuItem value="Month">Month</MenuItem>
              </Select>
              <img src={Location} style={{ width: 20, height: 20 }} />
              <Select value={selectedArea} onChange={(e) => setSelectedArea(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                renderValue={(selected) => selected || 'All areas'}
              >

                <MenuItem value="T.nagar">T. Nagar</MenuItem>
                <MenuItem value="Adyar">Adyar</MenuItem>
                <MenuItem value="Anna Nagar">Anna Nagar</MenuItem>
              </Select>
              <Select value={orderStatus} onChange={(e) => setOrderStatus(e.target.value)} size="small" displayEmpty sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, width: 140, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }}
                renderValue={(selected) => selected || 'Status'}
              >

                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Busy">Busy</MenuItem>
                <MenuItem value="Offline">Offline</MenuItem>
              </Select>

              <TextField placeholder="Search by Partner name/Partner ID" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: 700, height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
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
                  <TableCell align='center' sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', borderRight: '1px solid #FF6F00' }}>
                    Partner ID
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', borderRight: '1px solid #FF6F00' }}>
                    Partner Name
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', borderRight: '1px solid #FF6F00' }}>
                    Contact
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', borderRight: '1px solid #FF6F00' }}>
                    Service Area
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', borderRight: '1px solid #FF6F00' }}>
                    Assigned orders
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', borderRight: '1px solid #FF6F00' }}>
                    Completed Orders
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', borderRight: '1px solid #FF6F00' }}>
                    Status
                  </TableCell>
                  <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 'auto', }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody >
                {filteredRows.map((delivery) => (
                  <TableRow key={delivery.id} >
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{delivery.id}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{delivery.partnerName}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{delivery.contact}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{formatServiceArea(delivery.serviceArea)}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{delivery.assignedOrders}</TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>{delivery.completedOrders}</TableCell>
                    <TableCell align="center">
                      <Button sx={{
                        textTransform: 'none', width: 88, height: 25, border: 1, borderRadius: 5, fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 10, color: (delivery.status === 'Active' ? '#4CAF50' : delivery.status === 'Busy' ? '#FFB03D' : delivery.status === 'Offline' ? '#F44336' : '#21212180'),
                        bgcolor: (delivery.status === 'Active' ? '#4CAF5033' : delivery.status === 'Busy' ? '#FFB03D33' : delivery.status === 'Offline' ? '#F4433633' : '#FFFFFF'),
                      }}>
                        {delivery.status}
                      </Button>
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleOpen(delivery)}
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

      <Modal open={openModal} onClose={handleClose}>
        <Box sx={{ bgcolor: '#FFFFFF', width: 'auto', maxHeight: '90%', overflowY: 'auto', borderRadius: 2, p: 3, boxShadow: 24, justifyContent: 'center', alignItems: 'center', position: 'absolute' as const, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', }}>
          {selectedDelivery ? (<>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h1" color='#212121' sx={{ fontSize: 20, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
                View Details
              </Typography>

              <img src={Close} alt="Close" onClick={() => setOpenModal(false)} style={{ cursor: 'pointer', width: 24, height: 24 }} />
            </Box>
            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Partner ID</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedDelivery.id}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}> Name</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedDelivery.partnerName}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
            </Grid>


            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Phone</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedDelivery.contact}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}> Service Area</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedDelivery.serviceArea}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
            </Grid>

            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}>Total Orders Completed</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedDelivery.completedOrders}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
              <Grid >
                <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, mb: 1 }}> Orders Assigned Today</Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={selectedDelivery.assignedOrders}
                  InputProps={{
                    readOnly: true,
                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 251.66, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                  }}
                />
              </Grid>
            </Grid>
            <Typography sx={{ mb: 1, fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, color: '#212121' }}>Status</Typography>
            <TextField
              fullWidth
              size="small"
              value={selectedDelivery.status}
              InputProps={{
                readOnly: true,
                sx: { mb: 1, bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: '100%', borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
              }}
            />
            {selectedDelivery.status === 'Offline' ? (
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                <InfoIcon sx={{ fontSize: 16, color: '#2196F3', mr: 1 }} />
                <Typography
                  sx={{
                    fontSize: 12,
                    color: '#2196F3',
                    fontFamily: 'Plus Jakarta Sans',
                    fontWeight: 500,
                  }}
                >
                  This partner doesn't have any assigned orders right now.
                </Typography>
                <Box sx={{ ml: 7 }}>
                  <Button onClick={() => navigate('/orders', { state: { area: selectedDelivery.serviceArea, pincode: selectedDelivery.pincode } })} variant="contained" color="primary" sx={{ mt: 1, textTransform: 'none', bgcolor: '#FF6F00', borderRadius: 2, width: 'auto', height: 40, fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 14, color: '#FFFFFF' }}>
                    Assign Order
                  </Button>
                </Box>
              </Box>

            ) : "Nothing"}
            {selectedDelivery.status === 'Active' ? (
              <Accordion sx={{ boxShadow: "none", border: "1px solid #ddd", borderRadius: "8px" }}>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    backgroundColor: "#fafafa",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  <Typography fontWeight={500} fontFamily={'Plus Jakarta Sans'} fontSize={12} color="#212121">Assigned Orders</Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ bgcolor: '#F3F3F3' }}>
                  <Paper sx={{ width: 'auto', height: 'auto', mb: 1 }}>
                    <TableContainer component={Paper} elevation={0} >
                      <Table size="small">
                        <TableHead>
                          <TableRow sx={{ bgcolor: '#CBBCB1', }}>
                            <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12, }}><strong>Order ID</strong></TableCell>
                            <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12 }}><strong>Customer</strong></TableCell>
                            <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12 }}><strong>Location</strong></TableCell>
                            <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12 }}><strong>ETA</strong></TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody sx={{ bgcolor: '#F3F3F3' }}>
                          {orders.map((row) => (
                            <TableRow key={row.id}>
                              <TableCell align="center" sx={{ borderRight: '1px solid #E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12, }}>{row.id}</TableCell>
                              <TableCell align="center" sx={{ borderRight: '1px solid #E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12 }}>{row.customer}</TableCell>
                              <TableCell align="center" sx={{ borderRight: '1px solid #E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12 }}>{row.location}</TableCell>
                              <TableCell align="center" sx={{ borderRight: '1px solid #E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 600, fontSize: 12 }}>{row.eta}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>

                    </TableContainer>
                  </Paper>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",





                    }}
                  >
                    <Typography sx={{ fontSize: 14, color: "#21212180", fontFamily: 'Plus Jakarta Sans', fontWeight: 400, }}>
                      Showing 1 to{" "}
                      {orders.length} of{" "}
                      {orders.length} entries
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

                    </Box>
                  </Box>
                </AccordionDetails>
              </Accordion>

            ) : 'Nothing'}
          </>



          ) : (<>
            <Typography variant="h1" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 20, color: '#212121', mb: 2 }}>Add Delivery Partner</Typography>
            <Typography variant="h2" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, color: '#212121', mb: 1 }}>Partner Name</Typography>
            <TextField placeholder="Enter full name" size="small" value={newPartner.partnerName} onChange={(e) => handleInputChange('partnerName', e.target.value)} sx={{
              mb: 1, width: 525.31, height: 40,
              "& .MuiOutlinedInput-input": {
                fontFamily: 'Plus Jakarta Sans',
                fontWeight: 400,
                fontSize: 12,
                color: '#0B121580',

              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: '#E0E0E0',
                borderRadius: 2,
              }
            }}></TextField>
            <Typography variant="h2" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, color: '#212121', mb: 1 }}>Phone Number</Typography>
            <TextField placeholder="Enter 10-digit number" size="small" value={newPartner.contact} onChange={(e) => handleInputChange('contact', e.target.value)} sx={{
              mb: 1, width: 525.31, height: 40,
              "& .MuiOutlinedInput-input": {
                fontFamily: 'Plus Jakarta Sans',
                fontWeight: 400,
                fontSize: 12,
                color: '#0B121580',

              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: '#E0E0E0',
                borderRadius: 2,
              }
            }}></TextField>
            <Typography variant="h2" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, color: '#212121', mb: 1 }}>Email (Optional) </Typography>
            <TextField placeholder="Enter your email id" size="small" value={newPartner.email} onChange={(e) => handleInputChange('email', e.target.value)} sx={{
              mb: 1, width: 525.31, height: 40,
              "& .MuiOutlinedInput-input": {
                fontFamily: 'Plus Jakarta Sans',
                fontWeight: 400,
                fontSize: 12,
                color: '#0B121580',

              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: '#E0E0E0',
                borderRadius: 2,
              }
            }}></TextField>
            <Typography variant="h2" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, color: '#212121', mb: 1 }}>Service Area (Assign multiple areas)</Typography>
            <Select value={newPartner.serviceArea} onChange={(e) => handleInputChange('serviceArea', e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 40, bgcolor: '#FFFFFF', border: 1, borderColor: '#E0E0E0', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 10, color: '#0B121580', mb: 2, width: 525.31, "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
              renderValue={(selected) => selected || "Select your area"}
            >

              <MenuItem value="T.Nagar" sx={{ fontFamily: 'Plus Jakarta Sans' }}>T. Nagar</MenuItem>
              <MenuItem value="Adyar" sx={{ fontFamily: 'Plus Jakarta Sans' }}>Adyar</MenuItem>
              <MenuItem value="Anna Nagar" sx={{ fontFamily: 'Plus Jakarta Sans' }}>Anna Nagar</MenuItem>
            </Select>
            <Box display="flex" justifyContent="space-between" >
              <Button variant="outlined" onClick={handleClose} sx={{ borderColor: '#FF6F00', color: '#FF6F00', textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, height: 40, width: 246.66, mr: 2 }}>
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleSave}
                disabled={false}
                sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, bgcolor: '#FF6F00', width: 246.66, height: 40, '&:hover': { bgcolor: '#FF6F00' } }}
              >
                Save Partner
              </Button>
            </Box>
          </>)}
        </Box>
      </Modal>

    </>
  )
}

export default Delivery
