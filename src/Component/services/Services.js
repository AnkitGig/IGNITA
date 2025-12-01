import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../../globle.css";
import {
  Box,
  // Button,
  // Card,
  // CardContent,
  // CardMedia,
  // Stack,
  Typography,
  createTheme,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ServiceImg from "../../asset/ServiceImage.png";
// import { Badge } from "@material-ui/core";

import { Container, Grid } from "@material-ui/core";
import Roadmap from "./Roadmap";
import { useEffect } from "react";

const Services = () => {
  // const [isHovered, setIsHovered] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));

  const largeScreen = createTheme({
    breakpoints: {
      values: {
        xxl: 1920,
      },
    },
  });
  const isLargeScreen = useMediaQuery(largeScreen.breakpoints.up("xxl"));
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Navbar />
      <Box>
        <Container
          maxWidth={isLargeScreen ? "xl" : "lg"}
          sx={{
            padding: "50px 0",
            height: "auto",
            width: "100%",
          }}
        >
          <Grid
            container
            spacing={isSmallScreen ? 2 : 8}
            display="flex"
            justifyContent="space-between"
            direction={
              isSmallScreen
                ? "column-reverse"
                : isMediumScreen
                ? "column-reverse"
                : "row"
            }
            style={{
              height: "100%",
              padding: "40px 0",
            }}
          >
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <Box>
                <Box
                  sx={{
                    backgroundColor: "#F1FEFF",
                    boxShadow:
                      "8px 8px 16px 8px #F1FEFF, 6px 6px 20px 6px #F1FEFF",
                    padding: "20px",
                  }}
                >
                  <Typography
                    variant="h5"
                    textTransform="capitalize"
                    sx={{
                      color: "#00999E",
                      fontSize: {
                        xs: "30px",
                        sm: "27px",
                        md: "40px",
                        lg: "40px",
                      },
                      fontStyle: "normal",
                      fontWeight: 600,
                      lineHeight: {
                        xs: "50px",
                        sm: "50px",
                        md: "80px",
                        lg: "100px",
                      },
                      textTransform: "capitalize",
                    }}
                  >
                    ~Signature Offerings~
                  </Typography>
                  <Typography
                    mt={2}
                    sx={{
                      color: "#1F1C14",
                      fontSize: {
                        xs: "18px",
                        sm: "16px",
                        md: "17px",
                        lg: "18px",
                        xl: "27px",
                      },
                      fontWeight: "400",
                      lineHeight: {
                        xs: "28px",
                        sm: "24px",
                        md: "24px",
                        lg: "28px",
                        xl: "46px",
                      },
                      wordWrap: "break-word",
                    }}
                    className="text-justify-hyphen-none"
                  >
                    We have divided Taksheela’s major offerings into four main
                    broad categories which include Personalised Mentoring,
                    Career Mapping, Admission Services & Post-Enrollment
                    Support. Our goal is to offer comprehensive support to
                    students which covers various aspects, from analyzing
                    students' profiles to assisting with exams, application
                    materials, and even practical matters like travel and
                    accommodation. This all-encompassing approach empowers
                    students to navigate the complex process of pursuing
                    education abroad.
                  </Typography>
                </Box>
                {/* <Box sx={{
                  padding: "20px"
                }}>
                <Button variant='contained' sx={{
                  backgroundColor: '#00999E', marginTop: 3,
                  '&:hover': {
                    backgroundColor: '#007f80',
                    color: '#fff',
                  },
                }} >Learn More</Button>
              </Box> */}
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <img
                src={ServiceImg}
                alt="tie-service"
                style={{
                  width: isLargeScreen ? "80%" : "100%",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Roadmap />

      <Footer />
    </>
  );
};

export default Services;
