/* eslint-disable no-unused-vars */
import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@mui/material/Typography";
import ServicesCard from "./HexagonalCard";
import { createTheme } from "@mui/material/styles";
import { useState, useEffect } from "react";
import { Container, Grid, Stack, useMediaQuery } from "@mui/material";
import "../index.css";
import { Link } from "react-router-dom";

const imageBaseUrl = process.env.REACT_APP_IMAGE_URL;

const icon1 = imageBaseUrl + "counselling.svg";
const icon2 = imageBaseUrl + "profile.svg";
const icon3 = imageBaseUrl + "editing.svg";
const icon4 = imageBaseUrl + "visa.svg";
const hovericon1 = imageBaseUrl + "img1.svg";
const hovericon2 = imageBaseUrl + "img2.svg";
const hovericon3 = imageBaseUrl + "img3.svg";
const hovericon4 = imageBaseUrl + "img4.svg";

//
const Services = () => {
  const largeScreen = createTheme({
    breakpoints: {
      values: {
        xxl: 1920,
      },
    },
  });
  const isLargeScreen = useMediaQuery(largeScreen.breakpoints.up("xxl"));
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const cardDetails = [
    {
      id: 1,
      icon: icon1,
      hoverIcon: hovericon1,
      title: "Personalised Mentoring",
    },
    {
      id: 2,
      icon: icon2,
      hoverIcon: hovericon2,
      title: "Career Mapping",
    },
    {
      id: 3,
      icon: icon3,
      hoverIcon: hovericon3,
      title: "Admission Services",
    },
    {
      id: 4,
      icon: icon4,
      hoverIcon: hovericon4,
      title: "Post Enrollment Support",
    },
  ];

  return (
    <Container
      maxWidth={isLargeScreen ? "xl" : "lg"}
      style={{
        backgroundColor: "#ffff",
        height: { xs: "2000px", sm: "2000px", md: "900px", lg: "800px" },
        padding: "80px 0",
      }}
    >
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "row",
          gap: ".5rem",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontSize: { xs: "18px", sm: "20px", md: "32px", lg: "36px" },
            fontWeight: 600,
            color: "#00999E",
            marginBottom: {
              xs: "15px",
              sm: "15px",
              md: "25px",
              lg: "25px",
            },
          }}
        >
          ~World Class Edu-Assist~
        </Typography>
      </Stack>

      <Grid
        container
        // spacing={{ xs: 3, md: 0 }}
        rowSpacing={3}
        sx={{
          justifyContent: "center",
          // flexWrap: "wrap",
          // gap: { xs: "140px", sm: "26px", md: "26px", lg: "90px" },
          // marginTop: { xs: "120px", sm: "160px", md: "170px", lg: "170px" },
          // flexDirection: { xs: "col", sm: "row", md: "row", lg: "row" },
          alignItems: "center",
          // padding: { xs: "10px", sm: "10px", md: "35px", lg: "35px" },
        }}
      >
        {cardDetails.map((card, index) => {
          return (
            <Grid item md={3} xs={12}>
              <Link to="/services" className="custom-link">
                <ServicesCard
                  lastIndex={cardDetails.length - 1}
                  ind={index}
                  id={card.id}
                  sx={{ backgroundColor: "#E0F2F3" }}
                  hoverIcon={card?.hoverIcon}
                  icon={card.icon}
                  title={card.title}
                />
              </Link>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
};

export default Services;
