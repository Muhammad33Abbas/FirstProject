import React from 'react'
import NewsCard from '../NewsR/NewCard.jsx'
import { Box, Grid } from '@mui/material';

const NewsCardData = [
  {
    id: 1,
    Date: "Jan 25, 2023 . 1min read",
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/TrialsPic3.jpg",
    Like: "Saturday",
    viewers: "91h",
    comments: 320,
  },
  {
    id: 2,
    Date: "Jan 25, 2023 . 1min read",
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/TrialsPic2.jpg",
    Like: "Saturday",
    viewers: "91h",
    comments: 320,
  },
  {
    id: 3,
    Date: "Jan 25, 2023 . 1min read",
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/TrialsPic4.jpg",
    Like: "Saturday",
    viewers: "91h",
    comments: 320,
    
    
  },
   {
    id: 4,
    Date: "Jan 25, 2023 . 1min read",
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/sleetimg1.jpg",
    Like: "Saturday",
    viewers: "91h",
    comments: 320,
  },
   {
    id: 5,
    Date: "Jan 25, 2023 . 1min read",
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/sleetimg2.jpg",
    Like: "Saturday",
    viewers: "91h",
    comments: 320,
  },
   {
    id: 6,
    Date: "Jan 25, 2023 . 1min read",
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/sleetimg3.jpg",
    Like: "Saturday",
    viewers: "91h",
    comments: 320,
  },
];


const News = () => {
  return (
    <>
    <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', flexWrap:'wrap'}}>
      <h1>This is our News page.</h1>
       </Box>
       <Box>
      <Grid container
      //  size= {12}
        sx={{gap:'20px', paddingTop:'30px' ,paddingBottom:'30px'}} 
       justifyContent={'center'} flexWrap={'wrap'}
        
        >
      {NewsCardData.map((item) => (
       <NewsCard
       Date = {item.Date}
       title = {item.title}
       image = {item.image}
       like = {item.Like}
       viewers = {item.viewers}
       comments = {item.comments}
       />
       ) )}
       </Grid>
       </Box>
       </>
       
  
  )
}

export default News
