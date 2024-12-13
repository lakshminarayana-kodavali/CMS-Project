import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import './Dashboard.css';

const EditLaptop = () => {
    const navigate = useNavigate(); // For navigation after saving
    const { id } = useParams(); // Get the laptop ID from the URL

    const [laptop, setLaptop] = useState({
        pid: "",
        pname: "",
        pcost: "",
        pqty: "",
        pimage: ""
    });

    // Fetch the laptop details for editing
    useEffect(() => {
        const fetchLaptop = async () => {
            try {
                const response = await axios.get(`http://localhost:9095/api/laptop/${id}`);
                setLaptop(response.data);
            } catch (error) {
                console.error("Error fetching laptop details:", error);
            }
        };
        fetchLaptop();
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setLaptop({ ...laptop, [name]: value });
    };

    // Handle form submission to update laptop details
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put("http://localhost:9095/api/updateLaptop", laptop);
            alert("Laptop updated successfully!");
            navigate('/admin_dashboard'); // Redirect back to the laptops list
        } catch (error) {
            console.error("Error updating laptop:", error);
            alert("Failed to update laptop.");
        }
    };

    return (
        <div>
            <h2>Edit Laptop</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Name:
                    <input
                        type="text"
                        name="pname"
                        value={laptop.pname}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Cost:
                    <input
                        type="number"
                        name="pcost"
                        value={laptop.pcost}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Quantity:
                    <input
                        type="number"
                        name="pqty"
                        value={laptop.pqty}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Image URL:
                    <input
                        type="text"
                        name="pimage"
                        value={laptop.pimage}
                        onChange={handleChange}
                    />
                </label>
                <br />
                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default EditLaptop;