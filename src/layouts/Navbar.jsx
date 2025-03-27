import React, { useState } from "react";
import { AppBar, Toolbar, IconButton, Drawer, List, ListItem, ListItemText, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import './../styles/Navbar.scss';

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isSmallScreen = useMediaQuery("(max-width: 1020px)"); // Detect small screen

  const toggleDrawer = (open) => (event) => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return;
    }
    setDrawerOpen(open);
  };

  return (
    <AppBar position="static" className="navbar">
      <Toolbar>
        {/* Change text based on screen size */}
        
       <h1> {isSmallScreen ? <div className="logotxt"><img className="logox"  src="/img/convobox.png" alt="" /><p>ConvoBox</p></div> : <div>Dashboard</div>}</h1>
     
        {/* Hamburger Menu for Small Screens */}
        <IconButton 
          edge="end" 
          className="menu-icon" 
          color="inherit" 
          aria-label="menu" 
          onClick={toggleDrawer(true)}
        >
          <MenuIcon />
        </IconButton>

        {/* Right-Side Drawer Menu */}
        <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
          <div className="drawer-content" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
            <List>
              <ListItem>
                <ListItemText primary="Current Plan:" secondary="Basic" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Wallet Balance:" secondary="₹1,841" />
              </ListItem>
              <ListItem>
                <img src="/img/acc.png" alt="Account" className="drawer-img" />
              </ListItem>
            </List>
          </div>
        </Drawer>

        {/* Normal Navbar Content for Larger Screens */}
        <span className="nav-content">
          <h5>Current Plan: <strong>Basic</strong></h5>
          <h5>Wallet Balance: <strong>₹1,841</strong></h5>
          <img src="/img/acc.png" alt="Profile" />
        </span>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
