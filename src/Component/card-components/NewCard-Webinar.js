import { Icon } from '@iconify/react';
import {
  Box,
  Card,
  CardActions,
  CardMedia,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import moment from 'moment';
import { useEffect, useState } from 'react';
import ButtonComponent from '../content-component/ButtonComponent';

const NewsCardWebinar = ({ data, imageheight, imagewidth }) => {
  const [expanded, setExpanded] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const handleReadMoreClick = () => {
    setExpanded(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleShowLessClick = () => {
    setExpanded(false);
  };

  const changeHTMLToText = (data) => {
    const parser = new DOMParser();
    const htmlText = parser.parseFromString(data, 'text/html').body.textContent || '';
    return htmlText.trim();
  };

  useEffect(() => {
    if (data?.description) changeHTMLToText(data?.description);
  }, [data]);

  return (
    <>
      <Card
        sx={{
          width: { xs: '320px', md: '360px' },
          padding: '0 !important',
          height: expanded ? 'auto' : '500px',
          marginBottom: '25px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <CardMedia
            component="img"
            width={imagewidth ?? '100%'}
            height={imageheight ?? '200px'}
            image={data?.image}
            alt="news image"
          />
          <Box sx={{ padding: '15px', marginTop: '7px' }}>
            <Typography
              variant="h5"
              sx={{
                fontSize: '16px',
                textAlign: 'start',
                fontWeight: '600',
                marginBottom: '2px',
              }}
            >
              {data?.title}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: '#00999E',
                fontSize: '13px',
                fontWeight: '500',
                textAlign: 'start',
                display: 'block',
              }}
            >
              {data?.date && moment(data?.date).format('DD MMM YYYY')}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                fontSize: '13px',
                margin: '5px 0',
                textAlign: 'justify',
                display: '-webkit-box',
                WebkitLineClamp: expanded ? 'unset' : 5,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {data?.description && changeHTMLToText(data?.description)}
            </Typography>

            {expanded && !data?.url && (
              <Typography
                variant="body2"
                sx={{
                  fontSize: '13px',
                  margin: '5px 0',
                  textAlign: 'justify',
                }}
              >
                {data?.content}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Button fixed at bottom */}
        <CardActions sx={{ justifyContent: 'center', mt: 'auto', paddingBottom: '15px' }}>
          {!expanded && (
            <ButtonComponent
              fontSize="14px"
              padding="10px 20px"
              onClick={handleReadMoreClick}
              icon={<Icon icon="fluent:arrow-right-28-regular" />}
              text="Read More"
            />
          )}
          {expanded && !data?.url && (
            <ButtonComponent
              fontSize="14px"
              padding="0px 20px"
              onClick={handleShowLessClick}
              icon={<Icon icon="fluent:arrow-right-28-regular" />}
              text="Show Less"
            />
          )}
        </CardActions>
      </Card>


      {/* Dialog for Description */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: '800' }}>
          {data?.title}
          <IconButton
            aria-label="close"
            onClick={handleCloseDialog}
            sx={{
              position: 'absolute',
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
              textAlign: 'justify',
              fontSize: '14px',
            }}
          >
            {data?.description}
          </Typography>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default NewsCardWebinar;
