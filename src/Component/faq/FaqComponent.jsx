import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';

import { Icon } from '@iconify/react';
import { Box, Container, Grid,  IconButton } from '@mui/material';

export default function FaqComponent({data}) {
  const [expanded, setExpanded] = React.useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box>
     <Container>
     <Grid container>
         {
            data?.map((item, index)=>{
                return(
                    <>
        <Grid item >
        <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)}>
        <AccordionSummary
          expandIcon={expanded === `panel${index}` ? (
            <IconButton sx={{ background: "#000" }}>
              <Icon icon="ic:sharp-minus" />
            </IconButton>
          ) : (
            <IconButton sx={{ background: "#fff" }}>
              <Icon icon="ic:outline-plus" />
            </IconButton>
          )}
          aria-controls="panel1bh-content"
          id="panel1bh-header"
        >
          <Typography sx={{ color: 'text.secondary' }}>{item?.title}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            {item?.content}
          </Typography>
        </AccordionDetails>
      </Accordion>
        </Grid>
        </>
                )
            })
         }
     </Grid>
     </Container>
    </Box>
  );
}
