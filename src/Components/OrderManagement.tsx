import { Box, Breadcrumbs, Card, CardContent, Grid, Typography, Link } from "@mui/material";
import Avatar from '../assets/Avatar.svg';
import { Link as RouterLink } from "react-router-dom";
import OrdersTable from "./OrdersTable";
import NotificationBell from "./NotificationBell";
import NotificationPage from "./NotificationPage";
import { useState } from "react";

const OrderManagement = () => {
  const filteredRows = [
    { 'pincode/area': '600017(T.Nagar)', totalOrders: 92, pending: 14, delivered: 74, cancelled: 4, revenue: '₹ 42,000' },
    { 'pincode/area': '600018(Nungambakkam)', totalOrders: 78, pending: 10, delivered: 65, cancelled: 3, revenue: '₹ 38,500' },
    { 'pincode/area': '600019(K.K.Nagar)', totalOrders: 85, pending: 12, delivered: 70, cancelled: 3, revenue: '₹ 40,200' },
    { 'pincode/area': '600020(Adyar)', totalOrders: 90, pending: 15, delivered: 72, cancelled: 3, revenue: '₹ 44,100' },
    { 'pincode/area': '600021(Mylapore)', totalOrders: 80, pending: 11, delivered: 66, cancelled: 3, revenue: '₹ 39,800' },
    { 'pincode/area': '600022(Alwarpet)', totalOrders: 75, pending: 9, delivered: 63, cancelled: 3, revenue: '₹ 37,600' },
    { 'pincode/area': '600023(Velachery)', totalOrders: 88, pending: 13, delivered: 72, cancelled: 3, revenue: '₹ 41,500' },
    { 'pincode/area': '600024(Guindy)', totalOrders: 82, pending: 10, delivered: 68, cancelled: 4, revenue: '₹ 39,200' },
    { 'pincode/area': '600025(Sholinganallur)', totalOrders: 95, pending: 16, delivered: 74, cancelled: 5, revenue: '₹ 45,300' },
    { 'pincode/area': '600026(Medavakkam)', totalOrders: 70, pending: 8, delivered: 60, cancelled: 2, revenue: '₹ 36,400' },
  ];
  const [showNotificationPage, setShowNotificationPage] = useState(false);

  const totalUsersToday = filteredRows.reduce((sum, row) => sum + row.totalOrders, 0);
  const pendingOrders = filteredRows.reduce((sum, row) => sum + row.pending, 0);
  const delivered = filteredRows.reduce((sum, row) => sum + row.delivered, 0);
  const revenueToday = filteredRows.reduce((sum, row) => sum + Number(row.revenue.replace(/[^0-9.-]+/g, "")), 0);

  return (
    <>
      <Box sx={{ width: '100vw', height: '100vh' }}>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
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
                mt: 3,
                px:3,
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
                Order Management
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
                mt: 3,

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
                Order Management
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
              mb: 3,
              ml: 3,
            }}
          >
            Order Management
          </Typography>)}

        <Box sx={{ flexGrow: 1, width: '100vw', ml: 3 }}>
          <Grid container spacing={6}>
            {[
              { title: "Total Users Today", value: totalUsersToday },
              { title: "Pending Orders", value: pendingOrders },
              { title: "Delivered", value: delivered },
              { title: "Revenue Today", value: "₹ " + revenueToday.toLocaleString() },
            ].map((item, idx) => (
              <Grid key={idx}>
                <Card
                  sx={{
                    width: 274,
                    height: 99,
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
                          color: "#21212180",
                          fontFamily: "Plus Jakarta Sans",
                          fontWeight: 400,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 20,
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
                        backgroundColor: "#FFC496",
                        color: "#FF6F00",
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

        <Box mt={3} ml={3}>
          <OrdersTable />
        </Box>
      </Box>
    </>
  );
};

export default OrderManagement;
