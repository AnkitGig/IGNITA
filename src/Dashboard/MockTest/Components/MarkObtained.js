import { Box, Typography, Card, CardContent } from "@mui/material";
import React from "react";

import MainHeader from "src/Component/content-component/MainHeader";

const MarkObtainedcard = () => {
  return (
    <Box sx={{ padding: "10px" }}>
      <MainHeader
        content={"Over All Marks Obtained"}
        fontWeight={"550"}
        fontSize={"28px"}
      />
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        sx={{
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "8px",
          // Media query for mobile screens
          "@media (max-width: 600px)": {
            flexDirection: "column", // Stack items vertically on small screens
            alignItems: "stretch" // Make items fill the width
          }
        }}
      >
        <ScoreCard title="Total Correct" score="10 Points" color="#00ACC1" />
        <ScoreCard title="Unanswered" score="4 Points" color="#FFB300" />
        <ScoreCard title="Incorrect" score="6 Points" color="#E53935" />
        <ScoreCard
          title="Total Score Marks"
          score="12/20 Points"
          color="#000"
        />
      </Box>
    </Box>
  );
};

export default MarkObtainedcard;

const ScoreCard = ({ title, score, color }) => {
  return (
    <Box>
      {/* <Typography variant="subtitle3" textAlign={"center"}>
          {title}
        </Typography> */}
      <MainHeader
        content={title}
        fontWeight={"550"}
        fontSize={"15px"}
        color={"#545454"}
        textAlign={"center"}
      />
      <Card
        variant="outlined"
        sx={{
          paddingTop: "10px",
          borderColor: color,
          borderWidth: 2,
          // // width: "150px",
          height: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center"
        }}
      >
        <CardContent>
          <Typography variant="h7" sx={{ color }}>
            {score}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};
