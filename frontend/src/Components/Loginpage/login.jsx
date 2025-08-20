import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className='login-container'>
      <div className='login-box'>
        <h2 className='title'>Logify</h2>
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className='input-details'>
            <label> Username</label>
            <input type='text' value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>

          <div className='input-details'>
            <label>Password</label>
            <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type='submit' className='login-btn'> Log In</button>
        </form>
      </div>
    </div>
  );
};

export default Login;