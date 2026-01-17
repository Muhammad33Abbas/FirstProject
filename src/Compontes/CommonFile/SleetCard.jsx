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

export default function SleetCard({ likes, comments, image, title,views }) {
  return (
   
    <Card sx={{ width: 300, bgcolor: "black", marginBottom:'110px'  }}>
      <CardActionArea>
        <img src={image} alt="" style={{ width: "100%", height: "232px" }} />
        <CardContent>
          <Box
            gutterBottom
            variant="h6"
            component="div"
            sx={{ color: "white", height:'100px',  fontSize: "18px" 
               //display:'flex', alignItems:'center', justifyContent:"center"
              }}
          >
            {title} 
            <hr />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: "8px",
              }}
            >
              <Box sx={{}}>
                {views} <VisibilityIcon sx={{ paddingRight: "20px" }} />
                <MessageIcon />
                {comments}
              </Box>
              <FavoriteIcon />
              {likes}
            </Box>
          </Box>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
          ></Typography>
        </CardContent>
      </CardActionArea>
    </Card>
   
  );
}
