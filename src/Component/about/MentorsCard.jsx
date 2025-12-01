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
import "../../index.css";

const MentorsCard = ({ id, icon, name, role, about }) => {
  return (
    <div>
      <Card
        sx={{
          width: { xs: "100%", sm: 320, md: 230, lg: 250 },
          "&:hover": {
            "& .MuiIconButton-root, & .MuiTypography-root": {}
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
              padding: "16px 16px 0 16px"
            }}
          >
            <img
              src={icon}
              alt="heroImg1"
              loading="lazy"
              style={{
                width: "100%",
                height: "100%",
                transformOrigin: "0 0",
                borderRadius: 8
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
                fontSize: 20,
                fontWeight: "700",
                lineHeight: "30px",
                wordWrap: "break-word"
              }}
            >
              {name}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                color: "#6B7280",
                fontSize: 16,
                fontFamily: "Poppins",
                fontWeight: "400",
                lineHeight: "24px",
                wordWrap: "break-word"
              }}
            >
              {role}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                color: "#6B7280",
                fontSize: 16,
                fontFamily: "Poppins",
                fontWeight: "400",
                lineHeight: "24px",
                wordWrap: "break-word",
                paddingTop: "10px"
              }}
            >
              {about}
            </Typography>
          </CardContent>

          <CardActions
            disableSpacing
            sx={{
              display: "flex",
              justifyContent: "start",
              alignItems: "start"
            }}
          >
            <IconButton
              aria-label="add to favorites"
              sx={{
                color: "#6B7280",
                width: "18px",
                padding: "10px 15px"
              }}
            >
              <XIcon />
            </IconButton>
            <IconButton
              aria-label="share"
              sx={{
                color: "#6B7280",
                width: "18px",
                padding: "10px 15px"
              }}
            >
              <FacebookOutlinedIcon />
            </IconButton>
            <IconButton
              aria-label="share"
              sx={{
                color: "#6B7280",
                width: "18px",
                padding: "10px 15px"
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

export default MentorsCard;
