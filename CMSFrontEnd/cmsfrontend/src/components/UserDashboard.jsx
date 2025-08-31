//import React from 'react';
import { Link, Outlet } from "react-router-dom";
import './Dashboard.css';

function UserDashboard() {
    return (
      <div className="dashboard-container">
        <h1 className="dashboard-header">CMS USER Dashboard</h1>
        {/* Navigation Links */}
        <nav className="dashboard-nav"> 
          <ul className="dashboard-nav ul">
            <li className="dashboard-nav ul li">
              <Link to="upload_content">Upload Content</Link>
            </li>
            <li className="dashboard-nav ul li">
              <Link to="view_content">View Content</Link>
            </li>
            <li className="dashboard-nav ul li">
              <Link to="send_mail">Send Mail to Admin</Link>
            </li>
            <li className="dashboard-nav ul li">
              <Link to="/">Logout</Link>
            </li>
          </ul>
        </nav>
  
        {/* Outlet for nested routes */}
        <Outlet />
      </div>
    );
  }
  
  export default UserDashboard;