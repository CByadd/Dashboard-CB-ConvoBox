import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import './../styles/Navbar.scss';

const Navbar = () => {
  return (
    <AppBar position="static"  className="navbar">
      <Toolbar>
        <h1>Dashboard</h1>
        <span>
        <h5>Current Plan: <strong>Basic</strong></h5>
        <h5>Wallet Balance: <strong>₹1,841</strong></h5>
        <img src="/img/acc.png" alt="" />
        </span>
      </Toolbar>
     
        
      
    </AppBar>
  );
};

export default Navbar;
