import { Box, Button, Divider, InputAdornment, MenuItem, Pagination, Paper, Select, TextField, Typography, } from "@mui/material";
import filter from '../assets/filter.svg'
import { useState } from "react";
import Refresh from '../assets/Refresh.svg'
import Search from '../assets/Search.svg'
import OrderManagement from "../assets/OrderManagement.svg";
import Transaction from '../assets/Transaction.svg'
import Inventory from '../assets/Inventory.svg'
import Subscription from '../assets/Subscription.svg'
import Waitlist from '../assets/Waitlist.svg'


const NotificationPage = () => {
    const notifications = [
        { title: "Order", message: "✅Order #ORD-1123 delivered to Rahul M.", time: "8 minutes ago", icon: OrderManagement },
        { title: "Payment", message: "💰₹899 received via PhonePe (Order #ORD-1122).", time: "12 minutes ago", icon: Transaction },
        { title: "Inventory", message: "⚠️Large Box running low (5 left).", time: "1 hour ago", icon: Inventory },
        { title: "Subscription", message: "📅Sneha renewed Daily Plan A.", time: "Yesterday", icon: Subscription },
        { title: "Waitlist", message: "📍12 users notified in Anna Nagar.", time: "Yesterday",icon:Waitlist },
    ];
    const [showFilter, setShowFilter] = useState(false);
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
    const [searchTerm, setSearchTerm] = useState('');

    const handleResetFilters = () => {

        setSearchTerm('');
    }
    return (
        <>
            <Box>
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
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>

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
                                Notification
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
                        <Box sx={{ bgcolor: '#E6F4FF', height: 56, display: 'flex', alignItems: 'center', px: 2, borderRadius: 2, gap: 2, mb: 2 }} >
                            <TextField placeholder="Search by Pincode / Area" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: '90%', height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
                                InputProps={{
                                    startAdornment: (<InputAdornment position="start">
                                        <img src={Search} />
                                    </InputAdornment>),
                                }} />

                            <img src={Refresh} style={{ width: '32px', height: '32px' }} onClick={handleResetFilters} />
                            <Button sx={{ borderRadius: 2, color: '#fff', fontWeight: 500, fontSize: 12, bgcolor: '#0091FF', textTransform: 'none', px: 2, width: 125, height: 32, fontFamily: 'Plus Jakarta Sans' }} > Apply Filters </Button>
                        </Box>)}
                    {notifications.map((n, i) => (<>
                        <Box
                            key={i}
                            sx={{
                                bgcolor: "#FFFFFF",
                                p: 2,
                                display: "grid",
                                gridTemplateColumns: "40px 1fr 80px",
                                alignItems: "center",
                                columnGap: 2,
                            }}
                        >
                            {/* Column 1 - Icon */}
                            <Box>
                                <img src={n.icon} alt="icon" style={{ width: 24, height: 24 }} />
                            </Box>

                                <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Typography
                                    sx={{
                                        fontWeight: 600,
                                        fontSize: 16,
                                        fontFamily: "Plus Jakarta Sans",
                                        color: "#212121",
                                        mb: 1,
                                    }}
                                >
                                    {n.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 15,
                                        fontFamily: "Plus Jakarta Sans",
                                        color: "#212121",
                                        lineHeight: 1.3,
                                    }}
                                >
                                    {n.message}
                                </Typography>
                            </Box>

                            <Typography
                                sx={{
                                    fontSize: 13,
                                    fontFamily: "Plus Jakarta Sans",
                                    color: "#212121",
                                    textAlign: "right",
                                    width:93

                                }}
                            >
                                {n.time}
                            </Typography>
                        </Box>

                        <Divider /></>
                    ))}

                </Paper >
            </Box>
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
                    {Math.min((paginationModel.page + 1) * paginationModel.pageSize, notifications.length)} of{" "}
                    {notifications.length} entries
                </Typography>

                <Box sx={{ display: "flex", justifyContent: 'flex-end', gap: 1 }}>


                    <Pagination

                        count={Math.ceil(notifications.length / paginationModel.pageSize)}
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
};

export default NotificationPage
