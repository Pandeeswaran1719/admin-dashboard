import { useState } from "react";
import { Box, Breadcrumbs, Card, CardContent, Grid, Typography } from "@mui/material";
import Avatar from "../assets/Avatar.svg";
import NotificationBell from "./NotificationBell";
import NotificationPage from "./NotificationPage";
import OrdersTable from "./OrdersTable";
import { useApp } from "./Context";
import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";


const Dashboard = () => {
  const [showNotificationPage, setShowNotificationPage] = useState(false);
  const { inventory, orders, subscriptions } = useApp();
  const totalCancelled = orders.reduce(
    (acc, order) => acc + (order.cancelled || 0),
    0
  );






  const dashboardCards = [
    { title: "Total Orders", value: orders.length },
    { title: "Active Subscriptions", value: subscriptions.length },
    { title: "Total Revenue", value: "₹ 4,52,000" },
    { title: "Pending Deliveries", value: "12" },
    { title: "Cancelled Orders", value: totalCancelled },
    { title: "Waitlist Users" },
    { title: "Delivery Partners Active" },
    { title: "Low Stock Alerts", value: inventory.length },
  ];

  return (
    <Box sx={{ width: "100vw", height: "100vh" }}>
      <Box
        sx={{
          mb: 3,
          bgcolor: "#F9F8F8",
          width: "100%",
          height: 62,
          px: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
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
              onClick={() => setShowNotificationPage(false)}
              sx={{
                fontFamily: "Plus Jakarta Sans",
                fontWeight: 600,
                fontSize: 16,
                color: "#0B1215",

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
              Notification
            </Typography>

          </Breadcrumbs></>) : (
          <Typography
            sx={{
              textDecoration: "none",
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 600,
              fontSize: 16,
              color: "#0B1215",
            }}
          >
            Dashboard
          </Typography>)}
        <Box sx={{ display: "flex", alignItems: "center", mr: 33 }}>
          <NotificationBell onViewAll={() => setShowNotificationPage(true)} />
        </Box>
      </Box>

      {
        !showNotificationPage && (
          <>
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
              Dashboard Overview
            </Typography>

            <Box sx={{ flexGrow: 1, width: 1260, ml: 3 }}>
              <Grid container spacing={3}>
                {dashboardCards.map((item, idx) => (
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
                              color: "#0B1215",
                              mt: 1,
                            }}
                          >
                            {item.value ?? "-"}
                          </Typography>
                        </div>
                        <img
                          src={Avatar}
                          alt="avatar"
                          style={{
                            borderRadius: "50%",
                            backgroundColor: "#FFC496",
                            padding: "4.8px",
                            width: 20,
                            height: 20,
                          }}
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Box mt={3}>
              <OrdersTable />
            </Box>
          </>
        )
      }

      {showNotificationPage && <NotificationPage />}
    </Box >
  );
};

export default Dashboard;
