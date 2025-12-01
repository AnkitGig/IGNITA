
import { Grid } from '@material-ui/core'
import { Typography, Container, useTheme, useMediaQuery } from '@mui/material'
import React from 'react'
import icon1 from '../../asset/founder.svg';

import FounderCard from './FounderCard';
import Box from '@mui/material/Box';
import Slider from "react-slick";
import { ArrowForwardIos, ArrowBackIos } from '@mui/icons-material';


const Founder = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: isSmallScreen ? 1 : 4,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,

        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,

        },
      },
    ],
  };
  const CustomNextArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="custom-arrow custom-next"
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "50%",
          background: "white",
          padding: "14px",
          marginLeft: "20px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        onClick={onClick}>
        <ArrowForwardIos />
      </div>
    );
  };

  const CustomPrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="custom-arrow custom-prev"
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "30%",
          background: "white",
          padding: "14px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginRight: "20px",
        }}
        onClick={onClick}>
        <ArrowBackIos />
      </div>
    );
  };
  const valueCardData = [
    {
      id: 1,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
    },
    {
      id: 2,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
    },
    {
      id: 3,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
    },
    {
      id: 4,
      icon: icon1,
      name: "Yuliya Malysh",
      profession: "CTO and  Co-founder",
    },
  ];
  return (
    <Box
      style={{ width: '100%', height: '100%', opacity: 0.85, background: '#DFDFDF', padding: "40px 0" }}
    >
      <Container

      >
        <Grid container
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
              textAlign: "center",
            }}
          >
            Founder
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
              width: { xs: "100%", sm: "80%", md: "80%", lg: "50%" },
              margin: "auto"
            }}
          >
            Install our top-rated dropshipping app to your e-commerce site and get access to US Suppliers, AliExpress vendors, and the best.
          </Typography>

          <Container
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            style={{
              height: "100%",
              padding: "60px 0"
            }}
          >
            <div
              style={{
                gap: "2rem",
                justifyContent: "center",
                margin: "auto",
              }}
            >
              <Slider {...settings} nextArrow={<CustomNextArrow />} prevArrow={<CustomPrevArrow />}>
                {valueCardData.map((card) => (
                  <FounderCard
                    key={card.id}
                    id={card.id}
                    icon={card.icon}
                    name={card.name}
                    role={card.profession}
                  />
                ))}
              </Slider>
              <div
                style={{
                  display: 'flex',
                  alignItems: "center",
                  padding: "30px"
                }}
              >

              </div>

            </div>
          </Container>
        </Grid>
      </Container>
    </Box>
  )
}

export default Founder;