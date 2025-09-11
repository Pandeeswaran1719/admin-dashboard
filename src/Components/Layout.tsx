import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <Box sx={{ display: "flex", width: "1440", height: "1024" }}>

      <Box sx={{ width: 214, flexShrink: 0, bgcolor: "#FFFFFF" }}>
        <Sidebar />
      </Box>


      <Box
        component="main"
        sx={{
          flex: 1,
          bgcolor: "#FFFFFF",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          width: "100%",      
          overflowX: "hidden" 
        }}
      >
        <Outlet />
      </Box>

    </Box>
  );
}
