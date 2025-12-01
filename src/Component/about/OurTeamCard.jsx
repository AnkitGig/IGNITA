import React from 'react'

import Typography from '@mui/material/Typography';

import '../../index.css';
import Box from '@mui/material/Box';

const OurTeamCard = ({ id, icon, name, greeting, message }) => {
  return (
    <div>
    <Box
      sx={{
        // maxWidth: {xs:"100%",sm:220,md:220,lg:250 },
        transition: '#00999e 0.3s ease',
        backgroundColor: 'transparent',
        '&:hover': {
          '& .MuiIconButton-root, & .MuiTypography-root': {
          },
        },
        // margin: "auto",
       
      }}
    >
      <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        alignItems: "center",
        padding: '30px 20px',
        backgroundColor: '#fff',
        margin: '10px',
        borderRadius: '10px',
      }}
      >

      {/*   <IconButton sx={{
          boxShadow: '0px 0px 10px rgba(139, 210, 160, 0.40)',
          // margin: "20px auto auto auto",
        }}>
          < img
            src={icon}
            alt="heroImg1"
            loading="lazy"
            style={{
                width: "100%",
            }}
          />

          </IconButton> */}

        <Box
        >
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              color: "#00999E",
              fontSize: "20px",
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "125.259%",
            }}>
            {name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
                color: 'black',
                fontSize: 18,
                fontWeight: '400',
                wordWrap: 'break-word',
                padding: " 20px 0 "
            }}
          >
            {greeting}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
                color: 'black',
                fontSize: 18,
                fontWeight: '400',
                wordWrap: 'break-word'
            }}
          >
            {message}
          </Typography>
        </Box>
      </Box>
    </Box>
  </div>
  )
}

export default OurTeamCard;