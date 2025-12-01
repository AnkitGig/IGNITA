import {
  Box,
  Card,
  CardActions,
  CardMedia,
  Typography,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ButtonComponent from "../content-component/ButtonComponent";
import { Icon } from "@iconify/react";
import moment from "moment";

const NewsCard = ({ data, imageheight, imagewidth }) => {
  const [expanded, setExpanded] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
   
  const handleReadMoreClick = (data) => {
    // navigate(`/blogdetails/${data.slugUrl}`,{state:{data}});
    window.open(data.slugUrl, "_blank");
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleShowLessClick = () => {
    setExpanded(false);
  };

  const changeHTMLToText = (data) => {
    const parser = new DOMParser();
    const p = parser.parseFromString(data,"text/html").body.textContent.trim() || "";
    return p===undefined ? "":p.split(/\s+/).slice(0, 10).join(" "); 
  }

  useEffect(()=>{
    if(data?.description)changeHTMLToText(data?.description)
  },[data])
  
  return (
    <>
      <Card
        sx={{
          width: { xs: "320px", md: "360px" },
          padding: "0 !important",
          height: expanded ? "auto" : "400px",
          marginBottom: "25px",
          marginRight: "20px",
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)", 
        }}
      >
        <Box>
          <CardMedia
            component="img"
            width={imagewidth ?? "100%"}
            height={imageheight ?? "200px"}
            image={data?.image}
            alt="news image"
          />
          <Box
            sx={{
              padding: "15px",
              marginTop: "7px",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "#00999E",
                fontSize: "13px",
                fontWeight: "500",
                textAlign: "left",
              }}
            >
              {data?.date && moment(data?.date).format("DD MMM YYYY") }
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontSize: "16px",
                textAlign: "justify",
                fontWeight: "600",
                marginBottom: "10px",
              }}
            >
              {data?.title.split(/\s+/).slice(0, 5).join(" ")}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: "13px",
                margin: "5px 0",
                textAlign: "justify",
              }}
            >
              
              {
               data?.description&& changeHTMLToText(data?.description)
                }
            </Typography>
            {!expanded && (
              <ButtonComponent
                fontSize="14px"
                padding="10px 20px"
                onClick={() => handleReadMoreClick(data)}
                icon={<Icon icon="fluent:arrow-right-28-regular" />}
                text="Read More"
              />
            )}
            {expanded && !data?.url && (
              <Typography
                variant="body2"
                sx={{
                  fontSize: "13px",
                  margin: "5px 0",
                  textAlign: "justify",
                }}
              >
                {data?.content}
              </Typography>
            )}
          </Box>
        </Box>

        <CardActions>
          <Box sx={{ padding: "10px" }}>
            {expanded && !data?.url && (
              <ButtonComponent
                fontSize="14px"
                padding="0px 20px"
                onClick={handleShowLessClick}
                icon={<Icon icon="fluent:arrow-right-28-regular" />}
                text="Show Less"
              />
            )}
          </Box>
        </CardActions>
      </Card>

      {/* Dialog for Description */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: "800" }}>
          {data?.title}
          <IconButton
            aria-label="close"
            onClick={handleCloseDialog}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <Icon icon="eva:close-fill" />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Typography
            variant="body2"
            sx={{
              textAlign: "justify",
              fontSize: "14px",
            }}
          >
            {data?.description}
          </Typography>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default NewsCard;
