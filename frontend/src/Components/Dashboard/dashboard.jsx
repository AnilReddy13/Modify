import React from 'react';
import "./dashboard.css";
import { Link } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaProjectDiagram, FaPuzzlePiece, FaBug, FaCheckCircle } from "react-icons/fa";
const dashboard = () => {
  return (
    <div className='dashboard-container'>
      <div className='dashboard-card'>
        <div className='dash-sidebar'>
          <h2 className='dash-sidebar-title'>
            <FaTachometerAlt style={{ marginRight: "8px" }} />Dashboard</h2>

          <hr className='dash-sidebar-line' />
          <ul className='dash-sidebar-menu'>
            <Link to="/userManagement">
              <li> <FaUsers className='menu-icon' /> User Management</li>
            </Link>
            <Link to={"/project"}>
              <li> <FaProjectDiagram className='menu-icon' /> Projects</li>
            </Link>
            <Link to={"/module"}>
              <li> <FaPuzzlePiece className='menu-icon' /> Modules</li>
            </Link>
          </ul>
        </div>

        <div className='main-content'>
          <h2 className='main-title'>Dashboard Overview</h2>
          <hr className='dashboard-line' />
          <div>
            <p className='welcome-text'>Welcome to the Dashboard</p>
          </div>
          <div className='cards'>
            <div className='card'>
              <FaUsers className='card-icon-users' />
              <h3>Total Users</h3>
              <p>2,543</p>
            </div>

            <div className='card'>
              <FaBug className='card-icon-bugs' />
              <h3>Opened Bugs</h3>
              <p>125</p>
            </div>

            <div className='card'>
              <FaCheckCircle className='card-icon-closed' />
              <h3>Closed Bugs</h3>
              <p>48</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default dashboard
