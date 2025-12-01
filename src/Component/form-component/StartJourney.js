import { Box, Button, TextField } from "@material-ui/core";
import { useMediaQuery } from "@mui/material";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import "react-multi-carousel/lib/styles.css";
import { useSnackbar } from "../Snakbar";

function StartJournetForm() {
  const { showSnackbar } = useSnackbar();
  const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (data) => {
    data.preventDefault();

    // Your emailjs logic
    const serviceId = "service_i9rs2hj";
    const templateId = "template_ueblkrv";
    const publicKey = "ncDIHkoEOeITGgzJI";

    const templateParems = {
      from_name: name,
      from_email: email,
      to_name: "TIE",
      phone: phone,
    };

    //send the email using Email JS
    emailjs
      .send(serviceId, templateId, templateParems, publicKey)
      .then((res) => {
        showSnackbar("Email sent successfully!", "success");
        setName("");
        setEmail("");
        setPhone("");
      })
      .catch((error) => {
        console.error("Error sending email:", error);
      });
  };

  return (
    <Box sx={{ backgroundColor: "#ffffff", padding: "10px" }}>
      <form
        onSubmit={(e) => handleSubmit(e)}
        style={{
          padding: "20px",
          display: "grid",
          alignContent: "space-between",
        }}
      >
        <TextField
          id="outlined-basic"
          label="Name"
          variant="outlined"
          color="#eeeeee"
          value={name}
          size={isSmallScreen ? "small" : "medium"}
          onChange={(e) => setName(e.target.value)}
          required
          marginBottom="10px"
        />
        <br />
        <TextField
          id="outlined-basic"
          label="Phone"
          type="number"
          variant="outlined"
          color="#eeeeee"
          value={phone}
          size={isSmallScreen ? "small" : "medium"}
          onChange={(e) => setPhone(e.target.value.toString().slice(0, 10))}
          required
          inputProps={{ maxLength: 10 }}
        />
        <br />
        <TextField
          id="outlined-basic"
          label="Email"
          variant="outlined"
          color="#eeeeee"
          type="email"
          value={email}
          size={isSmallScreen ? "small" : "medium"}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />

        <Box
          component="span"
          style={{
            color: "white",
            backgroundColor: "#00999e",
            marginBottom: "5px",
            padding: isSmallScreen ? "7px" : "10px",
          }}
          clone
        >
          <Button type="submit" style={{ fontSize: "16px" }}>
            Schedule A Meeting
          </Button>
        </Box>
      </form>
    </Box>
  );
}

export default StartJournetForm;
