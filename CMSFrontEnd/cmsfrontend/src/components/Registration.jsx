import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Registration() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.post(`http://localhost:9095/api/register`, formData, {headers: { "Content-Type": "application/json" }});
        alert('Registration successful!');
        navigate('/');

    } catch(error) {
      alert("Error during registration."+error);
      
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Enter Email as Username:  </label>
      <input
        type="text"
        placeholder="Username"
        value={formData.username}
        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
      />
      <label>Password:  </label>
      <input
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
      />
      <button type="submit">Register</button>
    </form>
  );
}

export default Registration;