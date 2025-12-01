import { Box, Typography } from '@mui/material'
import React from 'react'

const CompaniesCard = ({ item }) => {
  return (
    <Box mt={10} sx={{ position: "relative", height: "240px", width: "220px", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", backgroundColor: "#ffffff", boxShadow: "0 2px 2px rgba(0,0,0,0.7)", borderRadius: "7px" }}
    >
      <Box sx={{ width: "110px" }}>
        <img src={item.Image} alt='' width={"100%"} />
      </Box>
      <Box pt={2} sx={{ display: "flex", justifyContent: "center", color: "#00999E" }}>
        <Typography sx={{ fontSize: "20px", fontWeight: "600", textAlign: "center" }}>
          {item.title}
        </Typography>
      </Box>
      {/* <Box sx=
        {{ position: "absolute", right: "-10px", top: "-10px", height: "40px", width: "40px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#ffffff", boxShadow: "0 2px 2px rgba(0,0,0, 0.4)" }}
      >
        <Typography sx={{ fontSize: "25px", color: "#00999E", fontWeight: "600" }}>{item.id}</Typography>
      </Box> */}


    </Box>
  )
}

export default CompaniesCard
