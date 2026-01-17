import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import React from "react";
import { Avatar, Container, List, Typography } from "@mui/material";
import Paper from "@mui/material/Paper";
import SleetNews from "../CommonFile/SleetNews";
import FirstTrial from "../Usecontext/FirstTrial";

// import SleetNews from "../CommonFile/SleetNews";

const Home = () => {
  return (
    <>
      <div>
        {/* <h1>This is our Home Page.</h1> */}

        <img
          src="/assets/images/background.jpg"
          alt=""
          style={{
            height: "100vh",
            width: "100%",
            objectFit: "cover",
            position: "relative",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: "70%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          textAlign: "center",
          backgroundColor: "rgba(0,0,0,0.4)",
          p: 2,
          borderRadius: 2,
        }}
      >
        <h1>Welcome TO Mountsleet</h1>
        <p>I am a paragraph. CLick here to add your own text and edit me.</p>
        <p>It’s easy. Just click “Edit Text” or double click me to add your</p>
        <p>own content and make changes to the font. </p>
        <Button variant="outlined" sx={{ color: "white", fontSize: "larger" }}>
          Book a Trial
        </Button>
      </div>

    
        <Container>
          <Box>
            <FirstTrial/>
          </Box>


       {/* Our Trials */}
        {/* <Grid container spacing={0} sx={{position:"absolute", top:"90%", left:"15%"}}>
          <Grid size={{ md: 5, xs: 12 }} sx={{ border: "1px solid black",  }}>
            <Box>
              <img
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                  objectPosition: "50% 50%",
                }}
                src="/assets/images/first.jpg"
                alt=""
              />
            </Box>
          </Grid>
          <Grid spacing={4} size={{ md: 7, xs: 12 }} sx={{color:'white', bgcolor:"black"}}>
            <Stack spacing={4} style={{ marginRight: "60px" }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: "300px",
                  textAlign: "center",
                  padding: "10px",
                }}
              >
                Our Trials
              </Typography>
              <List
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingLeft:"15px"
                }}
              >
                <Box >
                  <p>Half Day SnowShoe</p>
                  <p>Offered Daily</p>
                  <p>80%</p>
                </Box>
                <Box>
                  <Button
                    variant="outlined"
                    sx={{
                      color: "black",
                      fontSize: "larger",
                      backgroundColor: "red",
                    }}
                  >
                    Book Now
                  </Button>
                </Box>
              </List>

              <List 
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                   paddingLeft:"15px"
                  
                }}
              >
                <Box>
                  <p>Half Day SnowShoe</p>
                  <p>Offered Daily</p>
                  <p>80%</p>
                </Box>
                <Box>
                  <Button
                    variant="outlined"
                    sx={{
                      color: "black",
                      fontSize: "larger",
                      backgroundColor: "red",
                    }}
                  >
                    Book Now
                  </Button>
                </Box>
              </List>

              <List
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                   paddingLeft:"15px"
                }}
              >
                <Box>
                  <p>Half Day SnowShoe</p>
                  <p>Offered Daily</p>
                  <p>80%</p>
                </Box>
                <Box>
                  <Button
                    variant="outlined"
                    sx={{
                      color: "black",
                      fontSize: "larger",
                      backgroundColor: "red",
                    }}
                  >
                    Book Now
                  </Button>
                </Box>
              </List>

              <List
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                   paddingLeft:"15px"
                }}
              >
                <Box>
                  <p>Half Day SnowShoe</p>
                  <p>Offered Daily</p>
                  <p>80%</p>
                </Box>
                <Box>
                  <Button
                    variant="outlined"
                    sx={{
                      color: "black",
                      fontSize: "larger",
                      backgroundColor: "red",
                    }}
                  >
                    Book Now
                  </Button>
                </Box>
              </List>
            </Stack>
          </Grid>
        </Grid> */}
      {/* </Box> */}


{/* Make winter Last forever */}
      <Box sx={{paddingTop:'100px', paddingBottom:'50px'}}>
        <Typography
          variant="h3"
          sx={{ textAlign: "center", paddingBottom: "15px" }}
        >
          Make Winter Last Forever
        </Typography>
        <Typography sx={{ textAlign: "center" }}>
          I'm a paragraph. Click here to add your own text and edit me.
        </Typography>
        <Typography sx={{ textAlign: "center" }}>
          It’s easy. Just click “Edit Text” or double click me to add your
        </Typography>
        <Typography sx={{ textAlign: "center" }}>
          own content and make changes to the font.{" "}
        </Typography>
      </Box>


        <Grid
          container
          spacing={10}
          minHeight={160}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Grid
            display="flex"
            justifyContent="center"
            alignItems="center"
            size="3"
            sx={{ flexDirection: "column" }}
          >
            <Avatar
              src="/assets/images/download.png"
              sx={{ height: "80px", width: "80px" }}
            />
            <Typography sx={{ paddingTop: "5px" }}>Adventure</Typography>
          </Grid>
          <Grid>
            <Avatar
              src="/assets/images/download.png"
              sx={{ height: "80px", width: "80px" }}
            />
            <Typography sx={{ paddingTop: "5px" }}>Safety</Typography>
          </Grid>
          <Grid
            display="flex"
            justifyContent="center"
            alignItems="center"
            size="3"
            sx={{ flexDirection: "column" }}
          >
            <Avatar
              src="/assets/images/download.png"
              sx={{ height: "80px", width: "80px" }}
            />
            <Typography sx={{ paddingTop: "5px" }}>Memory</Typography>
          </Grid>
          <Grid
            display="flex"
            justifyContent="center"
            alignItems="center"
            size="3"
            sx={{ flexDirection: "column" }}
          >
            <Avatar
              src="/assets/images/download.png"
              sx={{ height: "80px", width: "80px" }}
            />
            <Typography sx={{ paddingTop: "5px" }}>Experiance</Typography>
          </Grid>
        </Grid>
 
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "30px",
        }}
      >
        <Button variant="outlined">Learn More</Button>
      </Box>

   
        
      {/* Peak Experiance */}
      <Box sx={{display:"flex", alignItems:'center', justifyContent:"center"}}>
        <Grid container    
        sx={{marginBottom:'50px',

        }}
        >
        <Grid
          size={{ md: 8, xs: 12 }}
          sx={
            {
              // width: "90%",
              // height:"90%",
              border:'2px solid black',
              marginBottom:"30px",
              paddingTop:'30px',
              bgcolor: 'black',
              color: 'white'
            }
          }
        >
          
          <Typography variant="h3" sx={{ padding: "30px" }}>
            Peak Experiance
          </Typography>
          <Typography sx={{
            //  width: "470px",
              padding: "30px" ,
              flexWrap:"wrap"
             }}>
            “I'm a testimonial. Click to edit me and add text that says
            something nice about you and your services. Let your customers
            review you and tell their friends how great you are.”
          </Typography>
        </Grid>
        <Grid size={{ md: 4, xs: 12 }} sx={{ border: "3px solid black",    marginBottom:"30px", }} >
          <img
            src="/assets/images/11111.jpg"
            alt=""
          
            style={{ objectFit:'cover', width:'100%' }}
          />
        </Grid>
      </Grid>
      </Box>
    
 </Container>
 <SleetNews/>
    </>
  );
};

export default Home;
