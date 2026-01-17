import { Box, Grid, Typography } from '@mui/material'
import React from 'react'

const FirstSection = () => {
  return (
  

        <Grid container textAlign={'center'} justifyContent={'center'} sx={{ height:'100%', width:'100%',  marginBottom: '80px'}}>
            <Grid size={6} sx={{border:'1px solid black', width:'543px', paddingTop: '30px',
             bgcolor:'black', color:'white'
            }}>
                <Box sx={{display:'flex',alignItems:'center' ,flexWrap:'wrap', justifyContent:'center',}}>
                <Typography variant='h1' sx={{fontSize:'30px'}}>When Snow Falls, We’re Here</Typography>
                <Typography sx={{paddingTop:'40px', paddingBottom:'30px', width:'400px'}}>I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page.</Typography>
                <Typography sx={{ width:'400px', paddingTop:'30px'}}>This is a great space to write a long text about your company and your services. You can use this space to go into a little more detail about your company. Talk about your team and what services you provide. </Typography>
                </Box>
            </Grid>
            <Grid size={6} sx={{border:'1px solid black', width:'543px'}}>
                <img width={'100%'} height={'100%'}  src="/assets/images/Aboutpic1.jpg" alt="" />
            </Grid>
            <Grid size={6} sx={{border:'1px solid black', width:'543px'}}>
                <img width={'100%'} height={'100%'} src="/assets/images/Aboutpic2.jpg" alt="" />
            </Grid>
            <Grid size={6} sx={{border:'1px solid black', width:'543px'}}>
                <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', flexDirection:"column", paddingTop:"30px"}}>
                <Typography variant='h3' sx={{paddingTop:'40px'}}>Adventure & Experiance</Typography>
                <Typography sx={{
                    // width:'372px', 
                    paddingTop:'40px'}} >I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. </Typography>
                </Box>
            </Grid>
            <Grid size={6} sx={{border:'1px solid black', width:'543px'}}>
                 <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', flexDirection:"column", paddingTop:"40px"}}>
                 <Typography variant='h3'>Safety First</Typography>
                <Typography sx={{
                    // width:'372px',
                     paddingTop:'40px'}} >I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. </Typography>
              </Box>
            </Grid>
            <Grid size={6} sx={{border:'1px solid black', width:'543px'}}>
                <img width={'100%'} height={'100%'} src="/assets/images/Aboutpic3.jpg" alt="" />
            </Grid>
        </Grid>
      
    
  )
}

export default FirstSection
