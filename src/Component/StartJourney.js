import { Box, Container, Grid } from "@material-ui/core";
import { createTheme, Skeleton, useMediaQuery } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import Typography from "@mui/material/Typography";
import Slider from "react-slick";
import "react-multi-carousel/lib/styles.css";
import CustomCard from "./card-components/custom-cardFormController";
import axios from "axios";

function StartJourney() {
  // const navigate = useNavigate();
  const largeScreen = createTheme({
    breakpoints: {
      values: {
        xl: 1920,
        screenFor1: 960,
        md: 960,
        mds: 959,
      },
    },
  });
  const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery((theme) => theme.breakpoints.down("md"));
  const isLargeScreen = useMediaQuery((theme) => theme.breakpoints.down("lg"));
  const isXLargeScreen = useMediaQuery(largeScreen.breakpoints.up("xl"));

  const [startJourney, setStartJourney] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);

    axios
      .get(`${process.env.REACT_APP_BASE_URL}web-banner`, {})
      .then((response) => {
        const mappedData = response.data.data.formattedData.map(
          (item, index) => ({
            id: index + 1,
            title: item.content,
            subtitle: item.subtitle || "",
            image: item.bannerImg,
            imageSmall: item.bannerImg,
          })
        );
        setStartJourney(mappedData);
      })
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          console.error("Unauthorized: Invalid or expired token.");
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const carouselRef = useRef(null);
  const CustomDot = ({ ...rest }) => {
    const { active, index } = rest;
    return (
      <div
        onClick={() => carouselRef.current.goToSlide(index)}
        style={{
          border: active ? "3.5px solid #03999E" : "3.5px solid #8888",
          margin: 2,
          width: active ? "26px" : 0,
          borderRadius: 20,
          marginBottom: 16,
        }}
      />
    );
  };

  const settings = {
    fade: true,
    width: "100%",
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    customPaging: function (i) {
      return <CustomDot />;
    },
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: isSmallScreen
            ? "60vh"
            : isMediumScreen
            ? "70vh"
            : isLargeScreen
            ? "70vh"
            : isXLargeScreen
            ? "75vh"
            : "75vh",
        }}
      >
        <Skeleton
          variant="rectangular"
          animation="wave"
          width="100%"
          height="100%"
        />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: isSmallScreen
          ? "60vh"
          : isMediumScreen
          ? "70vh"
          : isLargeScreen
          ? "70vh"
          : isXLargeScreen
          ? "75vh"
          : "75vh",
      }}
    >
      <Slider {...settings}>
        {startJourney.map((card) => (
          <div key={card.id} style={{ width: "100vw" }}>
            <div
              style={{
                backgroundImage: isSmallScreen
                  ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("${card.imageSmall}")`
                  : `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("${card.image}")`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                flexShrink: 0,
                width: "100%",
                height: isSmallScreen
                  ? "60vh"
                  : isMediumScreen
                  ? "70vh"
                  : isLargeScreen
                  ? "70vh"
                  : isXLargeScreen
                  ? "75vh"
                  : "75vh",
                margin: "auto",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
              }}
            >
              <Container maxWidth="2560px">
                <Grid
                  container
                  style={{
                    width: "100vw",
                  }}
                >
                  <Grid
                    item
                    xxl={6}
                    xl={6}
                    lg={6}
                    md={6}
                    sm={12}
                    xs={12}
                    style={{
                      display: "flex",
                      alignItems: "start",
                    }}
                  >
                    <Container
                      style={{
                        paddingLeft: {
                          xl: "100px",
                          md: "20px",
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#fff",
                          fontSize: {
                            xs: 33.048,
                            sm: 35.048,
                            md: 38.048,
                            lg: 42.048,
                          },
                          fontStyle: "normal",
                          fontWeight: 700,
                          lineHeight: 1.3,
                          paddingTop: {
                            xs: "10px",
                            sm: "2px",
                            md: "15px",
                            lg: "20px",
                          },
                          paddingBottom: {
                            xs: "10px",
                            sm: "2px",
                            md: "15px",
                            lg: "20px",
                          },
                          paddingLeft: {
                            xs: "10px",
                            sm: "10px",
                            md: "10vh",
                            lg: "15vh",
                            xl: "20vh",
                            xxl: isXLargeScreen ? "30vh" : "15vh",
                          },
                          width: isSmallScreen
                            ? "100%"
                            : isMediumScreen
                            ? "100%"
                            : "90%",
                        }}
                      >
                        {card.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#eeeeee",
                          fontSize: { xs: 12, sm: 12, md: 20, lg: 20 },
                          fontWeight: 500,
                          lineHeight: 1.2,
                          width: "100%",
                          paddingLeft: {
                            xs: "10px",
                            sm: "10px",
                            md: "10vh",
                            lg: "15vh",
                            xl: "20vh",
                            xxl: "30vh",
                          },
                        }}
                      >
                        {card.subtitle}
                      </Typography>
                    </Container>
                  </Grid>
                </Grid>
              </Container>
            </div>
          </div>
        ))}
      </Slider>

      <Container
        sx={{
          display: { md: "none", xs: "block", lg: "none" },
        }}
      >
        <CustomCard />
      </Container>
    </Box>
  );
}

export default StartJourney;
