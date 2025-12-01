import { Box, Card, CardActionArea, CardMedia, Container, Grid, Icon, Typography } from '@mui/material'
import React from 'react'
import Slider from 'react-slick';
import ButtonComponent from 'src/Component/content-component/ButtonComponent';
import Header from 'src/Component/content-component/Header';
import testChooseUsData from 'src/json/testChooseUsData';
import webinar from '../asset/news.svg'
import img from '../asset/mainNews.svg'


const NewsUpdate = () => {
    var settings = {
        dots: true,
        infinite: true,
        arrow: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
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
                }
            },
            {
                breakpoint: 800,
                settings: {

                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2,
                    speed: 2000,
                    autoplaySpeed: 2000,
                }
            },
            {
                breakpoint: 500,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    speed: 3000,
                    autoplaySpeed: 2000,
                }
            },

        ]

    };
    return (
        <Box pt={6} pb={8} sx={{ backgroundColor: "#effdff" }}>

            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        margin: "30px 0",
                    }}
                >
                    <Header
                        content={"News & Updates"}
                        textAlign={{ md: "center", sm: "left", xs: "left" }}
                        fontSize={"36px"}
                    />
                </Box>
                <Grid
                    container

                >
                    <Grid item md={5} sm={12} xs={12}> <Box sx={{ borderRadius: "10px", width: "400px" }}><img src={img} alt='news_image' width={"100%"} /></Box> </Grid>
                    <Grid item md={7} sm={12} xs={12} > <Slider {...settings} >
                        {testChooseUsData?.map((eligibility, index) => {
                            return (
                                <>
                                    <Card
                                        sx={{
                                            width: "250px",
                                            height: "400px",
                                            padding: "0 !important",
                                            marginBottom: "25px",
                                            position: "relative",
                                        }}
                                    >
                                        <CardActionArea>
                                            <CardMedia sx={{ padding: "10px" }}
                                                component="img"
                                                height="150"
                                                image={webinar}
                                                alt="green iguana"
                                            />
                                            <Box
                                                sx={{
                                                    padding: "10px",
                                                    marginTop: "7px",
                                                }}
                                            >

                                                <Typography variant='h5'
                                                    sx={{
                                                        fontSize: "15px",
                                                        fontWeight: "500"
                                                    }}
                                                >
                                                    {"Lorem ipsum dolor sit amet consectetur. Aliquam nulla tellus sed in non amet."}
                                                </Typography>

                                            </Box>
                                        </CardActionArea>

                                        <Box sx={{
                                            position: "absolute",
                                            bottom: "10px",
                                            left: "50%",
                                            transform: "translateX(-50%)", // Center horizontally
                                        }}>

                                            <ButtonComponent
                                                fontSize="13px"
                                                padding="10px 5px"
                                                href="/"
                                                width={"150px"}
                                                height={"35px"}
                                                icon={<Icon icon="fluent:arrow-right-28-regular" />}
                                                text="Read More"
                                            />
                                        </Box>

                                    </Card>

                                </>
                            );
                        })}
                    </Slider>
                    </Grid>

                </Grid>

            </Container>
        </Box>
    )
}

export default NewsUpdate
