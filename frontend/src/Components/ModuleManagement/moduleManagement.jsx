import React, { useState } from "react";
import "./moduleManagement.css";
import { FaTachometerAlt, FaUsers, FaProjectDiagram, FaPuzzlePiece } from "react-icons/fa";
const ModuleManagement = () => {
    const [modules, setModules] = useState([]);
    const [selectedProject, setSelectedProject] = useState("");
    const [moduleName, setModuleName] = useState("");

    const addModule = () => {
        if (!selectedProject.trim() || !moduleName.trim()) {
            alert("Please select project and enter module name");
            return;
        }

        const newModule = { project: selectedProject, module: moduleName };
        setModules([...modules, newModule]);
        setSelectedProject("");

        setModuleName("");
    }


    return (
        <div className='module-man-container'>
            <div className='module-man-section'>
                <div className='module-man-sidebar'>
                    <h2 className='module-man-sidebar-title'>
                        <FaTachometerAlt style={{ marginRight: "8px" }} />CiGrade</h2>
                    <hr className='module-man-sidebar-line' />
                    <ul className='module-man-sidebar-menu'>
                        <li> <FaUsers style={{ marginRight: "4px" }} /> User Management</li>
                        <li> <FaProjectDiagram style={{ marginRight: "4px" }} /> Projects</li>
                        <li> <FaPuzzlePiece style={{ marginRight: "4px" }} /> Modules</li>
                    </ul>
                </div>

                <div className='modules'>
                    <h2>Module Management</h2>
                    <p>Add and manage modules across projects</p>
                    <div className='form'>

                        <label>Select Project </label>
                        <select value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)} >
                            <option value=""> Choose a project</option>
                            <option value="Project A">Project A</option>
                            <option value="Project B">Project B</option>
                            <option value="Project C">Project C</option>
                            <option value="Project D">Project D</option>
                        </select>

                        <label>Module Name </label>
                        <input type='text' placeholder='Enter module name' value={moduleName} onChange={(e) => setModuleName(e.target.value)} />

                        <button onClick={addModule}>Add </button>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Module Name</th>

                            </tr>
                        </thead>
                        <tbody>
                            {modules.length === 0 ? (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: "center" }}>No modules yet </td>
                                </tr>
                            ) : (
                                modules.map((m, index) => (
                                    <tr key={index}>
                                        <td>{m.project}</td>
                                        <td>{m.module}</td>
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

export default ModuleManagement;