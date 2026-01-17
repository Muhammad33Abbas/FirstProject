import { Padding } from "@mui/icons-material";
import { Container, Grid, Typography } from "@mui/material";
import React from "react";

const AboutGallary = () => {
  const aboutImages = [
  "/assets/images/Aboutpic4.jpg",
  "/assets/images/Aboutpic5.jpg",
  "/assets/images/Aboutpic6.jpg",
  "/assets/images/Aboutpic7.jpg",
  "/assets/images/Aboutpic8.jpg",
  "/assets/images/Aboutpic11.jpg",
  "/assets/images/Aboutpic10.jpg",
  "/assets/images/Aboutpic11.jpg",
 
];

  return (
    <Container>
      <Typography
        variant="h3"
        sx={{ paddingBottom: "50px", textAlign: "center" }}
      >
        Sleet Gallery{" "}
      </Typography>
      <Grid
        container
        textAlign={"center"}
        justifyContent={"center"}
        paddingBottom={'30px'}
        
        // sx={{ Padding: "0px 40px" }}
        spacing={3}
      >
        {aboutImages.map((item,i) => (
          <Grid size={{md:3,sm:4,xs:6}} key={i}>
            <img src={item} alt="" style={{ width: "100%",objectFit:'cover',objectPosition:'center' }} />
          </Grid>
        ))}
 
      </Grid>
    </Container>
  );
};

export default AboutGallary;

