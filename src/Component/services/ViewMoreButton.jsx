/* eslint-disable no-unused-vars */
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import {
    Box,
    Button,
    Card,
    Typography
} from "@mui/material";
import { useState } from "react";



const ViewMoreButton = ({ item, index }) => {
  const [hoveredStep, setHoveredStep] = useState(null);
  const [isStackOpen, setIsStackOpen] = useState(false);

  const [data, setData] = useState(null);

  const handleViewMoreClick = () => {
    setIsStackOpen((prevIsStackOpen) => !prevIsStackOpen);
    setData(item.services);
  };

  return (
    <>
      <Box
        justifyContent="center"
        alignItems="center"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
        key={item.id}
      >
        <Box
          sx={{
            borderRadius: "50%",
            color: "#00999e",
            position: "absolute",
            right: -20,
            top: -20,
            zIndex: 9,
          }}
        >
          <Typography
            sx={{
              backgroundColor: "#fff",
              borderRadius: "50%",
              fontSize: "18px",
              fontWeight: "bold",
              padding: "8px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "28px",
              height: "28px",
                         }}
          >
            {item?.id}
          </Typography>
        </Box>
        <Card
          sx={{
            width: 200,
            height: 200,
            borderTopWidth: "50%",
            "&:hover": {
              backgroundColor: "#00999e",
              color: "white",
              zIndex: 1,
            },
          }}
          onMouseEnter={() => setHoveredStep(item.id)}
          onMouseLeave={() => setHoveredStep(null)}
        >
          <Box padding={2}>
            <img
              alt="Hexagon_Image"
              src={hoveredStep === item.id ? item?.hoverIcon : item?.icon}
            />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, padding: 1 }}>
              {item?.title}
            </Typography>
          </Box>
        </Card>
        <Box>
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
            endIcon={
              isStackOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
            }
            onClick={() => handleViewMoreClick()}
          >
            View More
          </Button>
        </Box>
      </Box>


      {/* {isStackOpen && (
      <Container>
        <Box display="flex" justifyContent="flex-end" mr={12} p={2}>
          <img src={dottedline} alt="dotted-line" />
        </Box>
      </Container>
        )} */}

        {/* {isStackOpen && (
      <Container>

          <Stack
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: { xs: "10px", sm: "10px", md: "10px", lg: "20px" },
              flexDirection: {
                xs: "col",
                sm: "row",
                md: "row",
                lg: "row",
              },
              alignItems: "center",
              backgroundColor: "#fff",
              padding: " 20px 0",
            }}
          >
            {data.map((card) => (
              <ViewMore key={card.id} service={card.service} />
            ))}
          </Stack>
      </Container>

        )} */}
    </>
  );
};

export default ViewMoreButton;
