import React, { useState } from 'react'
import "./UserManagement.css"
import { FaUsers, FaProjectDiagram, FaPuzzlePiece } from "react-icons/fa";
const Usermanagement = () => {

  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddUser = () => {
    if (formData.username && formData.role) {
      setUsers([...users, { username: formData.username, role: formData.role }]);
      setFormData({ username: "", password: "", role: "" });
    }
  };

  return (
    <div className="userman-container">
      <div className='userman-section'>
        <div className="userman-sidebar">
          <h2 className="company-name">Company Name</h2>

          <hr className='dashboard-line' />
          <ul className="menu">
            <li> <FaUsers style={{ marginRight: "4px" }} /> User Management</li>
            <li> <FaProjectDiagram style={{ marginRight: "4px" }} /> Projects</li>
            <li> <FaPuzzlePiece style={{ marginRight: "4px" }} /> Modules</li>
          </ul>
        </div>


        <div className="main-content">
          <h2>User Management</h2>
          <p className="subtitle">Manage your users and their roles</p>

          <hr className='dashboard-line' />

          <h3>Add New User</h3>
          <div className="add-user-form">

            <label>Username
              <input
                type="text"
                name="username"
                placeholder="Enter username"
                value={formData.username}
                onChange={handleChange}
              />
            </label>
            <label>Password
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
              />
            </label>
            <label >Role
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="">Select role</option>
                <option value="Developer">Developer</option>
                <option value="Tester">Tester</option>
              </select>
            </label>
            <button onClick={handleAddUser}>Add User</button>
          </div>

          <hr className='dashboard-line' />

          <div className="user-list">
            <div className='user-search'>
              <h3>User List</h3>
              <input type="text" placeholder="Search users..." className="search-box" />
            </div>
            <table>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Password</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, index) => (
                  <tr key={index}>
                    <td>{u.username}</td>
                    <td>********</td>
                    <td>
                      <span className={`role-badge ${u.role.toLowerCase()}`}>
                        {u.role}
                      </span>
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
}



export default Usermanagement
