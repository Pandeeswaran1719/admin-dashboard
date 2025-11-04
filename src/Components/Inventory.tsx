import { Box, Breadcrumbs, Card, CardContent, Grid, Typography, Link, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Select, MenuItem, OutlinedInput, TextField, InputAdornment, Pagination, Modal, } from "@mui/material"
import Avatar from '../assets/Avatar.svg'
import { Link as RouterLink } from "react-router-dom"
import { useState, type ChangeEvent } from "react";
import filter from '../assets/filter.svg'
import Date from '../assets/Date.svg'
import Search from '../assets/Search.svg'
import Refresh from '../assets/Refresh.svg'
import Plus from '../assets/Plus.svg'
import Edit from '../assets/Edit.svg'
import NotificationBell from "./NotificationBell";
import NotificationPage from "./NotificationPage";
import { useApp } from "./Context";

interface Product {
  id: number;
  productName: string;
  skuId: string;
  currentStock: number;
  reservedStock: number;
  status: string;
  lastUpdated: string;
}
const Inventory = () => {

  const apiData = [
    { productName: 'Small Box', skuId: 'SBX001', currentStock: 120, reservedStock: 20, status: "In Stock", lastUpdated: "19 -09 - 2025" },
    { productName: 'Medium Box', skuId: 'MBX001', currentStock: 15, reservedStock: 5, status: "Low Stock", lastUpdated: "18 -09 - 2025" },
    { productName: 'Large Box', skuId: 'LBX001', currentStock: 0, reservedStock: 0, status: "Out of Stock", lastUpdated: "17 -09 - 2025" },
    { productName: 'Small Box', skuId: 'SBX002', currentStock: 1, reservedStock: 3, status: 'In Stock', lastUpdated: '16-09-2025' },
    { productName: 'Medium Box', skuId: 'MBX002', currentStock: 19, reservedStock: 33, status: "Low Stock", lastUpdated: "15 -09 - 2025" },
    { productName: 'Large Box', skuId: 'LBX002', currentStock: 63, reservedStock: 85, status: "Out of Stock", lastUpdated: "14 -09 - 2025" },
    { productName: 'Small Box', skuId: 'SBX003', currentStock: 85, reservedStock: 94, status: "In Stock", lastUpdated: "13 -09 - 2025" },
    { productName: 'Medium Box', skuId: 'MBX003', currentStock: 79, reservedStock: 97, status: "Low Stock", lastUpdated: "12 -09 - 2025" },
    { productName: 'Large Box', skuId: 'LBX003', currentStock: 91, reservedStock: 21, status: "Out of Stock", lastUpdated: "11 -09 - 2025" },
    { productName: 'Small Box', skuId: 'SBX004', currentStock: 48, reservedStock: 48, status: "In Stock", lastUpdated: "10 -09 - 2025" },


  ];

  const rows: Product[] = apiData.map((item, index) => ({
    id: index + 1,
    productName: item.productName,
    skuId: item.skuId,
    currentStock: item.currentStock,
    reservedStock: item.reservedStock,
    status: item.status,
    lastUpdated: item.lastUpdated,
  }));
  const { inventory, setInventory } = useApp();
  console.log("Inventory =", inventory);

  const [showFilter, setShowFilter] = useState(false);
  const [orderStatus, setOrderStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [filteredRows, setFilteredRows] = useState<Product[]>(rows);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    skuId: "",
    initialStock: "",
    status: "In Stock",

  });
  const [currentEditId, setCurrentEditId] = useState<number | null>(null);
  const [successPopupOpen, setSuccessPopupOpen] = useState(false);
  const [showNotificationPage, setShowNotificationPage] = useState(false);

  const handleEdit = (row: Product) => {
    setFormData({
      productName: row.productName,
      description: "",
      skuId: row.skuId,
      initialStock: row.currentStock.toString(),
      status: row.status,
    });

    setCurrentEditId(row.id);
    setOpenModal(true);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleResetFilters = () => {

    setSelectedDate('');
    setSearchTerm('');
    setFilteredRows(rows);
    setOrderStatus('');

  };
  const handleOpen = () => {

    const lastProduct = filteredRows[0];
    setFormData({
      productName: "",
      description: "",
      skuId: lastProduct ? lastProduct.skuId : "",
      initialStock: "",
      status: lastProduct ? lastProduct.status : "In Stock ",
    });

    setCurrentEditId(null);
    setOpenModal(true);
  };

  const handleClose = () => {

    setOpenModal(false);
  };
  const handleSave = () => {
    if (!formData.productName || !formData.description || !formData.initialStock) {
      alert("Please fill all required fields!");
      return;
    }

    const updatedProduct: Product = {
      id: currentEditId ?? filteredRows.length + 1,
      productName: formData.productName,
      skuId: formData.skuId,
      currentStock: Number(formData.initialStock),
      reservedStock: 0,
      status: formData.status,
      lastUpdated: "19-09-2025"
    };

    if (currentEditId !== null) {

      setFilteredRows(filteredRows.map(row => row.id === currentEditId ? updatedProduct : row));
    } else {

      setFilteredRows([updatedProduct, ...filteredRows]);
    }

    setOpenModal(false);
    setFormData({ productName: "", description: "", skuId: "", initialStock: "", status: "In Stock" });
    setCurrentEditId(null);
    setSuccessPopupOpen(true);
  };


  const handleApplyFilters = () => {
    let filtered = [...filteredRows];


    if (orderStatus) {
      filtered = filtered.filter((row) => row.status.toLowerCase() === orderStatus.toLowerCase());
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (row) =>
          row.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.skuId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDate.toLowerCase() === 'today') {
      filtered = filtered.slice(0, 3);
    } else if (selectedDate.toLowerCase() === 'week') {
      filtered = filtered.slice(0, 5);
    } else if (selectedDate.toLowerCase() === 'month') {
      filtered = filtered.slice(0, 8);
    }

    setFilteredRows(filtered);
  };
  const statusColors = {
    "In Stock": "#2196F3",
    "Low Stock": "#FFB03D",
    "Out of Stock": "#F44336"
  };
  const bgColors = {
    "In Stock": "#2196F333",
    "Low Stock": "#FFB03D33",
    "Out of Stock": "#FFB03D"
  };
  const totalStock = filteredRows.reduce((acc, row) => acc + row.currentStock, 0);
  const reservedStock = filteredRows.reduce((acc, row) => acc + row.reservedStock, 0);
  const lowStockAlerts = filteredRows.filter(row => row.status === "Low Stock").length;
  const outOfStock = filteredRows.filter(row => row.status === "Out of Stock").length;

  return (
    <>
      <Box sx={{ width: '100vw' }}>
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
                Inventory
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
                Inventory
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
            Inventory Overview
          </Typography>)}


        <Box sx={{ flexGrow: 1, width: '100vw', ml: 3 }}>
          <Grid container spacing={6}>
            {[
              { title: "Total Stock", value: totalStock },
              { title: "Reserved Stock", value: reservedStock },
              { title: "Low Stock Alerts", value: lowStockAlerts },
              { title: "Out of Stock ", value: outOfStock },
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
        <Grid sx={{ ml: 3, mt: 4, bgcolor: '#FFFFFF', pb: 2, borderRadius: 2, color: '#0B1215', width: 1260 }}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, }}>
            <Typography variant="h5"
              sx={{
                fontSize: 20,
                fontWeight: 600,
                fontFamily: 'Plus Jakarta Sans',
                mb: 3,
                color: '#0B1215',
                px: 2,
              }}>
              Inventory Management
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, ml: 'auto', px: 2, py: 2 }}>
              <Button
                sx={{
                  border: 1,
                  bgcolor: '#FFFFFF',
                  borderRadius: 1,
                  borderColor: '#E0E0E0',
                  textTransform: 'none',
                  width: 79, height: 40,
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
              <Button onClick={() => setInventory([...inventory, { name: 'Apple', qty: 2 }])}>Hi</Button>

              <Button variant="contained" onClick={handleOpen} sx={{ bgcolor: '#FF6F00', borderRadius: 1, width: 133, height: 40, float: 'right', mr: 2, textTransform: 'none', '&:hover': { bgcolor: '#FF6F00' } }}>
                <img src={Plus} alt="Plus" />
                <Typography sx={{ ml: 1, fontFamily: 'Plus Jakarta Sans', fontSize: 12, fontWeight: 600, width: 76 }}>Add Product</Typography>
              </Button>
            </Box>
          </Box>
          {showFilter && (
            <Box sx={{ bgcolor: '#E6F4FF', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'stretch', px: 2, borderRadius: 2, gap: 2, width: 1190, ml: 2 }} >
              <img src={Date} style={{ width: 20, height: 20 }} />
              <Select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} size="small" displayEmpty input={<OutlinedInput sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', width: 90, "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }} />}
                renderValue={(selected) => {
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
              <Select value={orderStatus} onChange={(e) => setOrderStatus(e.target.value)} size="small" displayEmpty sx={{ height: 32, bgcolor: '#FFFFFF', borderRadius: 2, fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#0B121580', width: 140, "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none", }, "&.Mui-focused fieldset": { border: "none", }, }}
                renderValue={(selected) => {
                  if (!selected) {
                    return <span style={{ color: '#0B121580' }}>Status</span>;
                  }
                  return selected;
                }}
              >
                <MenuItem value="In Stock">In Stock</MenuItem>
                <MenuItem value="Low Stock">Low stock</MenuItem>
                <MenuItem value="Out of stock">Out of stock</MenuItem>

              </Select>

              <TextField placeholder="Search by Product Name/SKU" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" sx={{ ml: 1, bgcolor: '#FFFFFF', borderRadius: 2, width: 734, height: 32, justifyContent: 'center', "& .MuiOutlinedInput-root": { fontWeight: 400, fontFamily: 'Plus Jakarta Sans', fontSize: 12, color: '#212121', "& fieldset": { border: "none", }, "&:hover fieldset": { border: "none" }, "&.Mui-focused fieldset": { border: "none", }, }, }}
                InputProps={{
                  startAdornment: (<InputAdornment position="start">
                    <img src={Search} />
                  </InputAdornment>),
                }} />

              <img src={Refresh} style={{ marginLeft: 12, width: '32px', height: '32px' }} onClick={handleResetFilters} />
              <Button onClick={handleApplyFilters} sx={{ fontFamily: 'Plus Jakarta Sans', borderRadius: 2, color: '#fff', fontWeight: 500, fontSize: 12, bgcolor: '#0091FF', textTransform: 'none', width: 100, height: 32, ml: 1 }} > Apply Filters </Button>
            </Box>)}

          <Paper
            sx={{
              width: 1210,
              overflow: 'hidden',
              bgcolor: '#FFFFFF',

              borderRadius: 2,
              mt: 3,
              ml: 3,

            }}
          >
            <TableContainer sx={{ width: '100%' }} >
              <Table  >
                <TableHead sx={{ bgcolor: '#FFF1E6', }}>
                  <TableRow>
                    <TableCell align='center' sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 226, borderRight: '1px solid #FF6F00' }}>
                      Product Name
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 152.67, borderRight: '1px solid #FF6F00' }}>
                      SKU/ID
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 152.67, borderRight: '1px solid #FF6F00' }}>
                      Current Stock
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 152.67, borderRight: '1px solid #FF6F00' }}>
                      Reserved Stock
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 152.67, borderRight: '1px solid #FF6F00' }}>
                      Status
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 152.67, borderRight: '1px solid #FF6F00' }}>
                      Last Updated
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, fontSize: 12, color: '#212121', width: 152.67, }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody >
                  {filteredRows.map((row) => (
                    <TableRow hover>
                      <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180', }}>
                        {row.productName}
                      </TableCell>
                      <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>
                        {row.skuId}
                      </TableCell>
                      <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>
                        {row.currentStock}
                      </TableCell>
                      <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>
                        {row.reservedStock}
                      </TableCell>
                      <TableCell align="center" >
                        <Button sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 500, fontSize: 13, color: statusColors[row.status as keyof typeof statusColors], border: 1, borderRadius: 5, bgcolor: bgColors[row.status as keyof typeof statusColors], width: 106, height: 25, py: 2 }}>
                          {row.status}
                        </Button>
                      </TableCell>
                      <TableCell align="center" sx={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 400, fontSize: 12, color: '#21212180' }}>
                        {row.lastUpdated}
                      </TableCell>
                      <TableCell align="center">
                        <Button variant="outlined" onClick={() => handleEdit(row)} sx={{ textTransform: 'none', borderRadius: 1, borderColor: '#CBBCB1', color: '#805B40', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, fontSize: 12, height: 24, width: 60, bgcolor: '#CBBCB1' }} >
                          <img src={Edit} alt="Edit" /> Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Box >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          px: 2,
          py: 2,
          mr: 2,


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
      <Modal open={openModal} onClose={handleClose}>
        <Box sx={{ bgcolor: '#FFFFFF', width: 573.31, height: 620, borderRadius: 2, p: 3, boxShadow: 24, position: 'absolute' as const, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', }}>
          <Typography variant="h1" mb={3} color='#212121' sx={{ fontSize: 20, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
            {currentEditId !== null ? "Edit Product" : "Add New Product"}
          </Typography>
          <Typography variant="h2" mb={2} color='#212121' sx={{ fontSize: 16, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
            Product Name
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Enter Product Name"
            onChange={handleChange}
            name="productName"
            value={formData.productName}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-input": {
                fontFamily: 'Plus Jakarta Sans',
                fontWeight: 400,
                fontSize: 14,
                color: '#0B121580',
                height: 20
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: '#E0E0E0',
                borderRadius: 2,
              }
            }}          >
          </TextField>
          <Typography variant="h2" mb={2} color='#212121' sx={{ fontSize: 16, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
            Description
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Enter your description"
            multiline
            rows={4}
            onChange={handleChange}
            name="description"
            value={formData.description}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-input": {
                fontFamily: 'Plus Jakarta Sans',
                fontWeight: 400,
                fontSize: 14,
                color: '#0B121580',

              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: '#E0E0E0',
                borderRadius: 2,
              }
            }}          >
          </TextField>
          <Typography variant="h2" mb={2} color='#212121' sx={{ fontSize: 16, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
            SKU/Product ID
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Enter unique product id"
            onChange={handleChange}
            name="skuId"
            value={formData.skuId}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-input": {
                fontFamily: 'Plus Jakarta Sans',
                fontWeight: 400,
                fontSize: 14,
                color: '#0B121580',
                height: 20
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: '#E0E0E0',
                borderRadius: 2,
              }
            }}          >
          </TextField>
          <Typography variant="h2" mb={2} color='#212121' sx={{ fontSize: 16, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
            Initial Stock
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Enter available stock"
            onChange={handleChange}
            name="initialStock"
            value={formData.initialStock}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-input": {
                fontFamily: 'Plus Jakarta Sans',
                fontWeight: 400,
                fontSize: 14,
                color: '#0B121580',
                height: 20
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: '#E0E0E0',
                borderRadius: 2,
              }
            }}          >
          </TextField>

          <Typography variant="h6" mb={2} color='#212121' sx={{ fontSize: 16, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}>
            Status
          </Typography>
          <Box mb={4} sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
            {["In Stock", "Low Stock", "Out of Stock"].map((status) => (
              <Button
                key={status}
                onClick={() => setFormData({ ...formData, status })}
                sx={{
                  border: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  width: 169,
                  fontFamily: 'Plus Jakarta Sans',
                  bgcolor: formData.status === status ? statusColors[status as keyof typeof statusColors] : bgColors[status as keyof typeof bgColors],
                  color: formData.status === status ? '#FFFFFF' : statusColors[status as keyof typeof statusColors],
                  borderColor: statusColors[status as keyof typeof statusColors],
                  '&:hover': {
                    bgcolor: formData.status === status
                      ? statusColors[status as keyof typeof statusColors]
                      : bgColors[status as keyof typeof bgColors],
                  },
                }}
              >
                {status}
              </Button>
            ))}
          </Box>



          <Box display="flex" justifyContent="space-between" >
            <Button variant="outlined" onClick={handleClose} sx={{ borderColor: '#FF6F00', color: '#FF6F00', textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, height: 40, width: 246.66 }}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={false}
              sx={{ textTransform: 'none', fontFamily: 'Plus Jakarta Sans', fontWeight: 600, bgcolor: '#FF6F00', width: 246.66, height: 40, '&:hover': { bgcolor: '#FF6F00' } }}
            >
              {currentEditId ? "Save Changes" : "Save"}
            </Button>
          </Box>
        </Box>
      </Modal>
      <Modal
        open={successPopupOpen}
        onClose={() => setSuccessPopupOpen(false)}
        aria-labelledby="success-popup-title"
        aria-describedby="success-popup-description"
      >
        <Box
          sx={{
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 360,
            bgcolor: '#FFFFFF',
            borderRadius: 2,

            p: 4,
            textAlign: 'center',
          }}
        >

          <Typography

            variant="h6"
            sx={{ fontWeight: 600, mb: 2, fontFamily: 'Plus Jakarta Sans', fontSize: 20, color: '#0B1215' }}
          >
            Product added successfully
          </Typography>


          <Button
            variant="contained"
            onClick={() => setSuccessPopupOpen(false)}
            sx={{
              bgcolor: '#FF6F00',
              '&:hover': { bgcolor: '#FF6F00' },
              textTransform: 'none',
              fontWeight: 600,
              fontFamily: 'Plus Jakarta Sans',
              fontSize: 14,
              height: 40,
              color: '#FFFFFF',
              mt: 2,
              width: 314
            }}
          >
            Done
          </Button>
        </Box>
      </Modal>

    </>
  )
}

export default Inventory
