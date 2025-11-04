import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";


export default function Layout() {
  return (
    <Box sx={{ display: "flex", width: '100vw', height: '100vh' }}>

      <Box sx={{ width: 214, flexShrink: 0, bgcolor: "#FFFFFF" }}>
        <Sidebar />
      </Box>

      <Box
        component="main"
        sx={{
          flex: 1,
          bgcolor: "#F5F5F5F5",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          overflowX: "hidden",


        }}
      >

        <Box sx={{ flex: 1, width: "100%", }}>

          <Outlet />
        </Box>
      </Box>

    </Box>
  );
}
