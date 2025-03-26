import React from "react";
import Navbar from "./layouts/Navbar";
import Sidebar from "./layouts/Sidebar";
import Dashboard from "./layouts/Dashboard";
import './styles/App.scss';

const App = () => {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <Dashboard />
      </div>
    </div>
  );
};

export default App;
