import { Link, Outlet } from "react-router-dom";
import './Dashboard.css';

function AdminDashboard() {
    return (
      <div className="dashboard-container">
        <h1 className="dashboard-header">CMS ADMIN Dashboard</h1>
        {/* Navigation Links */}
        <nav className="dashboard-nav"> 
          <ul className="dashboard-nav ul">
            <li className="dashboard-nav ul li">

              <Link to="upload_content">Upload Content</Link>
            </li>
            <li className="dashboard-nav ul li">

              <Link to="view_delete_operations">View Delete Content</Link>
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
  
  export default AdminDashboard;