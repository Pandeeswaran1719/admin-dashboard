import {
    Box,
    IconButton,
    Popover,
    Typography,
    Divider,
    Button,
    Badge,
} from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import { useState } from "react";
import OrderManagement from '../assets/OrderManagement.svg'
import Transaction from "../assets/Transaction.svg";
import Inventory from '../assets/Inventory.svg'
import Subscription from '../assets/Subscription.svg'
import Waitlist from '../assets/Waitlist.svg'

const notifications = [
    { type: "Order", message: "✅Order #ORD-1123 delivered to Rahul M.", time: "8 minutes ago", icon: OrderManagement },
    { type: "Payment", message: "💰₹899 received via PhonePe (Order #ORD-1123).", time: "12 minutes ago", icon: Transaction },
    { type: "Inventory", message: "⚠️A Large Box running low (3 left).", time: "2 hours ago", icon: Inventory },
    { type: "Subscription", message: "📅Srinath renewed Daily Box plan R.", time: "05:12 PM", icon: Subscription },
    { type: "Waitlist", message: "📍12 users notified in Anna Nagar.", time: "Yesterday", icon: Waitlist },
];

export default function NotificationBell({ onViewAll }: { onViewAll?: () => void }) {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const handleClick = (event: React.MouseEvent<HTMLElement>) =>
        setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const open = Boolean(anchorEl);

    return (
        <Box>
            <IconButton onClick={handleClick}>
                <Badge
                    badgeContent={notifications.length}
                    color="error"
                    sx={{
                        "& .MuiBadge-badge": {
                            backgroundColor: "#FF6600",
                            color: "#fff",
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            top: 6,
                            right: 6,
                            minWidth: 18,
                            height: 18,
                        },
                    }}
                >
                    <NotificationsNoneIcon sx={{ color: "#000", fontSize: 26 }} />
                </Badge>
            </IconButton>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                PaperProps={{
                    sx: {
                        width: 'auto',
                        borderRadius: 2,
                        boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
                        mt: 1,

                    },
                }}
            >
                <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", }}>
                    <Typography fontWeight={600} fontFamily={'Plus Jakarta Sans'}>Notification</Typography>
                    <Typography
                        sx={{
                            color: "#007BFF",
                            cursor: "pointer",
                            fontSize: 13,
                            fontWeight: 500,
                            fontFamily: 'Plus Jakarta Sans'
                        }}
                        onClick={() => {
                            handleClose();
                            onViewAll && onViewAll();
                        }}
                    >
                        View all
                    </Typography>
                </Box>
                <Divider />

                <Box sx={{ overflowY: "auto", width: 440, px: 1.5 }}>
                    {notifications.map((item, i) => (
                        <Box
                            key={i}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "24px 1fr 85px", 
                                alignItems: "center",
                                gap: 2,
                                py: 1.6,
                                borderBottom:
                                    i !== notifications.length - 1 ? "1px solid #E6E6E6" : "none",
                            }}
                        >
                            <Box
                                component="img"
                                src={item.icon}
                                alt={item.type}
                                sx={{
                                    width: 20,
                                    height: 20,
                                    objectFit: "contain",
                                    mt: 0.3,
                                }}
                            />

                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Typography
                                    sx={{
                                        fontWeight: 600,
                                        fontSize: 14,
                                        fontFamily: "Plus Jakarta Sans",
                                        color: "#212121",
                                    }}
                                >
                                    {item.type}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        color: "#555",
                                        lineHeight: 1.4,
                                        fontFamily: "Plus Jakarta Sans",
                                        mt: 0.2,
                                        pr: 1,
                                        wordBreak: "break-word",
                                    }}
                                >
                                    {item.message}
                                </Typography>
                            </Box>

                            <Typography
                                sx={{
                                    fontSize: 12,
                                    color: "#8B8B8B", 
                                    fontFamily: "Plus Jakarta Sans",
                                    textAlign: "right",
                                    whiteSpace: "nowrap",
                                    alignSelf: "start",
                                    pr: 1,
                                }}
                            >
                                {item.time}
                            </Typography>
                        </Box>
                    ))}
                </Box>



                <Divider />
                <Box sx={{ p: 2 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        sx={{
                            backgroundColor: "#FF6600",
                            textTransform: "none",
                            fontFamily: "Plus Jakarta Sans",
                            borderRadius: "8px",
                            fontWeight: 600,
                            "&:hover": { backgroundColor: "#e65c00" },
                        }}
                    >
                        Mark as Read
                    </Button>
                </Box>
            </Popover>
        </Box>
    );
}
