import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { useState } from "react";
import CameraAltIcon from "@mui/icons-material/CameraAlt";

const PersonalDetails = () => {
  const [filePreview, setFilePreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFilePreview(URL.createObjectURL(file));
    }
  };
  const [values, setValues] = useState({
    "Full Name": "",
    "Business Name": "",
    "Email": "",
    "Contact": "",
  });

  const handleSave = () => {
    if (!values["Full Name"] || !values["Business Name"] || !values["Email"]) {
      alert("Please fill all required fields!");
      return;
    }
    alert("Saved successfully");
  };

  const handleCancel = () => {
    setValues({
      "Full Name": "",
      "Business Name": "",
      "Email": "",
      "Contact": "",
    });
    setFilePreview(null);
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
        variant="h5"
        sx={{
          fontSize: 20,
          fontWeight: 600,
          fontFamily: "Plus Jakarta Sans",
          mb: 3,
          color: "#0B1215",
        }}
      >
        Personal Details
      </Typography>

      <Typography
        variant="h5"
        sx={{
          fontSize: 14,
          fontWeight: 500,
          fontFamily: "Plus Jakarta Sans",
          mb: 3,
          color: "#0B1215",
        }}
      >
        Profile Image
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
                Add File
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
            </Typography>
          </>
        )}
      </Box>

      <Box>
        {Object.keys(values).map((label) => (
          <Box key={label} sx={{ mb: 2 }}>
            <Typography
              sx={{
                color: "#212121",
                fontFamily: "Plus Jakarta Sans",
                fontSize: 12,
                fontWeight: 600,
                mb: 1,
              }}
            >
              {label}
            </Typography>
            <TextField
              fullWidth
              size="small"
              onChange={(e) =>
                setValues((prev) => ({ ...prev, [label]: e.target.value }))
              }
              InputProps={{
                sx: {
                  borderRadius: 2,
                  fontSize: 12,
                  height: 40,
                  borderColor: "#E0E0E0",
                  fontFamily: "Plus Jakarta Sans",
                  color: "#212121",
                  fontWeight: 500,
                },
              }}
            />
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 5, display: "flex", justifyContent: "space-between" }}>
        <Button
          variant="outlined"
          onClick={handleCancel}
          sx={{
            borderColor: "#FF6F00",
            color: "#FF6F00",
            textTransform: "none",
            fontFamily: "Plus Jakarta Sans",
            fontWeight: 600,
            height: 40,
            width: "45%",
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={false}
          sx={{
            textTransform: "none",
            fontFamily: "Plus Jakarta Sans",
            fontWeight: 600,
            bgcolor: "#FF6F00",
            width: "45%",
            height: 40,
            "&:hover": { bgcolor: "#FF6F00" },
          }}
        >
          Save Changes
        </Button>
      </Box>
    </Paper>
  );
}
export default PersonalDetails
