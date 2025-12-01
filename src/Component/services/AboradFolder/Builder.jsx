import React from 'react';
import { Box, Typography, Button } from "@mui/material";
import Build from "../../../asset/builder_abroad.svg"

const Builder = () => {
  return (
    <Box
    sx={{
      width: { xs: "100%", sm: "662px" }, // Full width on small screens, fixed width on large screens
      height: { xs: "auto", sm: "439px" }, // Adjust height for smaller screens
      padding: "32px 32.04px 13px 33.96px",
      borderRadius: "10px",
      border: "1px",
      opacity: "1", // Set opacity to 1
      backgroundColor: "#E2FEFF",
      margin: "12px",
      marginLeft: { sm: "34px" },
      border: "1px solid #ccc",
    }}
  >
     <Typography variant="h4" align="center" gutterBottom sx={{ fontSize: { xs: "24px", sm: "32px" } }}>
     Profile Building
      </Typography>
      <Typography variant="subtitle2" align="center" gutterBottom sx={{ fontSize: { xs: "14px", sm: "16px" } }}>
        Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor sit amet consectetur.
      </Typography>

    <Box
      sx={{
        width: { xs: "100%", sm: "570px" }, // Full width on small screens, fixed width on larger screens
        height: "265px",
        padding: "16px",
        borderRadius: "20px",
        border: "1px solid #ccc",
        backgroundColor: "#FFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: "8px",
        marginLeft: { xs: "0", sm: "7px" }, // Margin adjustment for small and larger screens
      }}
    >
   <Typography
        variant="h1"
        sx={{
          fontSize: "32px",
          fontWeight: "bold",
          color: "#FF0000",
        }}
      >
        <img src={Build} alt="wrong" />
       <Box
       sx={{

       }}
       >
<Typography
variant='h6'
color='#606060'
fontSize={25}
fontWeight={600}
sx={{
  fontStyle:'Poppins'
  }}
>
Download your updated Profile Document
</Typography>
<Typography
variant='body1'
color='#9BA1B2'
marginTop={-0.5}
sx={{
  opacity:.8
}}
>
Your Profile building Document 
</Typography>
       </Box>

       <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#00999E",
                    mt: 2,
                    "&:hover": {
                      backgroundColor: "#007f80",
                      color: "#fff",
                    },
                  }}
                >                
  View Profile Building
</Button>

      </Typography>
        </Box>
        </Box>
  )
}

export default Builder