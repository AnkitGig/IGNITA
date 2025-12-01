/* eslint-disable no-unused-vars */
import React from "react";
import { useTheme, useMediaQuery, Box, createTheme } from "@mui/material";
import { Container, Stack, Typography } from "@mui/material";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const imageBaseUrl = process.env.REACT_APP_IMAGE_URL


const logo1 = imageBaseUrl + "carnegie.png";
const logo2 = imageBaseUrl + "california.png";
const logo3 = imageBaseUrl + "lse.png";
const logo4 = imageBaseUrl + "nus.png";
const logo5 = imageBaseUrl + "melbourne.png";
const logo6 = imageBaseUrl + "kings.png";
const logo7 = imageBaseUrl + "boston.png";
const logo8 = imageBaseUrl + "ilmenau.png";
const logo9 = imageBaseUrl + "ingoistadt.png";
const logo10 = imageBaseUrl + "hungarian.png";

const TopUniversity = () => {
  const theme = useTheme();
  const largeScreen = createTheme({
    breakpoints: {
      values: {
        xl: 1920,
      },
    },
  });
  const isLargeScreen = useMediaQuery(largeScreen.breakpoints.up("xl"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));

  const universities = [
    {
      name: "Carnegie Mellon University",
      image: logo1,
    },
    {
      name: "University of California, Berkeley",
      image: logo2,
    },
    {
      name: "London School of Economics",
      image: logo3,
    },
    {
      name: "National University of Singapore",
      image: logo4,
    },
    {
      name: "The University of Melbourne",
      image: logo5,
    },
    {
      name: "Kings College London",
      image: logo6,
    },
    {
      name: "Boston University",
      image: logo7,
    },
    {
      name: "Ilmenau University of Technology",
      image: logo8,
    },
    {
      name: "Technische Hochschule Ingolstadt",
      image: logo9,
    },
    {
      name: "Hungarian University of Fine Arts",
      image: logo10,
    },
  ];

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 8,
    },
    largeDesktop: {
      breakpoint: { max: 3000, min: 1920 },
      items: 8,
    },
    desktop: {
      breakpoint: { max: 1919, min: 1024 },
      items: 6,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 4,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const CustomDot = ({ ...rest }) => {
    const { active } = rest;
    return (
      <div
        style={{
          border: active ? "3.5px solid #03999E" : "3.5px solid #8888",
          margin: 3,
          width: active ? "26px" : 0,
          borderRadius: 20,
          marginBottom: 16,
        }}
      />
    );
  };

  return (
    <Container
      maxWidth={isLargeScreen ? "xl" : "lg"}
      sx={{
        padding: { xs: "40px 0", sm: "40px 0", md: "40px 0", lg: "60px 0" },
        maxHeight: "450px",
        marginBottom: isSmallScreen ?  '50px' :"100px",
      }}
    >
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "row",
          gap: responsive.desktop ? ".2rem" : ".5rem",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontSize: { xs: "18px", sm: "20px", md: "32px", lg: "36px" },
            fontWeight: 600,
            color: "#00999E",
            marginBottom: { xs: "15px", sm: "15px", md: "25px", lg: "25px" },
          }}
        >
          ~Elite Admissions~
        </Typography>
      </Stack>
      <Box sx={{mb:2}}>
        <Carousel
          responsive={responsive}
          swipeable={true}
          showDots={true}
          autoPlay={true}
          autoPlaySpeed={2500}
          infinite={true}
          removeArrowOnDeviceType={[
            "desktop",
            "tablet",
            "largeMobile",
            "mobile",
          ]}
          customDot={<CustomDot />}
        >
          {universities.map((university, index) => (
            <Stack
              sx={{
                fontSize: { xs: "12px", sm: "13px", md: "16px", lg: "16px" },
                display: "flex",
                minHeight: "350px",
                marginTop: "35px",
                alignItems: "center",
                flexDirection: "column",
                textAlign: "center",
                "&:hover": {},
              }}
              key={index}
            >
              <div
                style={{
                  display: "grid",
                  background: "#E0F2F3",
                  minHeight: "280px",
                  maxWidth: "220px",
                  height: "auto",
                  padding: "10px",
                  margin: "10px",
                  borderRadius: "5px",
                  justifyItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    maxWidth: isSmallScreen ? "180px" : "150px",
                  }}
                >
                  <img
                    src={university?.image}
                    style={{
                      width: "90%",
                      aspectRatio: "3 / 3",
                      objectFit: "contain",
                    }}
                    alt={university?.name}
                  />
                </div>
                <div>
                  <Stack
                    sx={{
                      marginTop: {
                        xs: "20px",
                        sm: "20px",
                        md: "20px",
                        lg: "20px",
                      },
                      fontSize: {
                        xs: "20px",
                        sm: "20px",
                        md: "20px",
                        lg: "20px",
                      },
                      textAlign: "center",
                    }}
                  >
                    {university?.name}
                  </Stack>
                </div>
              </div>
            </Stack>
          ))}
        </Carousel>
      </Box>
    </Container>
  );
};

export default TopUniversity;
