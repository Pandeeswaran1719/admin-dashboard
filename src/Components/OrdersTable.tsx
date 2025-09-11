import { DataGrid, type GridRenderCellParams } from '@mui/x-data-grid';
import Button from '@mui/material/Button';
import { Box, FormControl, InputAdornment, MenuItem, Select, TextField, Typography } from '@mui/material';
import Eye from '../assets/Eye.svg';
import filter from '../assets/filter.svg';
import Location from '../assets/Location.svg';
import Date from '../assets/Date.svg';
import Search from '../assets/Search.svg';
import Refresh from '../assets/Refresh.svg';
import { useState } from 'react';

const columns = [
    { field: 'area', headerName: 'Pincode/Area', width: 220 },
    { field: 'totalOrders', headerName: 'Total Orders', width: 150 },
    { field: 'pending', headerName: 'Pending', width: 150 },
    { field: 'delivered', headerName: 'Delivered', width: 150 },
    { field: 'cancelled', headerName: 'Cancelled', width: 150 },
    { field: 'revenue', headerName: 'Revenue', width: 150 },
    {
        field: 'actions',
        headerName: 'Actions',
        flex: 1,
        renderCell: (_: GridRenderCellParams) => (
            <Button
                variant="outlined"
                size="small"
                sx={{
                    color: '#0B121580',
                    bgcolor: '#F5F5F5',
                    borderColor: '#EEEEEE',
                    width: 120,
                    height: 24,
                    fontFamily: 'Plus Jakarta Sans',
                    fontWeight: 400,
                    p: '4px',
                    gap: '4px',
                }}
            >
                <img src={Eye} /> View Orders
            </Button>
        ),
    },
];

const apiData = [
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

const rows = apiData.map((item, index) => ({
    id: index + 1,
    area: `${item.pincode} (${item.area})`,
    totalOrders: item.totalOrders,
    pending: item.pending,
    delivered: item.delivered,
    cancelled: item.cancelled,
    revenue: `₹${item.revenue}`,
}));

export default function OrdersTable() {
  
    const [selectedArea, setSelectedArea] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredRows, setFilteredRows] = useState(rows);

    const handleApplyFilters = () => {
        let filtered = [...rows];

        if (selectedArea) {
            filtered = filtered.filter((row) =>
                row.area.toLowerCase().includes(selectedArea.toLowerCase())
            );
        }

        if (searchTerm) {
            filtered = filtered.filter((row) =>
                row.area.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedDate === 'today') {
            filtered = filtered.slice(0, 3);
        } else if (selectedDate === 'week') {
            filtered = filtered.slice(0, 5);
        } else if (selectedDate === 'month') {
            filtered = filtered.slice(0, 8);
        }

        setFilteredRows(filtered);
    };

    return (
        <Box
            sx={{
                border: '1px solid #E0E0E0',
                borderRadius: 3,
                bgcolor: '#fff',
                p: 2,
                width: 1260,
                maxWidth: 1200,
            }}
        >
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'baseline', gap: 2 }}>
                <Typography
                    variant="h5"
                    sx={{ color: '#0B1215', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 20, mb: 3 }}
                >
                    Orders by Area
                </Typography>
                <Button sx={{ border: 1, borderColor: '#F5F5F5', textTransform: 'none' }}>
                    <img src={filter} />
                    <Typography
                        sx={{
                            ml: 1,
                            color: '#0B1215',
                            fontFamily: 'Plus Jakarta Sans',
                            fontWeight: 500,
                            fontSize: 12,
                        }}
                    >
                        Filter
                    </Typography>
                </Button>
            </Box>

            {/* Filters row */}
            <Box
                sx={{
                    bgcolor: '#F4F4F4',
                    width: 1165,
                    height: 56,
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    px: 2,
                    gap: 1.5,
                }}
            >
                <img src={Location} style={{ width: 20, height: 20 }} />
                <FormControl size="small" sx={{ width: 120, height: 32 }}>
                    <Select
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        displayEmpty
                        sx={{ fontSize: 12, bgcolor: '#fff' }}
                    >
                        <MenuItem value="">All areas</MenuItem>
                        <MenuItem value="tnagar">T. Nagar</MenuItem>
                        <MenuItem value="adyar">Adyar</MenuItem>
                        <MenuItem value="annanagar">Anna Nagar</MenuItem>
                    </Select>
                </FormControl>

                <img src={Date} style={{ width: 20, height: 20 }} />
                <FormControl size="small" sx={{ width: 90, height: 32 }}>
                    <Select
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        displayEmpty
                        sx={{ fontSize: 12, bgcolor: '#fff' }}
                    >
                        <MenuItem value="">All</MenuItem>
                        <MenuItem value="today">Today</MenuItem>
                        <MenuItem value="week">Week</MenuItem>
                        <MenuItem value="month">Month</MenuItem>
                    </Select>
                </FormControl>

                <TextField
                    placeholder="Search by Pincode/area"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    size="small"
                    sx={{
                        flex: 1,
                        '& .MuiOutlinedInput-root': { borderRadius: '8px', height: 32, fontSize: 14, bgcolor: '#fff' },
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <img src={Search} />
                            </InputAdornment>
                        ),
                    }}
                />

                <img src={Refresh} style={{ marginLeft: 8 }} />
                <Button
                    onClick={handleApplyFilters}
                    sx={{
                        borderRadius: 2,
                        ml: 1,
                        color: '#fff',
                        fontFamily: 'Plus Jakarta Sans',
                        fontWeight: 500,
                        fontSize: 12,
                        bgcolor: '#040404',
                        textTransform: 'none',
                        px: 2,
                    }}
                >
                    Apply Filters
                </Button>
            </Box>

            {/* DataGrid */}
            <Box sx={{ mt: 2 }}>
                <DataGrid
                    rows={filteredRows}
                    columns={columns}
                    pageSizeOptions={[10, 20, 50]}
                    initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
                    disableColumnMenu
                    disableColumnSelector
                    disableDensitySelector
                    autoHeight
                    sx={{
                        fontFamily: 'Plus Jakarta Sans',
                        border: 'none',
                        '& .MuiDataGrid-cell': {
                            borderBottom: '1px solid #F5F5F5',
                            color: '#0B121580',
                            bgcolor: '#FFFFFF',
                            fontWeight: 600,
                            fontSize: 12,
                            textAlign: 'center',
                        },
                        '& .MuiDataGrid-columnHeaders': {
                            backgroundColor: '#F5F5F5',
                            borderBottom: '1px solid #E9E9E9',
                            height: 45,
                            fontWeight: 700,
                            fontSize: 12,
                        },
                    }}
                />
            </Box>
        </Box>
    );
}
