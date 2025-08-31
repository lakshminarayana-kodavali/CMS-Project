//import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Registration from './components/Registration';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import UserDashboard from './components/UserDashboard';
import LaptopForm from './components/LaptopForm';
import LaptopList from './components/LaptopList';
import AdminDashboard from './components/AdminDashboard';
import LaptopCRUD from './components/LaptopCRUD';
import EditLaptop from './components/EditLaptop';
import EmailSender from './components/EmailSender';

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Dashboard />}>
            <Route path="/register" element={<Registration />} />
            <Route path="/login" element={<Login />} />
        </Route>

        <Route path="/user_dashboard" element={<UserDashboard />}>
            <Route path="upload_content" element={<LaptopForm />} />
            <Route path="view_content" element={<LaptopList />} />
            <Route path="send_mail" element={<EmailSender />} />
        </Route>

        <Route path="/admin_dashboard" element={<AdminDashboard />}>
            <Route path="upload_content" element={<LaptopForm />} />
            <Route path="view_delete_operations" element={<LaptopCRUD />} />
                
            
        </Route>
        <Route path="/laptops/edit/:id" element={<EditLaptop />} />
        

      </Routes>
    </Router>
  );
}

export default App;