/* eslint-disable no-unused-vars */
import { Grid } from "@material-ui/core";
import { Typography, Container, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import icon1 from "../../asset/founder.svg";

import MentorsCard from "./MentorsCard";
import Box from "@mui/material/Box";
import Slider from "react-slick";

const Mentors = () => {
  const theme = useTheme();
  const isSmScreen = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const isFullScreen = useMediaQuery((theme) => theme.breakpoints.down("lg"));
  const isMediumScreen = useMediaQuery((theme) => theme.breakpoints.down("md"));

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: isSmScreen ? 1 : 4,
    slidesToScroll: 3,
    arrows: false,
    autoPlay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  const mentorsCardData = [
    {
      id: 1,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
      about: "Worem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 2,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
      about: "Worem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 3,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
      about: "Worem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 4,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
      about: "Worem ipsum dolor sit amet, consectetur adipiscing elit."
    }
  ];
  return (
    <Box style={{ padding: "40px 0" }}>
      <Container>
        <Grid
          container
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          direction="column"
        >
          <Typography
            variant="h1"
            gutterBottom
            sx={{
              color: "#000",
              fontSize: { xs: "36px", sm: "42px", md: "47px", lg: "47px" },
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "normal",
              textTransform: "capitalize",
              textAlign: "center"
            }}
          >
            Mentors
          </Typography>
          <Typography
            variant="subtitle1"
            gutterBottom
            sx={{
              color: "#1E1E1E",
              fontSize: { xs: "14px", sm: "18px", md: "20px", lg: "19px" },
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "1.5",
              textTransform: "capitalize",
              textAlign: "center",
              width: "100%",
              margin: "auto"
            }}
          >
            Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis.
          </Typography>

          <Container
            style={{
              height: "100%",
              padding: "60px 0",
              justifyContent: isSmScreen
                ? "center"
                : isMediumScreen
                ? "center"
                : "space-between",
              alignItems: "center"
            }}
          >
            {" "}
            <div
              style={{
                gap: "2rem",
                justifyContent: "center",
                margin: "auto"
              }}
            >
              {" "}
              <Slider {...settings}>
                {mentorsCardData.map((card) => (
                  <MentorsCard
                    key={card.id}
                    id={card.id}
                    icon={card.icon}
                    name={card.name}
                    role={card.profession}
                    about={card.about}
                  />
                ))}
              </Slider>
            </div>
          </Container>
        </Grid>
      </Container>
    </Box>
  );
};

export default Mentors;
