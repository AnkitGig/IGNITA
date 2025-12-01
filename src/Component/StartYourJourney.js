import React from "react";
import background from "../asset/Rectangle 14038.svg";
import {
  Button,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const StartYourJourney = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const aspectRatio = "42.857%";
  const containerStyle = {
    position: "relative",
    paddingBottom: aspectRatio,
    backgroundImage: `url("${background}")`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    flexDirection: isSmallScreen ? "column" : "row", // Updated to column for small screens
    alignItems: "center",
    justifyContent: "center",
    padding: isSmallScreen ? theme.spacing(5) : theme.spacing(0),
  };

  const textContainerStyle = {
    width: isSmallScreen ? "80%" : "60%", // Adjust the width as needed
    textAlign: isSmallScreen ? "center" : "left", // Centered text on small screens, left-aligned on larger screens
    marginBottom: isSmallScreen ? theme.spacing(2) : 0, // Added margin-bottom for small screens
  };

  const formStyle = {
    background: "rgba(255, 255, 255, 0.8)",
    paddingTop: "20px",
    borderRadius: "10px",
    width: isSmallScreen ? "80%" : "300px",
    textAlign: "center",
    height: isSmallScreen ? "auto" : "370px",
    marginTop: theme.spacing(2),
  };

  const headingStyle = {
    fontSize: "60px",
    color: "white",
    fontWeight: "bold",
  };

  return (
    <div style={containerStyle}>
      <div style={textContainerStyle}>
        <Typography variant="h3" style={headingStyle}>
          Admissions
        </Typography>
        <Typography variant="h3" style={headingStyle}>
          Beyond Borders
        </Typography>
        <Typography
          variant="body1"
          style={{ color: "white", marginTop: "15px" }}
        >
          lorem ibbjb nj njbj njb cdmdc md cfmed cm dmedm emfemd me njejef
          menfjef ef ne f efnende fn lorem ibbjb nj njbj njb cdmdc md cfmed cm
          dmedm emfemd me njejef menfjef ef ne f efnende fn lorem ibbjb nj njbj
          njb cdmdc md cfmed cm dmedm emfemd me njejef menfjef ef ne f efnende
          fn
        </Typography>
        <div>
          <Button
            type="submit"
            variant="contained"
            style={{
              marginTop: "25px",
              backgroundColor: "white",
              color: "black",
            }}
          >
            Learn More
          </Button>
        </div>
      </div>
      <div style={formStyle}>
        <Typography variant="h5" gutterBottom>
          Start Your Journ
        </Typography>
        <form>
          <TextField
            label="Name"
            variant="outlined"
            margin="normal"
            fullWidth
            required
          />
          <TextField
            label="Email"
            variant="outlined"
            margin="normal"
            fullWidth
            required
          />
          <TextField
            label="Phone"
            variant="outlined"
            margin="normal"
            fullWidth
            required
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            style={{ marginTop: "15px", backgroundColor: "#00999e" }}
          >
            Get It Now
          </Button>
        </form>
      </div>
    </div>
  );
};

export default StartYourJourney;
