import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import VisibilityIcon from "@mui/icons-material/Visibility";
import MessageIcon from "@mui/icons-material/Message";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { Box, Grid } from "@mui/material";
import MoreVertIcon from '@mui/icons-material/MoreVert';

export default function NewsCar({Date,title,image,like,viewers,comments }) {
  return (

   <Grid 
   size={{lg:3}}
   >
    <Card sx={{ width: 300, bgcolor: "black", marginBottom:'100px'  }}>
      <CardActionArea>
        <img src={image} alt="" style={{ width: "100%", height: "232px" }} />
        <CardContent>
          <Box
            gutterBottom
            variant="h6"
            component="div"
            sx={{ color: "white", height:'170px',  fontSize: "18px" 
               //display:'flex', alignItems:'center', justifyContent:"center"
              }}
          >
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'space-Between'}}>
          <Typography variant="span" sx={{fontSize:"12px",marginBottom:'10px' }}>{Date}</Typography>
          <Typography> <MoreVertIcon/> </Typography>
          </Box>
          <Typography sx={{paddingTop:"20px", fontSize:'19px' }}>    {title} </Typography>
        
            <hr />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: "8px",
                paddingBottom:'50px'
              }}
            >
              <Box sx={{}}>
                {viewers} <VisibilityIcon sx={{ paddingRight: "20px"}} />
                <MessageIcon  sx={{}}/>
                {comments}
              </Box>
              <FavoriteIcon  sx={{}}/>
              {like}
            </Box>
          </Box>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
          ></Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </Grid>
   
  );
}
