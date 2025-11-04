import { Box, Typography, Paper, Switch } from "@mui/material";
import { useState } from "react";

export default function Notifications() {
  const [toggle, setToggle] = useState({
    orderAlerts: false,
    subscriptionUpdates: false,
    paymentNotifications: false,
    systemAnnouncements: false,
  });

  const handleChange = (key: string) => {
    setToggle((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }));
  };

  const items = [
    {
      key: "orderAlerts",
      title: "Order Alerts",
      desc: "Get Notified When A New Order Is Placed Or Updated.",
    },
    {
      key: "subscriptionUpdates",
      title: "Subscription Updates",
      desc: "Alerts For Paused Or Renewed Subscriptions.",
    },
    {
      key: "paymentNotifications",
      title: "Payment Notifications",
      desc: "Notify When Payments Succeed Or Fail.",
    },
    {
      key: "systemAnnouncements",
      title: "System Announcements",
      desc: "Receive Updates About New Features Or Downtime.",
    },
  ];

  return (
    <Paper
      sx={{
        width: 1225,
        overflow: "auto",
        bgcolor: "#FFFFFF",
        ml: 3,
        borderRadius: 2,
        p: 2,
        mt: 3,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontFamily: "Plus Jakarta Sans",
          fontWeight: 700,
          mb: 2,
          color: "#212121",
        }}
      >
        Notification Preferences
      </Typography>

      {items.map((item) => (
        <Box
          key={item.key}
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: 1.5,
            borderBottom: "1px solid #eee",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontWeight: 600,
                fontFamily: "Plus Jakarta Sans",
                fontSize: 15,
                color: "#212121",
                mb: 1,
              }}
            >
              {item.title}
            </Typography>
            <Typography
              sx={{
                color: "#757575",
                fontFamily: "Plus Jakarta Sans",
                fontSize: 13,
                mb:1
              }}
            >
              {item.desc}
            </Typography>
          </Box>

          <Switch
            checked={toggle[item.key as keyof typeof toggle]}
            onChange={() => handleChange(item.key)}
            color="warning"
          />
        </Box>
      ))}
    </Paper>
  );
}
