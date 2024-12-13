//import React from "react";
import { Link, Outlet } from "react-router-dom";
import './Dashboard.css';

function Dashboard() {
    return (
      <div className="main-page">
        <h1 className="dashboard-header">Content Management System (CMS) Dashboard</h1>
        {/* Navigation Links */}
        <nav className="dashboard-nav"> 
          <ul className="dashboard-nav ul">
            <li className="dashboard-nav ul li">
              <Link to="register">SignIn</Link>
            </li>
            <li className="dashboard-nav ul li">
              <Link to="login">Login</Link>
            </li>
          </ul>
        </nav>
  
        {/* Outlet for nested routes */}
        <Outlet />
      </div>
    );
  }
  
  export default Dashboard;