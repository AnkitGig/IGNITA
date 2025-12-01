import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import { CardActionArea } from "@mui/material";
import CardActions from "@mui/material/CardActions";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const FounderCard = ({ id, icon, name, role }) => {
  return (
    <div>
      <Card
        sx={{
          width: { xs: "90%", sm: "80%", md: "80%", lg: "80%" },
          transition: "#00999e 0.3s ease",
          "&:hover": {
            backgroundColor: "#00999e",
            "& .MuiIconButton-root, & .MuiTypography-root": {
              color: "white"
            }
          },
          margin: "auto"
        }}
      >
        <CardActionArea>
          <IconButton
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              margin: "auto",
              boxShadow: "0px 0px 10px rgba(139, 210, 160, 0.40)"
            }}
          >
            <img
              src={icon}
              alt="heroImg1"
              loading="lazy"
              style={{
                borderRadius: "50%"
              }}
            />
          </IconButton>

          <CardContent>
            <Typography
              gutterBottom
              variant="h5"
              component="div"
              sx={{
                color: "#00999E",
                textAlign: "center",
                fontSize: "20px",
                fontStyle: "normal",
                fontWeight: 700,
                lineHeight: "125.259%"
              }}
            >
              {name}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                textAlign: "center",
                color: "#00999E"
              }}
            >
              {role}
            </Typography>
          </CardContent>

          <CardActions
            disableSpacing
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <IconButton
              aria-label="add to favorites"
              sx={{
                color: "#00999e"
              }}
            >
              <XIcon />
            </IconButton>
            <IconButton
              aria-label="share"
              sx={{
                color: "#00999e"
              }}
            >
              <FacebookOutlinedIcon />
            </IconButton>
            <IconButton
              aria-label="share"
              sx={{
                color: "#00999e"
              }}
            >
              <LinkedInIcon />
            </IconButton>
          </CardActions>
        </CardActionArea>
      </Card>
    </div>
  );
};

export default FounderCard;
