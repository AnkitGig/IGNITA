import { Box, Container } from '@mui/material';
import React from 'react';
import TopBar from 'src/Component/dashboard/TopBar';
import Serviceses from './Serviceses';
import Footer from 'src/Component/Footer';



const NewService = () => {
  return (
    
        <Box>
            <TopBar/>
            <Serviceses/>
            <Box mt={5}>
            <Footer/>
            </Box>
        </Box>
   
  );
};

export default NewService;
