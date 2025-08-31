import { useState } from "react";
import axios from "axios";
//import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const EmailSender = () => {
  const [emailDetails, setEmailDetails] = useState({
    to: "",
    subject: "",
    body: "",
  });

  const [responseMessage, setResponseMessage] = useState("");
  //const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmailDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:9096/send-email", emailDetails, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setResponseMessage(response.data);
      //navigate('/user_dashboard');
    } catch (error) {
      setResponseMessage("Error sending email: " + (error.response?.data || error.message));
    }
    
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Send Email</h2>
      <form onSubmit={sendEmail}>
        <div style={{ marginBottom: "10px" }}>
          <label>To:</label>
          <input
            type="email"
            name="to"
            value={emailDetails.to}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Subject:</label>
          <input
            type="text"
            name="subject"
            value={emailDetails.subject}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Body:</label>
          <textarea
            name="body"
            value={emailDetails.body}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />
        </div>
        <button type="submit" style={{ padding: "10px 20px" }}>
          Send Email
        </button>
      </form>
      {responseMessage && <p>{responseMessage}</p>}
    </div>
  );
};

export default EmailSender;
