import React from 'react'
   import { Box, Container, Grid, Typography } from '@mui/material'
import { OurTrialsCard } from '../Trials_Resources/OurTrialsCard';
// import OurTrialsCard from '../Trials_Resources/OurTrialsCard'




const TrialsDataCard = [
  {
    id: 1,
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/first.jpg",
    Day: "Saturday",
    Time: "91h",
    Currancy: 320,
  },
  {
    id: 2,
    title: "Snow AN",
    image: "/assets/images/TrialsPic2.jpg",
    Day: "Mon , Sat",
    Time: "10h",
    Curranccy: 410,
  },
  {
    id: 3,
    title: "Top Winter Navigation Tip",
    image: "/assets/images/TrialsPic3.jpg",
    day: "Sunday",
    Time: "4h",
     Curranccy: "90$",
    
    
  },
   {
    id: 4,
    title: "Snow AN",
    image: "/assets/images/TrialsPic2.jpg",
    Day: "Mon , Sat",
    Time: "10h",
    Curranccy: '410$',
  },
];

const Trails = () => {
  return (
    <Container>
   
    <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', flexDirection:"column", paddingTop:"80px", paddingBottom:'50px' }}>
      <Typography variant='h1' sx={{fontSize:'54px'}}>Our Trials</Typography>
      <Typography sx={{width:"484px", paddingTop:"20px", textAlign:'center'}} >
        I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. 
      </Typography>
      </Box>

  
   <Grid container  sx={{gap:'20px', paddingTop:'30px' ,paddingBottom:'10px'}}  justifyContent={'center'} >
      {TrialsDataCard.map((item) =>(
        <OurTrialsCard 
        Currancy ={item.Currancy} 
        Day ={item.Day} 
        Time ={item.Time} 
        image ={item.image} 
        title ={item.title} 
         
         />
      ))}
         </Grid>

     
     
   
    
      </Container>
  )
}

export default Trails



