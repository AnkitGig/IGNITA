import { Icon } from '@iconify/react';
import { Box, Container, IconButton } from '@mui/material';
import React, { useRef } from 'react'
import Slider from "react-slick";

  
const SliderComponent = ({images}) => {
    const sliderRef = useRef();
    const settings = {
        dots:false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows : false,
      };
  return (
    <>
    <Container maxWidth={'sm'}
 
    >
      <Box>
    <Slider {...settings} ref={sliderRef}>
    {
        images?.map((img, index)=>{
            return <>
                <Box
                sx={{
                    display:"flex",
                    justifyContent : "center",
                }}>
                  <img
                    src={`${img}`}
                    alt={`slider doctor img${index}`}
                    width= "300px"
                    height= "400px"
                    object-fit="cover"
                  />
                </Box>
            </>
        })
    }
    </Slider>
  <Box sx={{display:'flex', justifyContent:"space-between", position:"relative"}}>
        <IconButton className="slider_box1"  onClick={() => sliderRef.current.slickPrev()}
        sx={{
            border : "2px solid #00999E",
            width : {xs:"30px",sm:'50px'},
            height : {xs:"30px",sm:'50px'},
            borderRadius : "50%",
            backgroundColor : "#e7f4fa",
            position:'absolute',
            bottom: "166px",
            left:'-10px'
        }}
        >
          <Icon icon="ep:back" width={30} heigth={30} />
        </IconButton>
        <IconButton className="slider_box2" onClick={() => sliderRef.current.slickNext()}
         sx={{
            border : "2px solid #00999E",
            width : {xs:"30px",sm:'50px'},
            height : {xs:"30px",sm:'50px'},
            borderRadius : "50%",
            backgroundColor : "#e7f4fa",
            position:'absolute',
            bottom: "166px",
            right: "-10px",
        }}
        >
          <Icon icon="grommet-icons:link-next" width={24} heigth={24} />
        </IconButton>
      </Box>
      </Box>
    </Container>
    </>
  )
}

export default SliderComponent