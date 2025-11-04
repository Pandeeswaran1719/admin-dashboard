import Button from '@mui/material/Button';
import Pagination from '@mui/material/Pagination';
import {
    Box,

    InputAdornment,
    MenuItem,
    Modal,
    OutlinedInput,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from '@mui/material';
import Eye from '../assets/Eye.svg';
import filter from '../assets/filter.svg';
import Location from '../assets/Location.svg';
import Date from '../assets/Date.svg';
import Search from '../assets/Search.svg';
import Refresh from '../assets/Refresh.svg';
import { useEffect, useState } from 'react';
import arrow_back from '../assets/arrow_back.svg';
import { useLocation } from 'react-router-dom';
import { useApp } from './Context';
const rows = [
    { pincode: '600017', area: 'T. Nagar', totalOrders: 92, pending: 14, delivered: 74, cancelled: 4, revenue: 45800 },
    { pincode: '600020', area: 'Adyar', totalOrders: 76, pending: 10, delivered: 62, cancelled: 4, revenue: 39200 },
    { pincode: '600040', area: 'Anna Nagar', totalOrders: 88, pending: 12, delivered: 70, cancelled: 6, revenue: 44000 },
    { pincode: '600028', area: 'Mylapore', totalOrders: 64, pending: 8, delivered: 52, cancelled: 4, revenue: 31500 },
    { pincode: '600083', area: 'Velachery', totalOrders: 105, pending: 15, delivered: 85, cancelled: 5, revenue: 52000 },
    { pincode: '600042', area: 'Nungambakkam', totalOrders: 58, pending: 7, delivered: 47, cancelled: 4, revenue: 29100 },
    { pincode: '600050', area: 'Ambattur', totalOrders: 72, pending: 9, delivered: 58, cancelled: 5, revenue: 36800 },
    { pincode: '600037', area: 'Guindy', totalOrders: 63, pending: 6, delivered: 54, cancelled: 3, revenue: 31200 },
    { pincode: '600078', area: 'Perambur', totalOrders: 80, pending: 11, delivered: 65, cancelled: 4, revenue: 40500 },
    { pincode: '600089', area: 'Medavakkam', totalOrders: 70, pending: 8, delivered: 57, cancelled: 5, revenue: 35600 },
];
export default function OrdersTable() {
    const {orders,setOrders} =useApp()
    const location = useLocation();
    const areaState = location.state as { area: string; pincode: string } | undefined;
    const [isOrderView, setIsOrderView] = useState(areaState ? true : false);
    const [selectedAreaOrders, setSelectedAreaOrders] = useState(areaState || null);
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const [openModal, setOpenModal] = useState(false);
    const [selectedPartner, setSelectedPartner] = useState('');
    const [showFilter, setShowFilter] = useState(false)
    const [selectedArea, setSelectedArea] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredRows, setFilteredRows] = useState<typeof rows | typeof orderDetails>(rows);
    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10,
    });
    const [orderViewDate, setOrderViewDate] = useState('');
    const [orderStatus, setOrderStatus] = useState('');
    const [orderPartner, setOrderPartner] = useState('');

    const [orderDetails, setOrderDetails] = useState([
        { id: 1, date: '10-Sept-25', orderId: 'ORD-1001', customer: 'John Doe', items: 'Burger', qty: 2, amount: '₹450', status: 'Delivered', partner: 'Siva' },
        { id: 2, date: '10-Sept-25', orderId: 'ORD-1012', customer: 'Jane Smith', items: 'Pizza', qty: 1, amount: '₹300', status: 'Pending', partner: 'Dinesh' },
        { id: 3, date: '11-Sept-25', orderId: 'ORD-1023', customer: 'Raj', items: 'Sandwich', qty: 3, amount: '₹500', status: 'Cancelled', partner: 'Mari' },
        { id: 4, date: '11-Sept-25', orderId: 'ORD-1034', customer: 'Karthik', items: 'Pasta', qty: 2, amount: '₹400', status: 'Delivered', partner: 'Arun' },
        { id: 5, date: '12-Sept-25', orderId: 'ORD-1045', customer: 'Meena', items: 'Fried Rice', qty: 1, amount: '₹220', status: 'Pending', partner: '--' },
        { id: 6, date: '12-Sept-25', orderId: 'ORD-1056', customer: 'Vijay', items: 'Noodles', qty: 2, amount: '₹350', status: 'Delivered', partner: 'Dinesh' },
        { id: 7, date: '13-Sept-25', orderId: 'ORD-1067', customer: 'Divya', items: 'Biryani', qty: 3, amount: '₹600', status: 'Cancelled', partner: 'Mari' },
        { id: 8, date: '13-Sept-25', orderId: 'ORD-1078', customer: 'Praveen', items: 'Sandwich', qty: 1, amount: '₹180', status: 'Delivered', partner: 'Arun' },
        { id: 9, date: '14-Sept-25', orderId: 'ORD-1089', customer: 'Lakshmi', items: 'Burger', qty: 2, amount: '₹360', status: 'Pending', partner: 'Siva' },
        { id: 10, date: '14-Sept-25', orderId: 'ORD-1090', customer: 'Nithya', items: 'Pizza', qty: 1, amount: '₹290', status: 'Delivered', partner: 'Dinesh' },
    ]);
    useEffect(() => {
        if (areaState) {
            const filtered = orderDetails.filter(order =>
                order.customer.toLowerCase().includes('')
            );
            setFilteredRows(filtered);
        }
    }, [areaState, orderDetails]);
    const handleOpen = () => setOpenModal(true);
    const handleClose = () => {
        setSelectedPartner('');
        setSelectedOrderId(null);
        setOpenModal(false);
    };
    const handleAssignPartner = () => {
        if (!selectedOrderId || !selectedPartner) return;

        setOrderDetails(prev => {
            const updated = prev.map(order =>
                order.id === selectedOrderId ? { ...order, partner: selectedPartner } : order
            );
            setFilteredRows(updated);
            return updated;
        });
        handleClose();
    };
    const handleResetFilters = () => {
        setSelectedArea('');
        setSelectedDate('');
        setSearchTerm('');
        setFilteredRows(rows);
        setOrderViewDate('');
        setOrderStatus('');
        setOrderPartner('');
    };
    const handleApplyFilters = () => {
        if (isOrderView) {

            let filtered = [...orderDetails];

            if (orderViewDate.toLowerCase() === 'today') {
                filtered = filtered.slice(0, 3);
            } else if (orderViewDate.toLowerCase() === 'week') {
                filtered = filtered.slice(0, 5);
            } else if (orderViewDate.toLowerCase() === 'month') {
                filtered = filtered.slice(0, 8);
            }

            if (orderStatus) {
                filtered = filtered.filter(
                    (row) => row.status.toLowerCase() === orderStatus.toLowerCase()
                );
            }

            if (orderPartner) {
                filtered = filtered.filter(
                    (row) => row.partner.toLowerCase() === orderPartner.toLowerCase()
                );
            }

            if (searchTerm) {
                filtered = filtered.filter(
                    (row) =>
                        row.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        row.orderId.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            setFilteredRows(filtered);
        } else {
            let filtered = [...rows];
            if (selectedArea) {
                filtered = filtered.filter(
                    (row) =>
                        row.area.toLowerCase().replace(/\s+/g, '') ===
                        selectedArea.toLowerCase().replace(/\s+/g, '')
                );
            }
            if (searchTerm) {
                filtered = filtered.filter(
                    (row) =>
                        row.pincode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        row.area.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }
            if (selectedDate.toLowerCase() === 'today') filtered = filtered.slice(0, 3);
            else if (selectedDate.toLowerCase() === 'week') filtered = filtered.slice(0, 5);
            else if (selectedDate.toLowerCase() === 'month') filtered = filtered.slice(0, 8);
            setFilteredRows(filtered);
        }
    };
    return (
        <>
            <Box sx={{ border: '1px solid #E0E0E0', borderRadius: 3, bgcolor: '#fff', p: 2, width: 1220, }}>
                {/* Header */}
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                        {isOrderView && (
                            <Button
                                onClick={() => {
                                    setIsOrderView(false);
                                    setSelectedAreaOrders(null);
                                    setFilteredRows(rows)
                                }}
                                sx={{
                                    fontFamily: 'Plus Jakarta Sans',
                                    textTransform: 'none',
                                    fontSize: 12,
                                    fontWeight: 500,
                                    bgcolor: '#FFFFFF',
                                    color: '#0B1215',
                                    border: 1,
                                    borderColor: '#00000033',
                                    borderRadius: 2,
                                    width: 58,
                                    height: 30,
                                }}
                            >
                                <img src={arrow_back} /> Back
                            </Button>
                        )}
                        <Typography
                            variant="h5"
                            sx={{
                                fontSize: 20,
                                fontWeight: 600,
                                fontFamily: 'Plus Jakarta Sans',
                                mb: 3,
                                color: '#0B1215',
                            }}
                        >
                            {isOrderView
                                ? `Orders in ${selectedAreaOrders?.pincode} (${selectedAreaOrders?.area})`
                                : 'Orders by Area'}
                        </Typography>
                    </Box>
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
                    <Box sx={{ bgcolor: '#E6F4FF', height: 56, display: 'flex', alignItems: 'center', px: 2, borderRadius: 2, gap: 2 }} >
                        {isOrderView ? (<> <img src={Date} style={{ width: 20, height: 20 }} />
                            <Select value={orderViewDate} onChange={(e) => setOrderViewDate(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, width: 90, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                                renderValue={(selected) => selected || 'All'}>
                                <MenuItem value="Today">Today</MenuItem>
                                <MenuItem value="Week">Week</MenuItem>
                                <MenuItem value="Month">Month</MenuItem>
                            </Select>
                            <Select value={orderStatus} onChange={(e) => setOrderStatus(e.target.value)} size="small" displayEmpty sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, width: 140, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }}
                                renderValue={(selected) => selected || 'Status'}>
                                <MenuItem value="Pending">Pending</MenuItem>
                                <MenuItem value="Assigned">Assigned</MenuItem>
                                <MenuItem value="Packed">Packed</MenuItem>
                                <MenuItem value="Out for delivery">Out For Delivery</MenuItem>
                                <MenuItem value="Delivered">Delivered</MenuItem>
                                <MenuItem value="Cancelled">Cancelled</MenuItem>
                            </Select>
                            <Select value={orderPartner} onChange={(e) => setOrderPartner(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                                renderValue={(selected) => selected || 'Choose Partners'}>
                                <MenuItem value="Siva">Siva</MenuItem>
                                <MenuItem value="Dinesh">Dinesh</MenuItem>
                                <MenuItem value="Mari">Mari</MenuItem>
                            </Select>
                            <TextField placeholder="Search by Customer Name/Order ID" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: 700, height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
                                InputProps={{
                                    startAdornment: (<InputAdornment position="start">
                                        <img src={Search} />
                                    </InputAdornment>),
                                }} /> </>) :
                            (<> <img src={Location} style={{ width: 20, height: 20 }} />
                                <Select value={selectedArea} onChange={(e) => setSelectedArea(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                                    renderValue={(selected) =>
                                        selected || 'All areas'
                                    }
                                >
                                    <MenuItem value="T.Nagar">T. Nagar</MenuItem>
                                    <MenuItem value="Adyar">Adyar</MenuItem>
                                    <MenuItem value="Anna Nagar">Anna Nagar</MenuItem>
                                </Select>
                                <img src={Date} style={{ width: 20, height: 20, marginLeft: 8 }} />
                                <Select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                                    renderValue={(selected) => selected || 'Select date'}
                                >
                                    <MenuItem value="Today">Today</MenuItem>
                                    <MenuItem value="Week">Week</MenuItem>
                                    <MenuItem value="Month">Month</MenuItem>
                                </Select>
                                <TextField placeholder="Search by Pincode/Area" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 2, bgcolor: '#FFFFFF', borderRadius: 2, width: 700, height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }} InputProps={{
                                    startAdornment: (<InputAdornment position="start"> <img src={Search} />
                                    </InputAdornment>),
                                }} /> </>)}
                        <img src={Refresh} style={{ width: '32px', height: '32px' }} onClick={handleResetFilters} />
                        <Button onClick={handleApplyFilters} sx={{ borderRadius: 2, color: '#fff', fontWeight: 500, fontSize: 12, bgcolor: '#0091FF', textTransform: 'none', px: 2, width: 125, height: 32, fontFamily: 'Plus Jakarta Sans' }} > Apply Filters </Button>
                    </Box>)}
                <Paper sx={{ mt: 3 }}>
                    <TableContainer sx={{ borderRadius: 2, border: '1px solid #E0E0E0' }}>
                        <Table>
                            <TableHead sx={{ bgcolor: '#FFF1E6', }}>
                                <TableRow>
                                    {isOrderView ? (
                                        <>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Order Date</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Order ID</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Customer Name</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Items</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Qty</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Amount</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Status</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Partner Assigned</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Actions</TableCell>
                                        </>
                                    ) : (
                                        <>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Pincode/Area</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Total Orders</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Pending</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Delivered</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Cancelled</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Revenue</TableCell>
                                            <TableCell align="center" sx={{ width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 700, color: '#000000' }}>Actions</TableCell>
                                        </>
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredRows.map((row: any) => (
                                    <TableRow key={row.id || row.pincode}>
                                        {isOrderView ? (
                                            <>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.date}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.orderId}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.customer}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.items}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.qty}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.amount}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.status}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.partner}</TableCell>
                                                <TableCell align="center">
                                                    {row.partner === "" || row.partner === "--" ? (
                                                        <Button
                                                            onClick={() => { setSelectedOrderId(row.id); handleOpen(); }}
                                                            sx={{ width: 135, height: 'auto', border: 1, borderRadius: 2, borderColor: '#805B40', color: '#805B40', textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}
                                                        >
                                                            Assign Partner
                                                        </Button>
                                                    ) : (
                                                        <Select
                                                            value={row.tempStatus || ""}
                                                            onChange={(e) => {
                                                                const newStatus = e.target.value;
                                                                setOrderDetails((prev) =>
                                                                    prev.map((r) =>
                                                                        r.id === row.id ? { ...r, tempStatus: newStatus, status: newStatus } : r
                                                                    )
                                                                );
                                                                setFilteredRows((prev) => {
                                                                    if (Array.isArray(prev) && prev.length > 0 && "id" in prev[0]) {
                                                                        return (prev as typeof orderDetails).map((r) =>
                                                                            r.id === row.id ? { ...r, tempStatus: newStatus, status: newStatus } : r
                                                                        );
                                                                    }
                                                                    return prev;
                                                                });
                                                            }}
                                                            size="small"
                                                            displayEmpty
                                                            input={
                                                                <OutlinedInput
                                                                    sx={{
                                                                        width: 'auto',
                                                                        height: 'auto',
                                                                        bgcolor: "#FFFFFF",
                                                                        borderRadius: 2,
                                                                        fontFamily: "Plus Jakarta Sans",
                                                                        fontWeight: 400,
                                                                        fontSize: 12,
                                                                        color: "#0B121580",
                                                                        "& fieldset": {
                                                                            border: "1px solid #805B40",
                                                                        },
                                                                        "&:hover fieldset": {
                                                                            border: "1px solid #805B40",
                                                                        },
                                                                        "&.Mui-focused fieldset": {
                                                                            border: "2px solid #805B40",
                                                                        },
                                                                    }}
                                                                />
                                                            }
                                                            renderValue={(selected) =>
                                                                selected || (
                                                                    <Typography
                                                                        sx={{
                                                                            color: "#805B40",
                                                                            textTransform: "none",
                                                                            fontFamily: "Plus Jakarta Sans",
                                                                            fontSize: 12,
                                                                            fontWeight: 600,
                                                                        }}
                                                                    >
                                                                        Update Status
                                                                    </Typography>
                                                                )
                                                            }
                                                        >
                                                            <MenuItem value="Pending">Pending</MenuItem>
                                                            <MenuItem value="Delivered">Delivered</MenuItem>
                                                            <MenuItem value="Cancelled">Cancelled</MenuItem>
                                                        </Select>

                                                    )}

                                                </TableCell>
                                            </>
                                        ) : (
                                            <>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.pincode} ({row.area})</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.totalOrders}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.pending}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.delivered}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.cancelled}</TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 12, color: '#21212180' }}>{row.revenue}</TableCell>
                                                <TableCell align="center">
                                                    <Button
                                                        variant="outlined"
                                                        size="small"
                                                        onClick={() => {
                                                            setIsOrderView(true);
                                                            setSelectedAreaOrders({ pincode: row.pincode, area: row.area });
                                                            setFilteredRows(orderDetails);
                                                        }}
                                                        sx={{
                                                            color: '#805B40',
                                                            bgcolor: '#CBBCB1',
                                                            borderColor: '#FFFFFF',
                                                            width: 'auto',
                                                            height: 24,
                                                            fontFamily: 'Plus Jakarta Sans',
                                                            fontWeight: 400,
                                                            p: '4px',
                                                            gap: '4px',
                                                            textTransform: 'none',
                                                        }}
                                                    >
                                                        <img src={Eye} alt="view" style={{ color: '#805B40' }} /> View Orders
                                                    </Button>
                                                </TableCell>
                                            </>
                                        )}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
                <Modal open={openModal} onClose={handleClose}>
                    <Box sx={{ bgcolor: '#FFFFFF', width: 'auto', height: 'auto', borderRadius: 2, p: 3, boxShadow: 24, position: 'absolute' as const, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', }}>
                        <Typography variant="h2" mb={2} color='#212121' sx={{ fontSize: 18, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
                            Assign Delivery Partner
                        </Typography>
                        <Typography variant="h6" mb={1} color='#21212180' sx={{ fontSize: 14, fontWeight: 400, fontFamily: 'Plus Jakarta Sans' }}>
                            Select an available delivery partner to assign this order
                        </Typography>
                        <Typography variant="h6" mb={2} color='#212121' sx={{ fontSize: 14, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
                            Choose Partner
                        </Typography>
                        <Select
                            fullWidth
                            value={selectedPartner}
                            onChange={(e) => setSelectedPartner(e.target.value)}
                            displayEmpty
                            sx={{ width: 525.31, mb: 3, color: '#21212180', fontSize: 14, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, height: 40, borderRadius: 2, "& fieldset": { borderColor: '#E0E0E0' }, "&:hover fieldset": { borderColor: '#E0E0E0' }, "&.Mui-focused fieldset": { borderColor: '#0057B8' } }}
                            renderValue={(selected) => selected || 'Choose Partner'}
                        >
                            <MenuItem value="Siva">Siva</MenuItem>
                            <MenuItem value="Dinesh">Dinesh</MenuItem>
                            <MenuItem value="Mari">Mari</MenuItem>
                            <MenuItem value="Arun">Arun</MenuItem>
                        </Select>
                        <Box display="flex" justifyContent="space-between" >
                            <Button variant="outlined" onClick={handleClose} sx={{ borderColor: '#FF6F00', color: '#FF6F00', textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, height: 40, width: 246.66 }}>
                                Cancel
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleAssignPartner}
                                disabled={!selectedPartner}
                                sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, bgcolor: '#FF6F00', width: 246.66, height: 40, '&:hover': { bgcolor: '#FF6F00' } }}
                            >
                                Assign Partner
                            </Button>
                        </Box>
                    </Box>
                </Modal>
            </Box >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    py: 2,
                    mr: 33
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
        </>
    );
}