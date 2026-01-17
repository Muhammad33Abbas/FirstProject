import React from 'react'
import FirstSection from '../AboutR/FirstSection'
  // import AboutGallary from './Compontes/AboutR/AboutGallary';
import { Box, Typography } from '@mui/material'
import AboutGallary from '../AboutR/AboutGallary'

const About = () => {
  return (
    <>
    
     <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', flexDirection:"column", paddingTop:"80px", paddingBottom:'50px'}}>
       <Typography variant='h1' sx={{fontSize:'54px'}}>About The Mountain</Typography>
       <Typography sx={{
        // width:"484px",
         paddingTop:"20px",
          textAlign:'center'}} >
         I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. 
       </Typography>
       </Box>
     <FirstSection/>

  <AboutGallary/>
    </>
  )
}

export default About
