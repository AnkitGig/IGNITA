import { Box, Container, Grid, Typography } from "@mui/material";
import React from "react";
import OurServicesCard from "./OurServicesCard";
import ourserviceshomedata from "src/json/ourserviceshomedata";
import { useNavigate } from "react-router";
import Header from "src/Component/content-component/Header";

const imageBaseUrl = process.env.REACT_APP_IMAGE_URL;

const icon = imageBaseUrl + "homecounselling.png";

const OurServices = () => {
  const navigate = useNavigate();
  const handleNavigation = (path) => {
    window.scrollTo(0, 0);
    navigate(path);
  };
  return (
    <Box
      sx={{
        backgroundColor: "#ffffff",
        padding: {
          xs: "20px 0px",
          sm: "30px 0",
          md: "50px 0",
          lg: "50px 0",
        },
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <Box sx={{ mb: "20px" }}>
        <Header color="#00999e" textAlign="center" content="Our Services" />
      </Box>
      <Container>
        <Grid
          container
          width={"100%"}
          padding={"0 20px"}
          sx={{
            display: "flex",
            justifyContent: { md: "space-evenly", sm: "center", xs: "center" },
          }}
          spacing={1}
        >
          {ourserviceshomedata?.map((item, index) => (
            <>
              <Grid
                item
                md={5}
                sm={12}
                xs={12}
                display={"flex"}
                justifyContent={"center"}
                m="auto"
              >
                <OurServicesCard data={item} id={index + 1} />
              </Grid>
            </>
          ))}
        </Grid>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "50px",
            cursor: "pointer",
          }}
          onClick={() => handleNavigation("/")}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={icon}
              alt=""
              style={{
                width: "80px",
                height: "80px",
              }}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              paddingLeft: "20px",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                fontSize: { md: "26px", sm: "20px", xs: "18px" },
              }}
            >
              Don’t Know What to do ?
            </Typography>
            <Typography
              variant="h4"
              sx={{
                color: "#00999E",
                fontWeight: "600",
                textAlign: "center",
                fontSize: { md: "36px", sm: "26px", xs: "22px" },
              }}
            >
              Get free Counselling
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default OurServices;
