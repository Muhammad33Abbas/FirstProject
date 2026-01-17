
import * as React from "react";
import { Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { useTheme, useMediaQuery } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Scard from "../Usecontext/Scard";

export default function ButtonAppBar() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const navItems = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Trials", to: "/trials" },
    { label: "News", to: "/news" },
    { label: "Contact", to: "/contact" },
     { label: "Card", to: "/shopingCard" },

  ];

  const drawerList = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      {/* <List>
        {navItems.map((item) => (
          <ListItem button key={item.label} component={Link} to={item.to}>
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List> */}
      <Divider />
      <List>
        <ListItem button>
          <ListItemText primary="Login" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "black",
          padding: "10px 20px",
          boxSizing: "border-box",
        }}
      >
        <Toolbar>
          {/* Logo */}
          <Link to={"/"}>
            <Box
              component="img"
              src="/assets/images/download.jpg"
              alt="Logo"
              sx={{ height: "50px", width: "50px", borderRadius: "50%" }}
            />
          </Link>

          <Typography variant="h6" sx={{ flexGrow: 1 }}></Typography>

          {/* ✅ Mobile View: Menu Icon */}
          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                aria-label="menu"
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </IconButton>
              <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
                {drawerList}
              </Drawer>
            </>
          ) : (
            /* ✅ Desktop View: Buttons */
            <>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  color="inherit"
                  component={Link}
                  to={item.to}
                >
                  {item.label}
                </Button>
              ))}
              {/* <Button  color="inherit"><ShoppingCartIcon onClick={<Scard/>}/></Button> */}
            </>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}

