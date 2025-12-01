//  import React from "react";
//  import { Box, Typography, Button, Grid, Paper } from "@mui/material";
//  import CustomCard from "src/Component/card-components/custom-cardFormController";
//  import Cta from "src/Component/card-components/Cta";
  


//   const rankingsData = [
//     // { id: 1, rank: "600-800", title: "NAAC A++ & NBA Accredited" },
//     // { id: 2, rank: "601-800", title: "Ranked 2nd in Haryana among Outlook India's Top 100 Private Engineering Institutes (2022)" },
//     // { id: 3, rank: "500", title: "Holds a QS I-Gauge overall Gold rating" },
   
//   ];
  
//   const WhyChooseUniversities = () => {
//     return (
//       <Box sx={{ textAlign: "center", backgroundColor: "#e6f9fc", py: 6 }}>
//         <Typography variant="h4" fontWeight="bold" color="teal" gutterBottom>
//           ~Why Choose This University~
//         </Typography>
//         <Grid container spacing={4} justifyContent="center" sx={{mb:2}}>
//           {rankingsData.map((item) => (
//             <Grid item key={item.id} xs={12} sm={6} md={3}>
//               <Paper
//                 elevation={3}
//                 sx={{
//                   width: 150,
//                   height: 150,
//                   borderRadius: "50%",
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   mx: "auto",
//                   border: "2px solid teal",
//                   backgroundColor: "white",
//                 }}
//               >
//                 <Typography variant="h6" color="teal">
//                   {item.rank}
//                 </Typography>
//               </Paper>
//               <Typography mt={2} variant="body1">
//                 {item.title}
//               </Typography>
//             </Grid>
//           ))}
//         </Grid>
//         <Cta/>
//       </Box>
//     );
//   };
  
//   export default WhyChooseUniversities;
  