import React, { useState } from "react";
import {
  Box,
  Button,
  Collapse,
  IconButton,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import CameraAltIcon from "@mui/icons-material/CameraAlt";

export default function Support() {
  const [openConSpt, setOpenConSpt] = useState(true);
  const [openRptBug, setOpenRptBug] = useState(false);
  const [issueType, setIssueType] = useState('');
  const [mail, setMail] = useState("support@tunnelinfotech.in");
  const [phone, setPhone] = useState("+91 99999 88888");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [filePreview, setFilePreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = () => {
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
        Support & Help Centre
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
            Contact Support
          </Typography>
          <IconButton onClick={() => setOpenConSpt(!openConSpt)} size="small">
            {openConSpt ? <ExpandLessIcon /> : <ExpandMoreIcon />}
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
          Need help? reach out to our team.
        </Typography>

        <Collapse in={openConSpt}>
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
                Email
              </Typography>
              <TextField
                fullWidth
                type="email"
                size="small"
                value={mail}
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
                  fontFamily: "Plus Jakarta Sans",
                  color: "#212121",
                  mb: 1,
                }}
              >
                Phone
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={phone}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    fontFamily: "Plus Jakarta Sans",
                    fontSize: 12,
                    fontWeight: 500,
                  },
                }}
              />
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
              Report a Bug
            </Typography>
            <IconButton onClick={() => setOpenRptBug(!openRptBug)} size="small">
              {openRptBug ? <ExpandLessIcon /> : <ExpandMoreIcon />}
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
            Found something not working? Let us know.
          </Typography>
        </Box>

        <Collapse in={openRptBug}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: "97%",
              bgcolor: "#F5F5F5",
              p: 2,
              borderRadius: 2,
              mt: 1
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
              Issue Type
            </Typography>
            <Select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value as string)}
              displayEmpty
              size="small"
              renderValue={(selected) => (selected as string) || 'Select from dropdown'}
              sx={{
                fontFamily: "Plus Jakarta Sans",
                "& .MuiSelect-select": {
                  paddingY: 1,
                  color: "#212121",
                  fontSize: 13,
                  fontWeight: 500,
                },
              }}
            >
              <MenuItem value="UI Bug">UI Bug</MenuItem>
              <MenuItem value="Payment Issue">Payment Issue</MenuItem>
              <MenuItem value="Feature Request">Feature Request</MenuItem>
              <MenuItem value="Others">Others</MenuItem>
            </Select>

            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: "#212121",
                fontFamily: "Plus Jakarta Sans",
              }}
            >
              Subject
            </Typography>
            <TextField
              placeholder="Eg: Unable to update product"
              fullWidth
              size="small"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 12,
                  fontWeight: 500,
                },
              }}
            />

            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 600,
                color: "#212121",
                fontFamily: "Plus Jakarta Sans",
              }}
            >
              Description
            </Typography>
            <TextField
              placeholder="Write your message"
              rows={5}
              multiline
              fullWidth
              size="small"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 13,
                  fontWeight: 500,
                },
              }}
            />

            <Typography
              variant="h5"
              sx={{
                fontSize: 14,
                fontWeight: 500,
                fontFamily: "Plus Jakarta Sans",
                mb: 1,
                color: "#0B1215",
              }}
            >
              Attachment (Optional)
            </Typography>

            <input
              type="file"
              id="profile-upload"
              hidden
              accept="image/png,image/jpeg"
              onChange={handleFileChange}
            />

            <Box
              sx={{
                border: 1,
                borderStyle: "dashed",
                borderRadius: 2,
                display: "flex",
                flexDirection: "column",
                p: 2,
                alignItems: "center",
                mb: 3,
              }}
            >
              {filePreview ? (
                <Box sx={{ position: "relative", display: "inline-block" }}>
                  <img
                    src={filePreview}
                    alt="Profile"
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />

                  <label htmlFor="profile-upload">
                    <CameraAltIcon
                      sx={{
                        position: "absolute",
                        bottom: 4,
                        right: 4,
                        color: "#FF6F00",
                        borderRadius: "50%",
                        border: "1px solid #E0E0E0",
                        backgroundColor: "white",
                        p: 0.8,
                        fontSize: 20,
                        cursor: "pointer",
                        boxShadow: 1,
                        transition: "0.2s",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    />
                  </label>
                </Box>
              ) : (
                <>
                  <label htmlFor="profile-upload">
                    <Button
                      variant="outlined"
                      component="span"
                      sx={{
                        width: "fit-content",
                        textTransform: "none",
                        mb: 1,
                        color: "#FF6F00",
                        fontFamily: "Plus Jakarta Sans",
                        fontWeight: 600,
                        fontSize: 14,
                        borderColor: "#FF6F00",
                      }}
                    >
                      Upload File
                    </Button>
                  </label>
                  <Typography
                    align="center"
                    sx={{
                      fontFamily: "Plus Jakarta Sans",
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    Or Drag and Drop files
                  </Typography></>
              )}
            </Box>
            <Box sx={{ display: "flex", gap: 2, mt: 1, justifyContent: "flex-end" }}>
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
                onClick={handleSubmit}
              >
                Submit Report
              </Button>
            </Box>


          </Box>
        </Collapse>
      </Box >
    </Paper >
  );
}
