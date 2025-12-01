// import { Icon } from '@iconify/react';
import { Box, Container, Typography } from "@mui/material";
import React from "react";
import Slider from "react-slick";
import Header from "src/Component/content-component/Header";
import NewsCardWebinar from "src/Component/card-components/NewCard-Webinar";
import { useDispatch, useSelector } from "react-redux";
import { getEventWebAsync } from "src/redux/services/eventService";
import { useEffect } from "react";

const WebinarEvent = () => {


  const { eventList } = useSelector((state) => state.events);

  const dispatch= useDispatch();

  function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short", // use "long" for full month name like "May"
      year: "numeric",
    });
  }

  const eventData = eventList?.map((item) => {
    return {
      title: item.title,
      description: item.description,
      image: item.image,
      date: formatDate(item.date),
    };
  });

  var settings = {
    dots: true,
    infinite: true,
    arrows: true,
    slidesToShow: eventData.length >= 3 ? 3 : eventData.length,
    slidesToScroll: 1,
    autoplay: eventData.length >= 3 ? true : false,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
          speed: 2000,
          autoplaySpeed: 2000,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
          speed: 2000,
          autoplaySpeed: 2000,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          speed: 3000,
          autoplaySpeed: 2000,
        },
      },
    ],
  };

  useEffect(() => {
    dispatch(getEventWebAsync());
  }, [dispatch]);

  return (
    <Box pt={6} pb={8} sx={{ backgroundColor: "#effdff", overflow: "hidden" }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            margin: "30px 0",
          }}
        >
          <Header
            content={"Webinar & Events"}
            textAlign={{ md: "center", sm: "left", xs: "left" }}
          />
        </Box>
        {eventData?.length > 0 ? (
          <Box sx={{ overflow: "hidden" }}>
            <Slider {...settings}>
              {eventData?.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    textAlign: "center",
                    overflow: "hidden",
                  }}
                >
                  <NewsCardWebinar imageheight={"230"} data={item} />
                </Box>
              ))}
            </Slider>
          </Box>
        ) : (
          <Box sx={{ textAlign: "center", padding: "20px" }}>
            <Typography variant="h6" color="textSecondary">
              No Events are available at the moment..!
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default WebinarEvent;
