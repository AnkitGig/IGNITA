import { Typography } from "@mui/material";
import React, { useState } from "react";


export default function ReadMoreOne({ children }) {
  const text = children;
  const [isReadMore, setIsReadMore] = useState(true);
  const toggleReadMore = () => {
    setIsReadMore(!isReadMore);
  };
  return (
    <p>
      {isReadMore ? <span>{text?.slice(0, 180) }</span> : <span>{text}</span>}
      {
        text?.length > 180 ? (

          <span onClick={toggleReadMore} className="read-or-hide">
            {isReadMore ? <Typography sx={{color:'blueviolet'}} variant="span">...read more</Typography> : <Typography sx={{color:'blueviolet'}} variant="span">...show less</Typography>}
          </span>
        )
          : null
      }
     </p>
  );
};