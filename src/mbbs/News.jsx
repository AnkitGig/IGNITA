import { Box, Container, IconButton, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import NewsCard from "src/Component/card-components/NewsCard";
import Header from "src/Component/content-component/Header";

export default function NewsComponent() {
  const [scrollData, setScrollData] = useState([]);

  const fetchAllScrollData = async () => {
    try {
      let response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}blogs/web`,
        {
          headers: {
            Authorization: `${sessionStorage.getItem("authToken")}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.success) {
        setScrollData(response.data.data);
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchAllScrollData();
  }, []);

  const settings = {
    arrow: true,
    slidesToShow: scrollData.length >= 3 ? 3 : scrollData.length,
    slidesToScroll: 1,
    infinite: true,
    autoplay: scrollData.length >= 3 ? true : false,
    dots: true,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: scrollData.length >= 3 ? 3 : scrollData.length,
          slidesToScroll: 1,
          infinite: true,
          autoplay: true,
          dots: true,
          speed: 2000,
          autoplaySpeed: 2000,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: scrollData.length >= 2 ? 2 : scrollData.length,
          slidesToScroll: 1,
          initialSlide: scrollData.length >= 2 ? 2 : scrollData.length,
          autoplay: true,
          speed: 3000,
          autoplaySpeed: 3000,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: true,
          speed: 2000,
          autoplaySpeed: 2000,
        },
      },
    ],
  };

  return (
    <Box
      id="blog-section"
      sx={{
        position: "relative",
        width: "100%",
        padding: "50px 0",
        overflow: "hidden", // Prevent horizontal scrolling
        backgroundColor: "#f9f9f9", // Optional background color
      }}
    >
      <Container maxWidth="lg">
        <Header
          color="#00999e"
          textAlign="center"
          content="Blogs & Newsletters"
        />
        {scrollData?.length > 0 || scrollData ? (
          <Box
            sx={{
              my: 2,
              alignItems: "center",
              overflow: "hidden", // Ensure no overflow from Slider
            }}
          >
            <Slider {...settings}>
              {/* NewsData replace by scrollData */}
              {scrollData?.map((news, index) => (
                <NewsCard key={index} data={news} />
              ))}
            </Slider>
            <Box>
              <IconButton
                onClick={() =>
                  window.open("https://blog.taksheela.com/", "_blank")
                }
              >
                More <ArrowForwardIosRoundedIcon />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <Box sx={{ textAlign: "center", padding: "20px" }}>
            <Typography variant="h6" color="textSecondary">
              No Blogs or Newsletters available at the moment..!
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}
