import React from 'react';
import { Box, Grid, Typography } from '@mui/material';

const imageBaseUrl = process.env.REACT_APP_IMAGE_URL;

const UniversityDetails = ({ data = [] }) => {
  // Dynamically generate image URLs based on the data length
  const images = data.map((_, index) => `${imageBaseUrl}universityinfo/${index + 1}.png`);

  const handleReadMoreClick = (url) => {
    if (url) {
      window.open(url, '_blank');
    } else {
      console.warn('No URL provided for this item.');
    }
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3, padding: "40px 0px" }}>
      <Grid container spacing={2} columns={14} justifyContent="center">
        {/* Map over benefits array */}
        {data.map((benefit, index) => (
          <Grid key={index} item xs={12} sm={6} md={4} lg={2}>
            <Box
              textAlign="center"
              sx={{
                display: "flex",
                justifyContent: "start",
                pt:2,
                flexDirection: "column",
                alignItems: "center",
                borderRight: { md: index !== data.length - 1 ? "2px solid #c1c1c1" : 'none', xs: "none" },
                height: "220px",
                cursor: index === data.length - 1 ? "pointer" : "default",
                "&:hover": {
                  backgroundColor: index === data.length - 1 ? "#f5f5f5" : "inherit",
                },
              }}
              onClick={index === data.length - 1 ? () => handleReadMoreClick(benefit.url) : undefined}
              role={index === data.length - 1 ? "button" : "presentation"}
              tabIndex={index === data.length - 1 ? 0 : -1}
              onKeyDown={(e) => {
                if (index === data.length - 1 && e.key === "Enter") {
                  handleReadMoreClick(benefit.url);
                }
              }}
            >
              <Box height={"50px"} >
                <img
                  src={images[index] || `${imageBaseUrl}universityinfo/default.png`}
                  alt={benefit.title || "University Image"}
                  style={{ maxHeight: "100%", maxWidth: "100%" }}
                />
              </Box>
              <Box height={"80px"} sx={{testAlign: "center", mt: 2}}>
                <Typography variant="h6" fontSize={"18px"}>
                  {benefit.title || "No Title"}
                </Typography>
                <Typography
                  variant="body1"
                  // sx={{ width: "150px", textAlign: "center", height: "150px" }}
                >
                  {benefit.subtitle || "No Subtitle"}
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UniversityDetails;