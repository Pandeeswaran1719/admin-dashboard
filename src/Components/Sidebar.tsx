import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import { Link, useLocation } from "react-router-dom";

import Dashboard from "../assets/Dashboard.svg";
import OrderManagement from "../assets/OrderManagement.svg";
import Inventory from "../assets/Inventory.svg";
import Subscription from "../assets/Subscription.svg";
import Delivery from "../assets/Delivery.svg";
import Settings from "../assets/Settings.svg";

const drawerWidth = 214;

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: Dashboard, path: "/" },
    { text: "Order Management", icon: OrderManagement, path: "/orders" },
    { text: "Inventory", icon: Inventory, path: "/inventory" },
    { text: "Subscription", icon: Subscription, path: "/subscription" },
    { text: "Delivery Partner", icon: Delivery, path: "/delivery" },
    { text: "Settings", icon: Settings, path: "/settings" },
  ];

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
                backgroundColor: "#000000",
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
        ))}
      </List>
    </Drawer>
  );
}
