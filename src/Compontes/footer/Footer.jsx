import { Box, Button, Container, Grid, Typography } from "@mui/material";
import React from "react";
import About from "../NavbarComp/About";
import { Link } from "react-router";

const Footer = () => {
  return (
    <Container sx={{ color: "black", bgcolor: "black",padding:'50px' }}>
      <Grid container bgcolor={"black"} paddingBottom={"20px"}>
        <Grid size={{ md: 5, xs: 12 }}>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Box sx={{ flexDirection: "column", alignItems: "center" }}>
              <img
                src="/assets/images/images.jpg"
                alt=""
               
              />
              <Typography sx={{ textAlign: "center" }}>Mount Sleet</Typography>
              <Typography sx={{ textAlign: "center", paddingBottom: "7px" }}>
                Winter Tours
              </Typography>
            </Box>
          </Box>
          <Typography sx={{ textAlign: "center", color: "white" }}>
            © 2035 by Mount Sleet.
          </Typography>
          <Typography sx={{ textAlign: "center", color: "white" }}>
            Powered and secured by Wix
          </Typography>
        </Grid>
        <Grid size={{md:7,xs:12}}>
          <Grid container  spacing={3}>
            <Grid size={{  md: 4, sm:6, xs: 12 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  //  padding: '20px',
                  color: "white",
                  //  width:'200px',
                  // paddingTop: '50px'
                }}
              >
                <Button color="blue" component={Link} to="/">
                  Home
                </Button>
                <Button color="inherit" component={Link} to="/about">
                  About
                </Button>
                <Button color="inherit" component={Link} to="/contact">
                  Contact
                </Button>

                <Button color="inherit">Login</Button>
              </Box>
            </Grid>
            <Grid size={{ md: 4,sm:6, xs: 12 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  // padding: '20px',
                  //  width:'200px',
                  // paddingTop: '50px'
                }}
              >
                <Link
                  href="https://www.facebook.com/"
                  style={{ textDecoration: "none", color: "white" }}
                >
                  Facebook
                </Link>
                <Link
                  href="https://www.watsapp.com/"
                  style={{ textDecoration: "none", color: "white" }}
                >
                  Watsapp
                </Link>
              </Box>
            </Grid>
            <Grid
              size={{  md: 4, xs: 12 }}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Button sx={{ color: "white", bgcolor: "red",height:'60px' ,width:'100%'}}>button</Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
};



export default Footer;
