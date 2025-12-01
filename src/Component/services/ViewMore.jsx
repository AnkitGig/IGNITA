/* eslint-disable no-unused-vars */
import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { forwardRef } from "react";

const ViewMore = ({ service, isLast }, ref) => {
const theme = useTheme();
const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));

return (
  <>
    <Box
      sx={{
        backgroundColor: "#00999E",
        color: "#fff",
        width: { xs: "90%", sm: "80%", md: "80%", lg: "80%" },
        transition: "#00999e 0.3s ease",
        margin: "auto",
      }}
      ref={ref} // Forward the ref to the outermost Box element
    >
      <Box padding={2}>
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: "16px" }}>
            {service}
          </Typography>
        </Box>
      </Box>
    </Box>
    {!isLast && (
      <Box
        sx={{
          color: "#00999E",
        }}
      >
        {isSmallScreen ? <KeyboardArrowDownIcon /> : <ArrowForwardIosIcon />}
      </Box>
    )}
  </>
);
};

export default forwardRef(ViewMore);
