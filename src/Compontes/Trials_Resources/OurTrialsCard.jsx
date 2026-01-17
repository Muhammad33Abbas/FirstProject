import { Height } from '@mui/icons-material'
import { Box, Button, Card, CardActionArea, CardContent, Typography } from '@mui/material'
import React from 'react'

export const OurTrialsCard = ({title,image,Day,Time,Currancy}) => {
  return (
    <>
  <Box>
    <Card  sx={{width:"454px", height:"570px", marginBottom:'30px'}}> 
        <Box>
           <img src= {image} alt=""  style={{width:"100%", height :"350px", objectFit:'cover'}}/>


        </Box>
        <Box sx={{padding:'30px'}} >
            <Typography variant='h2' sx={{fontSize:'17px' , paddingTop:'9px',  paddingBottom:"12px"}}>{title}</Typography> 
            <Typography  sx={{fontSize:'17px',   paddingBottom:"12px"}}>{Day}</Typography>
            <Typography  sx={{fontSize:'17px', paddingBottom:"12px"}}>{Time}</Typography> 
            <Typography  sx={{fontSize:'17px', paddingBottom:"10px"}}>{Currancy}</Typography> 
       
         <Button variant="outlined">Primary</Button>
            </Box>
        
        
    </Card>
    </Box> 
   
    </>
  )
}

// export default OurTrialsCard
