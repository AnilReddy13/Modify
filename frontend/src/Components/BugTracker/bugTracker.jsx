import React, { useState } from 'react'
import "./bugTracker.css";
import { FaTachometerAlt } from "react-icons/fa";
const bugTracker = () => {

  const [module, setModule] = useState("");
  const [description, setDescription] = useState("");
  const [bugs, setBugs] = useState([
    { module: "Login", description: "Password reset link not working", status: "Open" },
    { module: "Dashboard", description: "Chart data not updating in real-time", status: "Closed" },
    { module: "Reports", description: "Export to PDF feature failing", status: "Completed" },
  ]);

  const addBug = () => {
    if (!module || !description) {
      alert("Please select module and enter description");
      return;
    }
    const newBug = { module, description, status: "Open" };
    setBugs([...bugs, newBug]);
    setModule("");
    setDescription("");
  };

  const updateStatus = (index, newStatus) => {
    const updated = [...bugs];
    updated[index].status = newStatus;
    setBugs(updated);
  };

  return (
    <div className="bug-container">
      <div className='bug-section'>
        <div className='bug-sidebar'>
          <h2 className='bug-sidebar-title'>
            <FaTachometerAlt style={{ marginRight: "8px" }} />Bug Tracker</h2>
          <hr className='bug-sidebar-line' />
          <ul className='bug-sidebar-menu'>
            <li>  Project   A</li>
            <li>  Project   B</li>
            <li>  Project   C</li>
          </ul>
        </div>
        <div className='modules'>
          <h2>Project A</h2>

          <div className="bug-form">
            <h3>Create New Bug</h3>
            <select value={module} onChange={(e) => setModule(e.target.value)}>
              <option value="">Select a module</option>
              <option value="Login">Login</option>
              <option value="Dashboard">Dashboard</option>
              <option value="Reports">Reports</option>
            </select>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter bug description..."
            ></textarea>

            <button onClick={addBug}>Add Bug</button>
          </div>


          <div className="bug-list">
            <table>
              <thead>
                <tr>
                  <th>Module</th>
                  <th>Bug Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bugs.map((bug, index) => (
                  <tr key={index}>
                    <td>{bug.module}</td>
                    <td>{bug.description}</td>
                    <td>
                      <span
                        className={`status ${bug.status === "Open"
                          ? "open"
                          : bug.status === "Closed"
                            ? "closed"
                            : "completed"
                          }`}
                      >
                        {bug.status}
                      </span>
                    </td>
                    <td>
                      {bug.status !== "Completed" && (
                        <button
                          className="complete-btn"
                          onClick={() => updateStatus(index, "Completed")}
                        >
                          Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default bugTracker




