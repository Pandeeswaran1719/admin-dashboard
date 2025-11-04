import { useState } from "react";
import {
  Box,
  Button,
  Collapse,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

export default function Security() {
  const [openChangePwd, setOpenChangePwd] = useState(true);
  const [openForgetPwd, setOpenForgetPwd] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [reEnterPassword, setReEnterPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }
    if (newPassword.length < 8) {
      alert("Password must be at least 8 characters long.");
      return;
    }
    alert("✅ Password changed successfully!");
  };

  const handleSendLink = () => {
    if (!email) {
      alert("Please enter your registered email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    alert(`Password reset link sent to ${email}`);
  };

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
          color: "#212121",
          mb: 3,
        }}
      >
        Security Settings
      </Typography>

      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontFamily: "Plus Jakarta Sans",
              fontSize: 15,
              color: "#212121",
            }}
          >
            Change Password
          </Typography>
          <IconButton onClick={() => setOpenChangePwd(!openChangePwd)} size="small">
            {openChangePwd ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Box>

        <Typography
          sx={{
            fontSize: 13,
            color: "#757575",
            fontFamily: "Plus Jakarta Sans",
            mb: 2,
          }}
        >
          Update your admin password regularly to keep your account secure.
        </Typography>

        <Collapse in={openChangePwd}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
              width: "97%",
              bgcolor: "#F5F5F5",
              p: 2,
              borderRadius: 2,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: "Plus Jakarta Sans",
                  color: "#212121",
                  mb: 1,
                }}
              >
                Current Password
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter your current password"
                type="password"
                size="small"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,

                    fontWeight: 400,
                    fontFamily: 'Plus Jakarta Sans',
                    fontSize: 12,
                    color: '#212121'

                  },
                }
                }
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: "Plus Jakarta Sans",
                  color: "#212121",
                  mb: 1,
                }}
              >
                New Password
              </Typography>
              <TextField
                fullWidth
                placeholder="Minimum 8 characters, include 1 number and 1 symbol"
                type="password"
                size="small"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,

                    fontFamily: "Plus Jakarta Sans",
                    fontSize: 12,
                    fontWeight: 500,

                  },
                }
                }
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#212121",
                  fontFamily: "Plus Jakarta Sans",
                  mb: 1,
                }}
              >
                Confirm Password
              </Typography>
              <TextField
                fullWidth
                placeholder="Re-enter your new password to confirm"
                type="password"
                size="small"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    fontWeight: 400,
                    fontFamily: 'Plus Jakarta Sans',
                    fontSize: 12,
                    color: '#212121'
                  },
                }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#212121",
                  fontFamily: "Plus Jakarta Sans",
                  mb: 1,
                }}
              >
                Re-enter Password
              </Typography>
              <TextField
                fullWidth
                placeholder="Re-enter your password again for verification"
                type="password"
                size="small"
                value={reEnterPassword}
                onChange={(e) => setReEnterPassword(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    fontWeight: 400,
                    fontFamily: 'Plus Jakarta Sans',
                    fontSize: 12,
                    color: '#212121'
                  },
                }}
              />
            </Box>

            <Box sx={{ display: "flex", gap: 2, mt: 3, justifyContent: "flex-end" }}>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#FF6F00",
                  color: "#FF6F00",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 14,
                  fontFamily: "Plus Jakarta Sans",
                }}
                onClick={() => {
                  setCurrentPassword("");
                  setNewPassword("");
                  setConfirmPassword("");
                  setReEnterPassword("");
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#FF6F00",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 14,
                  fontFamily: "Plus Jakarta Sans",
                  "&:hover": { backgroundColor: "#e65f00" },
                }}
                onClick={handleChangePassword}
              >
                Change Password
              </Button>
            </Box>
          </Box>
        </Collapse>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Box sx={{ mb: 1 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontWeight: 600,
                fontFamily: "Plus Jakarta Sans",
                fontSize: 15,
                color: "#212121",
              }}
            >
              Forget Password
            </Typography>
            <IconButton onClick={() => setOpenForgetPwd(!openForgetPwd)} size="small">
              {openForgetPwd ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          </Box>

          <Typography
            sx={{
              fontSize: 13,
              color: "#757575",
              fontFamily: "Plus Jakarta Sans",
              mt: 0.5,
            }}
          >
            If you forgot your password, you can reset it securely via your registered
            email.
          </Typography>
        </Box>

        <Collapse in={openForgetPwd}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: "97%",
              bgcolor: "#F5F5F5",
              p: 2,
              borderRadius: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: "#212121",
                fontFamily: "Plus Jakarta Sans",
                
              }}
            >
              Registered Email
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter your registered email address"
              type="email"
              size="small"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  fontWeight: 400,
                  fontFamily: 'Plus Jakarta Sans',
                  fontSize: 12,
                  color: '#212121'
                },
              }}
            />

            <Box sx={{ display: "flex", gap: 2, mt: 3, justifyContent: "flex-end" }}>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#FF6F00",
                  color: "#FF6F00",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 14,
                  fontFamily: "Plus Jakarta Sans",
                }}
                onClick={() => setEmail("")}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#FF6F00",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 14,
                  fontFamily: "Plus Jakarta Sans",
                  "&:hover": { backgroundColor: "#e65f00" },
                }}
                onClick={handleSendLink}
              >
                Send Link
              </Button>
            </Box>
          </Box>
        </Collapse>
      </Box>
    </Paper>
  );
}
