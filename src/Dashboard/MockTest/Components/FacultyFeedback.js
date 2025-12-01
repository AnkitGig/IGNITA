import {
  Box,
  Typography,
  IconButton,
  CardContent,
  Avatar,
  CardHeader,
  Card,
} from "@mui/material";
import React from "react";
import { Icon } from "@iconify/react";
import MainHeader from "src/Component/content-component/MainHeader";

const FacultyFeedback = () => {
  return (
    <Box sx={{ padding: "10px" }}>
      <MainHeader
        content={"Faculty Feedback"}
        fontWeight={"550"}
        fontSize={"28px"}
      />
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        sx={{
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "8px",
          // Media query for mobile screens
          "@media (max-width: 600px)": {
            flexDirection: "column", // Stack items vertically on small screens
            alignItems: "stretch", // Make items fill the width
          },
        }}
      >
        <Card sx={{ marginBottom: 2, borderColor: "#ffffff" }} elevation={0}>
          <CardHeader
            avatar={<Avatar sx={{ bgcolor: "#00999E" }}>M</Avatar>}
            title="Mitali Raj"
          />
          <CardContent>
            <Typography variant="body2" color="#404040">
              {/* Lorem ipsum dolor sit amet consectetur. Urna mi ipsum sapien
              lectus consequat tempus tellus eu. Justo feugiat mattis eu risus.
              Nunc leo tristique molestie lorem sit nisl. Pulvinar donec tellus
              viverra morbi. Tellus neque neque pulvinar nunc. Nec augue dui dui
              id ac tortor in faucibus. Fringilla dictumst nunc a sit nisi nulla
              enim risus. */}
            </Typography>
          </CardContent>

          <CardContent>
            <IconButton sx={{ color: "#252525" }}>
              <Icon icon={"carbon:mail-reply"} />
            </IconButton>
            <Typography
              variant="caption"
              sx={{
                color: "#252525",
                fontFamily: "Poppins, sans-serif", // Set the font family
                fontSize: "14px", // Set the font size
                fontWeight: 500, // Set the font weight
                // Set the line height
                textAlign: "left", // Set the text alignment
              }}
            >
              Reply / Ask Queries
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default FacultyFeedback;
