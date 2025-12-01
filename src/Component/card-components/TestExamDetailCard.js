import React from "react";
import { Box, Card, Typography } from "@mui/material";

const TestDetailCard = ({ data }) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
      }}
    >
      <Card
        sx={{
          width: "200px",
          height: "200px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          wordWrap: "wrap",
          padding: "20px 0",
          textAlign: "center",
          fontWeight: "400",
          fontSize: "12px",
          cursor: "pointer"
        }}
      >
        <img src={data.img} alt={data.title} width={"70px"} />
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: "600",
            fontFamily: "Poppins",
            padding: "10px"
          }}
        >
          {data?.title}
        </Typography>
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: "400",
            fontFamily: "Poppins",
            padding: "0px 6px"
          }}
        >
          {data?.content}
        </Typography>
      </Card>
    </Box>
  );
};

export default TestDetailCard;
