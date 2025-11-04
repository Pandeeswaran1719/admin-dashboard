import { Box, Tabs, Tab, Typography, Breadcrumbs, Link } from "@mui/material";
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";

import WaitlistUsers from "./WaitlistUsers";
import PersonalDetails from "./PersonalDetails";
import Notifications from "./Notifications";
import Security from "./Security";
import Support from "./Support";
import NotificationBell from "../NotificationBell";
import NotificationPage from "../NotificationPage";

const Settings = () => {
  const [value, setValue] = useState(0);
  const [showNotificationPage, setShowNotificationPage] = useState(false);

  const tabs = [
    "Waitlist Users",
    "Personal Details",
    "Notifications",
    "Security",
    "Support",
  ];

  const handleChange = (_: any, newValue: number) => {
    setValue(newValue);
    setShowNotificationPage(false);
  };

  return (
    <Box sx={{ width: "100vw", height: "100vh" }}>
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
        <Breadcrumbs
          aria-label="breadcrumb"
          separator="›"
          sx={{
            mb: 3,
            bgcolor: "#F9F8F8",
            height: 62,
            display: "flex",
            alignItems: "center",
            fontFamily: "Plus Jakarta Sans",
            fontWeight: 400,
            fontSize: 16,
            color: "#0B1215",
            pl: 3,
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
            Settings
          </Link>

          <Typography
            sx={{
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 600,
              fontSize: 16,
              color: "#FF6F00",
            }}
          >
            {showNotificationPage ? "Notification" : tabs[value]}
          </Typography>
        </Breadcrumbs>

        <Box sx={{ display: "flex", alignItems: "center", mr: 33 }}>
          <NotificationBell onViewAll={() => setShowNotificationPage(true)} />
        </Box>
      </Box>

      {!showNotificationPage && (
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
          Settings Overview
        </Typography>
      )}

      {!showNotificationPage && (
        <Box sx={{ flexGrow: 1, width: "100%", ml: 1 }}>
          <Tabs
            value={value}
            onChange={handleChange}
            TabIndicatorProps={{
              style: { backgroundColor: "#FF6B00", height: "3px" },
            }}
            sx={{
              "& .MuiTabs-flexContainer": { gap: 2 },
              "& .MuiTab-root.Mui-selected": { color: "#FF6B00" },
            }}
          >
            {tabs.map((label) => (
              <Tab
                key={label}
                label={label}
                sx={{
                  textTransform: "none",
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 14,
                  fontWeight: 500,
                  "&:focus": {
                    outline: "none",
                    boxShadow: "none",
                  },
                }}
              />
            ))}
          </Tabs>
        </Box>
      )}

      <Box sx={{ mt: 4 }}>
        {!showNotificationPage ? (
          <>
            {value === 0 && <WaitlistUsers />}
            {value === 1 && <PersonalDetails />}
            {value === 2 && <Notifications />}
            {value === 3 && <Security />}
            {value === 4 && <Support />}
          </>
        ) : (
          <NotificationPage />
        )}
      </Box>
    </Box>
  );
};

export default Settings;
