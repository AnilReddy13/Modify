import React, { useState } from "react";
import "./projectHub.css";

const projectHub = () => {
  const [selectedProject, setSelectedProject] = useState("Project A");

  const projectData = {
    "Project A": [
      {
        module: "Authentication",
        description: "User login and registration system",
        status: "Open",
      },
      {
        module: "Dashboard",
        description: "Main dashboard interface with analytics",
        status: "Closed",
      },
      {
        module: "Reports",
        description: "Data visualization and reporting tools",
        status: "Completed",
      },
      {
        module: "Settings",
        description: "System configuration and preferences",
        status: "Open",
      },
      {
        module: "Notifications",
        description: "Push notification system implementation",
        status: "Completed",
      },
    ],
    "Project B": [
      {
        module: "User Management",
        description: "Manage users and roles",
        status: "Open",
      },
    ],
    "Project C": [
      {
        module: "Integration",
        description: "Third-party API integrations",
        status: "Completed",
      },
    ],
  };

  return (
    <div className="projecthub-container">
      <div className="projecthub-section">
        <div className="sidebar-line">
          <h1 className="title">ProjectHub</h1>
          <ul className="sidebar-menu">
            {Object.keys(projectData).map((project) => (
              <li
                key={project}
                className={selectedProject === project ? "active" : ""}
                onClick={() => setSelectedProject(project)}
              >
                {project}
              </li>
            ))}
          </ul>
        </div>


        <div className="project-sec-details">
          <h2>{selectedProject}</h2>
          <table className="project-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Description</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {projectData[selectedProject].map((item, index) => (
                <tr key={index}>
                  <td>{item.module}</td>
                  <td>{item.description}</td>
                  <td
                    className={
                      item.status === "Open"
                        ? "status-open"
                        : item.status === "Closed"
                          ? "status-closed"
                          : "status-completed"
                    }
                  >
                    {item.status}
                  </td>
                  <td>
                    {item.status === "Open" ? (
                      <button className="action-btn">Close</button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
};
export default projectHub;