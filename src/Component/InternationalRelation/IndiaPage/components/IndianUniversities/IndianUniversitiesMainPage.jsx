import React from "react";
import UniversityDetails from "./universities/UniversityDetails";
import WhyChooseUniversities from "./universities/WhyChooseUniversities";
import { universityDetailsJson } from "../../IndiaPageJson";
import UniversityFeeStructure from "src/CountryPages/University/UniversityFeeStructure";
import { Box, Container, Typography } from "@mui/material";

const IndianUniversitiesMainPage = () => {
  return (
    <div>
      <Box sx={{ padding: "30px 0" }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          color="teal"
          gutterBottom
          textAlign={"center"}
        >
          ~University Details~
        </Typography>
        <Container maxWidth="1024px">
          <UniversityDetails data={universityDetailsJson} />
        </Container>
      </Box>
      <WhyChooseUniversities />
      <UniversityFeeStructure />
    </div>
  );
};

export default IndianUniversitiesMainPage;
