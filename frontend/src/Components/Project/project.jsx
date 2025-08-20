import React, { useState } from 'react'
import "./project.css"
import { FaTachometerAlt, FaUsers, FaProjectDiagram, FaPuzzlePiece } from "react-icons/fa";
const project = () => {

    const [projects, setProjects] = useState([]);

    const [projectName, setProjectName] = useState("");
    const [description, setDescription] = useState("");

    const addProject = () => {
        if (!projectName.trim() || !description.trim()) {
            alert("Please enter both project name and description");
            return;
        }

        const newProject = { name: projectName, description };
        setProjects([...projects, newProject]);

        setProjectName("");
        setDescription("");

    };

    const deleteProject = (index) => {
        const updateProjects = projects.filter((_, i) => i !== index);
        setProjects(updateProjects);
    }

    return (
        <div className='p-container'>
            <div className='project-section'>
                <div className='project-sidebar'>
                    <h2 className='project-sidebar-title'>
                        <FaTachometerAlt style={{ marginRight: "8px" }} />Dashboard</h2>
                    <hr className='project-sidebar-line' />
                    <ul className='project-sidebar-menu'>
                        <li> <FaUsers style={{ marginRight: "4px" }} /> User Management</li>
                        <li> <FaProjectDiagram style={{ marginRight: "4px" }} /> Projects</li>
                        <li> <FaPuzzlePiece style={{ marginRight: "4px" }} /> Pages</li>
                    </ul>
                </div>

                <div className='projects'>
                    <h2>Projects</h2>

                    <div className='form'>
                        <label> Project Name </label>
                        <input type='text' placeholder='Enter Poject name' value={projectName}
                            onChange={(e) => setProjectName(e.target.value)} />
                        <label> Description</label>
                        <textarea rows="6" placeholder='Enter Project description' value={description}
                            onChange={(e) => setDescription(e.target.value)} />
                        <button onClick={addProject}> Add Project</button>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Project Name</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.length === 0 ? (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: "center" }}> No Projects yet</td>
                                </tr>
                            ) : (
                                projects.map((project, index) => (
                                    <tr key={index}>
                                        <td>{project.name}</td>
                                        <td>{project.description}</td>
                                        <td>
                                            <button className='delete-btn' onClick={() => deleteProject(index)} >Delete </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default project
