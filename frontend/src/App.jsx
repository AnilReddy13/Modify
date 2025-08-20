import React from "react";
import Login from './Components/Loginpage/login';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Dashboard from "./Components/Dashboard/dashboard";
import UserManagement from "./Components/UserManagement/Usermanagement";
import Project from "./Components/Project/project"
import Module from "./Components/Module/Module"
import ModuleManagement from "./Components/ModuleManagement/moduleManagement";
import BugTracker from "./Components/BugTracker/bugTracker";
import ProjectHub from "./Components/Projecthub/projectHub";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
       
        <Route path='/' element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/userManagement" element={<UserManagement />} />
        <Route path="/project" element={<Project />} />
        <Route path="/module" element={<Module />} />
        <Route path="/moduleManagement" element={<ModuleManagement />} />
        <Route path="/bugTracker" element={<BugTracker />} />
        <Route path="/projectHub" element={<ProjectHub />} />
      </Routes> 
    </BrowserRouter>
  );
}

export default App
