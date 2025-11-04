import {
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import { Link, useLocation, useNavigate } from "react-router-dom";

import Dashboard from "../assets/Dashboard.svg";
import OrderManagement from "../assets/OrderManagement.svg";
import Inventory from "../assets/Inventory.svg";
import Subscription from "../assets/Subscription.svg";
import Delivery from "../assets/Delivery.svg";
import Settings from "../assets/Settings.svg";
import Transaction from "../assets/Transaction.svg"
import LogoutIcon from '@mui/icons-material/Logout'

const drawerWidth = 214;


export default function Sidebar() {
  const location = useLocation();
  const navigate =useNavigate();

  const menuItems = [
    { text: "Dashboard", icon: Dashboard, path: "/" },
    { text: "Order Management", icon: OrderManagement, path: "/orders" },
    { text: "Inventory", icon: Inventory, path: "/inventory" },
    { text: "Subscriptions", icon: Subscription, path: "/subscription" },
    { text: "Transactions", icon: Transaction, path: "/transactions" },
    { text: "Delivery Partners", icon: Delivery, path: "/delivery" },
    { text: "Settings", icon: Settings, path: "/settings" },

  ];
const handleLogout=()=>{
  navigate("/")
}
  return (
    <Drawer
      variant="permanent"

      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          bgcolor: "#F9F8F8",
          pt: "20px",
          pb: 5,
        },
      }}
    >
      <Typography
        sx={{
          fontSize: 28,
          fontFamily: "Plus Jakarta Sans",
          fontWeight: 600,
          lineHeight: "100%",
          height: 50,
          px: 3,
          mb: 2,
          mr: 10,
        }}
      >
        LOGO
      </Typography>

      <List>

        {menuItems.map((item) => (
          <>
            <ListItemButton
              key={item.text}
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{
                height: 52,
                px: 2,


                "&:hover": {

                  color: "inherit",
                },


                "&.Mui-selected": {
                  backgroundColor: "#FF6F00",
                  color: "#FFFFFF",

                  "&:hover": {
                    backgroundColor: "#000000",
                    color: "#FFFFFF",
                  },

                  "& img": {
                    filter: "invert(1)",
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <img
                  src={item.icon}
                  alt={`${item.text} Icon`}
                  style={{ width: 20, height: 20 }}
                />
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: 14,
                  lineHeight: "100%",
                }}
              />
            </ListItemButton>

          </>
        ))}
        <Button onClick={handleLogout} sx={{ mt: 20, ml: 8, border: 1, borderRadius: 5, textTransform: 'none', color: '#FF6F00', width: 'auto', fontFamily: 'Plus Jakarta Sans', fontSize: 13, fontWeight: 500 }}  >
          <LogoutIcon sx={{ fontSize: 20, mr: 1 }} />Logout
        
        </Button>
      </List>
    </Drawer>
  );
}
