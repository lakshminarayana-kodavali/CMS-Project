import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

import axios from 'axios';

function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      
      const response = await axios.post(`http://localhost:9095/api/login`, credentials);
      if (response.status === 200 && credentials.username==="admin@cms.in") 
      {
          alert('Admin Login successful!');
          navigate('/admin_dashboard');
      }
      else if(response.status === 200) 
      {
        alert('User Login successful!');
        navigate('/user_dashboard');
      }
      // Save token or navigate to the dashboard
    } catch (error) {
      alert('Login failed.'+error);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <label>Email/Username:  </label>
      <input
        type="text"
        placeholder="Username"
        value={credentials.username}
        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
      />
      <label>Password:  </label>
      <input
        type="password"
        placeholder="Password"
        value={credentials.password}
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
      />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
