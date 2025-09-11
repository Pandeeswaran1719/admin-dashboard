import { Box, Breadcrumbs, Card, CardContent, Grid, Typography, Link } from "@mui/material"
import Avatar from '../assets/Avatar.svg'
import { Link as RouterLink } from "react-router-dom"
import OrdersTable from "./OrdersTable"

const OrderManagement = () => {
  return (
    <>
      <Box sx={{ width: 1260, px: 3,height:1024 }}>

        <Breadcrumbs
          aria-label="breadcrumb"
          separator="›"
          sx={{
            mb: 3,
            bgcolor: "#F9F8F8",
            width: "100%",
            height: 62,
            px: 2,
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
              fontWeight: 400,
              fontSize: 16,
              color: "#0B1215",
            }}
          >
            Dashboard
          </Link>

          <Typography
            sx={{
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 400,
              fontSize: 16,
              color: "#0B1215",
            }}
          >
            Order Management
          </Typography>
        </Breadcrumbs>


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
          }}
        >
          Order Management
        </Typography>


        <Box sx={{ flexGrow: 1 ,width:1260}}>
          <Grid container spacing={3}>
            {[
              { title: "Total Users Today", value: "145" },
              { title: "Pending Orders", value: "25" },
              { title: "Delivered", value: "110" },
              { title: "Revenue Today", value: "₹ 65,200" },
            ].map((item, idx) => (
              <Grid item xs={12} sm={6} md={3} key={idx}>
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
                          color: "#0B1215",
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
       
        <Box mt={3}>
          
          <OrdersTable />
        </Box>
      </Box>
    </>
  )
}

export default OrderManagement
