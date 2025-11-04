import { useState } from "react"
import { Box, Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Button, MenuItem, Select, Pagination, OutlinedInput, Stack, Modal, Paper, TextField, InputAdornment } from "@mui/material"
import arrow_back from '../../assets/arrow_back.svg'
import filter from '../../assets/filter.svg'
import DateIcon from '../../assets/Date.svg'
import Refresh from '../../assets/Refresh.svg'
import Search from '../../assets/Search.svg'
import Eye from '../../assets/Eye.svg'
import SendIcon from '@mui/icons-material/Send'

const WaitlistUsers = () => {
    type User = {
        id: number;
        userName: string;
        emailId: string;
        phoneNumber: string;
        dateAdded: string;
        pincode: string;
        area: string;
    };
    type AreaRow = {
        pincode: string;
        area: string;
        waitlistUsers?: number;
    };
    const ordersTable = [
        { pincode: '600017', area: 'T. Nagar', waitlistUsers: 14, },
        { pincode: '600020', area: 'Adyar', waitlistUsers: 10, },
        { pincode: '600040', area: 'Anna Nagar', waitlistUsers: 12, },
        { pincode: '600028', area: 'Mylapore', waitlistUsers: 8, },
        { pincode: '600083', area: 'Velachery', waitlistUsers: 15, },
        { pincode: '600042', area: 'Nungambakkam', waitlistUsers: 7, },
        { pincode: '600050', area: 'Ambattur', waitlistUsers: 9, },
        { pincode: '600037', area: 'Guindy', waitlistUsers: 6, },
        { pincode: '600078', area: 'Perambur', waitlistUsers: 11, },
        { pincode: '600089', area: 'Medavakkam', waitlistUsers: 8, },
    ];
    const userDetails = [
        { id: 4, userName: "Ramesh S.", emailId: "ramesh.s@example.com", phoneNumber: "9876541122", dateAdded: "11 Oct 2025", pincode: "600017", area: "T. Nagar" },
        { id: 5, userName: "Anitha R.", emailId: "anitha.r@example.com", phoneNumber: "9876542233", dateAdded: "10 Oct 2025", pincode: "600020", area: "Adyar" },
        { id: 6, userName: "Vikram P.", emailId: "vikram.p@example.com", phoneNumber: "9876543344", dateAdded: "09 Oct 2025", pincode: "600040", area: "Anna Nagar" },
        { id: 7, userName: "Divya N.", emailId: "divya.n@example.com", phoneNumber: "9876544455", dateAdded: "08 Oct 2025", pincode: "600028", area: "Mylapore" },
        { id: 8, userName: "Karthik V.", emailId: "karthik.v@example.com", phoneNumber: "9876545566", dateAdded: "07 Oct 2025", pincode: "600083", area: "Velachery" },
        { id: 9, userName: "Lakshmi T.", emailId: "lakshmi.t@example.com", phoneNumber: "9876546677", dateAdded: "06 Oct 2025", pincode: "600042", area: "Nungambakkam" },
        { id: 10, userName: "Manoj K.", emailId: "manoj.k@example.com", phoneNumber: "9876547788", dateAdded: "05 Oct 2025", pincode: "600050", area: "Ambattur" },
        { id: 11, userName: "Sowmya P.", emailId: "sowmya.p@example.com", phoneNumber: "9876548899", dateAdded: "04 Oct 2025", pincode: "600037", area: "Guindy" },
        { id: 12, userName: "Raghav B.", emailId: "raghav.b@example.com", phoneNumber: "9876549900", dateAdded: "03 Oct 2025", pincode: "600078", area: "Perambur" },
        { id: 13, userName: "Nithya C.", emailId: "nithya.c@example.com", phoneNumber: "9876541011", dateAdded: "02 Oct 2025", pincode: "600089", area: "Medavakkam" }


    ];
    const [selectedArea, setSelectedArea] = useState<AreaRow | null>(null);
    const [isDetailView, setIsDetailView] = useState<boolean>(false);
    const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
    const [showFilter, setShowFilter] = useState(false);
    const [orderViewDate, setOrderViewDate] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [message, setMessage] = useState(
        "Good News! Akshayakalpa Is Now Delivering In Your Area. Tap Below To Start Your First Order Today."
    );
    const [title, setTitle] = useState("Delivery Now Available In Your Area!");
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });



    
    const [value, setValue] = useState(0);

    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);

    const handleClose = () => setOpen(false);

    const handleBack = () => {
        setIsDetailView(false);
        setSelectedArea(null);
        setFilteredUsers([]);
    };
    const handleSend = () => {
        console.log("Notification Sent ✅");
        setOpen(false);
    };

    const handleViewDetails = (row: any) => {
        const baseUser = userDetails.find((user) => user.area === row.area);

        if (!baseUser) return;

        const generatedUsers = Array.from({ length: row.waitlistUsers }, (_, i) => ({
            ...baseUser,
            id: baseUser.id * 100 + i,
            userName: `${baseUser.userName.split(" ")[0]} ${i + 1}`,
            emailId: baseUser.emailId.replace("@", `${i + 1}@`),
            dateAdded: `${new Date(Date.now() - i * 86400000).getDate()} ${new Date(Date.now() - i * 86400000).toLocaleString('en-US', { month: 'short' })} ${new Date(Date.now() - i * 86400000).getFullYear()}`
        }));

        setFilteredUsers(generatedUsers);
        setSelectedArea(row);
        setIsDetailView(true);
    };
    const handleResetFilters = () => {
        setOrderViewDate('');

        setSearchTerm('');
        setFilteredUsers([])
    }
    // const handleApplyFilters = () => {
    //     let filtered = [...ordersTable];

    //     if (searchTerm) {
    //         filtered = filtered.filter(
    //             (item) =>
    //                 item.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //                 item.pincode.toLowerCase().includes(searchTerm.toLowerCase())
    //         );
    //     }
    //     setSelectedArea(filtered);

    //     let filter = [...userDetails]
    //     if (searchTerm) {
    //         filter = filtered.filter(
    //             (item) =>
    //                 item.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //                 item.emailId.toLowerCase().includes(searchTerm.toLowerCase())
    //         )
    //     }

    //     if (orderViewDate === 'today') {
    //         filtered = filtered.slice(0, 3);
    //     } else if (orderViewDate === 'week') {
    //         filtered = filtered.slice(0, 5);
    //     } else if (orderViewDate === 'month') {
    //         filtered = filtered.slice(0, 8);
    //     }


    // };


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
                            {isDetailView && (
                                <Button
                                    onClick={handleBack}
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
                                {isDetailView
                                    ? `View Orders: ${selectedArea?.pincode} (${selectedArea?.area})`
                                    : "Waitlist Users"}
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
                        isDetailView ? (
                            <Box sx={{ bgcolor: '#E6F4FF', height: 56, display: 'flex', alignItems: 'center', px: 2, borderRadius: 2, gap: 2, mb: 2 }} >
                                <img src={DateIcon} style={{ width: 20, height: 20 }} />
                                <Select value={orderViewDate} onChange={(e) => setOrderViewDate((e.target as HTMLInputElement).value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, width: 90, color: '#0B121580', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                                    renderValue={(selected) => selected || 'All'}>

                                    <MenuItem value="Today">Today</MenuItem>
                                    <MenuItem value="Week">Week</MenuItem>
                                    <MenuItem value="Month">Month</MenuItem>
                                </Select>
                                <TextField placeholder="Search by User Name / Email" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: '90%', height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
                                    InputProps={{
                                        startAdornment: (<InputAdornment position="start">
                                            <img src={Search} />
                                        </InputAdornment>),
                                    }} />

                                <img src={Refresh} style={{ width: '32px', height: '32px' }} />
                                <Button sx={{ borderRadius: 2, color: '#fff', fontWeight: 500, fontSize: 12, bgcolor: '#0091FF', textTransform: 'none', px: 2, width: 125, height: 32, fontFamily: 'Plus Jakarta Sans' }} > Apply Filters </Button>
                            </Box>
                        ) : (
                            <Box sx={{ bgcolor: '#E6F4FF', height: 56, display: 'flex', alignItems: 'center', px: 2, borderRadius: 2, gap: 2, mb: 2 }} >
                                <TextField placeholder="Search by Pincode / Area" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: '90%', height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
                                    InputProps={{
                                        startAdornment: (<InputAdornment position="start">
                                            <img src={Search} />
                                        </InputAdornment>),
                                    }} />

                                <img src={Refresh} style={{ width: '32px', height: '32px' }} onClick={handleResetFilters} />
                                <Button sx={{ borderRadius: 2, color: '#fff', fontWeight: 500, fontSize: 12, bgcolor: '#0091FF', textTransform: 'none', px: 2, width: 125, height: 32, fontFamily: 'Plus Jakarta Sans' }} > Apply Filters </Button>
                            </Box>
                        )
                    )}




                    {!isDetailView ? (

                        <TableContainer>
                            <Table>
                                <TableHead sx={{ bgcolor: '#FFF1E6' }}>
                                    <TableRow>
                                        <TableCell align='center' sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', borderRight: '1px solid #FF6F00' }}>
                                            Pincode/Area
                                        </TableCell>
                                        <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', borderRight: '1px solid #FF6F00' }}>
                                            Waitlist Users
                                        </TableCell>
                                        <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', borderRight: '1px solid #FF6F00' }}>
                                            Actions
                                        </TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {ordersTable
                                        .filter(row => row.pincode.toLowerCase().includes(searchTerm.toLowerCase()))
                                        .map((row, index) => (
                                            <TableRow key={index}>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 500, color: '#21212180' }}>
                                                    {row.pincode} ({row.area})
                                                </TableCell>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 500, color: '#21212180' }}>
                                                    {row.waitlistUsers}
                                                </TableCell>
                                                <TableCell align="center">
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-evenly' }}>
                                                        <Button
                                                            variant="contained"
                                                            size="small"
                                                            onClick={handleOpen}
                                                            sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 500, color: '#0091FF', bgcolor: '#96D2FF', boxShadow: 'none', borderRadius: 1 }}
                                                        >
                                                            <SendIcon sx={{ fontSize: 12, mr: 1 }} /> Send Notification
                                                        </Button>
                                                        <Button
                                                            variant="contained"
                                                            size="small"
                                                            onClick={() => handleViewDetails(row)}
                                                            sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 500, color: '#805B40', bgcolor: '#CBBCB1', boxShadow: 'none', borderRadius: 1 }}
                                                        >
                                                            <img src={Eye} alt="Eye" style={{ marginRight: 5 }} /> View Details
                                                        </Button>
                                                    </Box>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                </TableBody>
                            </Table >
                        </TableContainer>
                    ) :


                        (
                            <>




                                <TableContainer>
                                    <Table>
                                        <TableHead sx={{ bgcolor: '#FFF1E6' }}>
                                            <TableRow>
                                                <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, }}>User Name</TableCell>
                                                <TableCell align="center" sx={{ fontWeight: 700, fontSize: 12, fontFamily: 'Plus Jakarta Sans', }}>Email ID</TableCell>
                                                <TableCell align="center" sx={{ fontWeight: 700, fontSize: 12, fontFamily: 'Plus Jakarta Sans', }}>Phone Number</TableCell>
                                                <TableCell align="center" sx={{ fontWeight: 700, fontSize: 12, fontFamily: 'Plus Jakarta Sans', }}>Date Added</TableCell>
                                                <TableCell align="center" sx={{ fontWeight: 700, fontSize: 12, fontFamily: 'Plus Jakarta Sans', }}>Actions</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {filteredUsers.map((user) => (
                                                <TableRow key={user.id}>
                                                    <TableCell align="center" sx={{ fontSize: 12, fontFamily: 'Plus Jakarta Sans', fontWeight: 600, color: '#21212180' }}>{user.userName}</TableCell>
                                                    <TableCell align="center" sx={{ fontSize: 12, fontFamily: 'Plus Jakarta Sans', fontWeight: 600, color: '#21212180' }}>{user.emailId}</TableCell>
                                                    <TableCell align="center" sx={{ fontSize: 12, fontFamily: 'Plus Jakarta Sans', fontWeight: 600, color: '#21212180' }}>{user.phoneNumber}</TableCell>
                                                    <TableCell align="center" sx={{ fontSize: 12, fontFamily: 'Plus Jakarta Sans', fontWeight: 600, color: '#21212180' }}>{user.dateAdded}</TableCell>
                                                    <TableCell align="center">
                                                        <Button
                                                            variant="contained"
                                                            size="small"
                                                            onClick={handleOpen}
                                                            sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 500, color: '#0091FF', bgcolor: '#96D2FF', boxShadow: 'none', borderRadius: 1 }}
                                                        >
                                                            <SendIcon sx={{ fontSize: 12, mr: 1 }} /> Send Notification
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </>

                        )}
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
                    {Math.min((paginationModel.page + 1) * paginationModel.pageSize, userDetails.length)} of{" "}
                    {userDetails.length} entries
                </Typography>

                <Box sx={{ display: "flex", justifyContent: 'flex-end', gap: 1 }}>


                    <Pagination

                        count={Math.ceil(userDetails.length / paginationModel.pageSize)}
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

            <Modal open={open} onClose={handleClose}>
                <Box sx={{ bgcolor: '#FFFFFF', width: 'auto', maxHeight: 'auto', borderRadius: 2, p: 3, boxShadow: 24, position: 'absolute' as const, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', overflowY: 'auto' }}>
                    {!selectedArea ? (
                        <Stack spacing={2}>
                            <Typography variant="h6" fontWeight={600} color="#212121" fontFamily={'Plus Jakarta Sans'} fontSize={20} mb={1}>
                                Send Notification to Waitlist Users
                            </Typography>

                            <Typography variant="body2" color="#21212180" fontWeight={400} fontSize={12} mb={3} fontFamily={'Plus Jakarta Sans'}>
                                Notify users that delivery is now available in this location. Once confirmed, all users in the <br />selected location will revieve an in-app and email notification.
                            </Typography>

                            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}>Location</Typography>
                            <TextField
                                fullWidth
                                size='small'
                                value="Koramangala,Bangalore"
                                InputProps={{
                                    readOnly: true,
                                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                                }}
                            />

                            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}>Notification Title</Typography>
                            <TextField
                                fullWidth
                                size='small'
                                value={title}
                                InputProps={{
                                    readOnly: true,
                                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                                }}
                            />

                            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}>Message Body</Typography>
                            <TextField
                                fullWidth
                                multiline
                                rows={5}
                                value={message}
                                InputProps={{
                                    readOnly: true,
                                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 100, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                                }}
                            />
                        </Stack>
                    ) : (
                        <Stack spacing={2}>
                            <Typography variant="h6" fontWeight={600} color="#212121" fontFamily={'Plus Jakarta Sans'} fontSize={20} mb={1}>
                                Send Notification
                            </Typography>

                            <Typography variant="body2" color="#21212180" fontWeight={400} fontSize={12} mb={1} fontFamily={'Plus Jakarta Sans'}>
                                Notify users that delivery is now available in this location. Once confirmed, all users in the <br />selected location will revieve an in-app and email notification.
                            </Typography>

                            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}>User Name </Typography>
                            <TextField
                                fullWidth
                                size='small'
                                value={filteredUsers[0]?.userName || ''}
                                InputProps={{
                                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                                }}
                            />
                            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}>Email </Typography>
                            <TextField
                                fullWidth
                                size='small'
                                value={filteredUsers[0]?.emailId}
                                InputProps={{
                                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                                }}
                            />
                            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}>Notification Title</Typography>
                            <TextField
                                fullWidth
                                size='small'
                                value={title}
                                InputProps={{
                                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 40, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                                }}
                            />

                            <Typography sx={{ color: '#212121', fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600 }}>Message Body</Typography>
                            <TextField
                                fullWidth
                                multiline
                                rows={5}
                                value={message}
                                InputProps={{
                                    sx: { bgcolor: '#F3F3F3', borderRadius: 2, fontSize: 12, height: 100, width: 525.31, borderColor: '#E0E0E0', fontFamily: 'Plus Jakarta Sans', color: '#212121', fontWeight: 500 },
                                }}
                            />
                        </Stack>
                    )}

                    <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
                        <Button variant="outlined" onClick={handleClose} sx={{ borderColor: '#FF6F00', color: '#FF6F00', textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, height: 40, width: 246.66 }}>
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleSend}
                            disabled={false}
                            sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, bgcolor: '#FF6F00', width: 246.66, height: 40, '&:hover': { bgcolor: '#FF6F00' } }}
                        >
                            Send Notification
                        </Button>
                    </Stack>
                </Box>
            </Modal >

        </>
    )
}

export default WaitlistUsers
