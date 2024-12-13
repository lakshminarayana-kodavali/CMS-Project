import { useEffect, useState } from 'react';
//import { getLaptops, deleteLaptop } from './apiService';
import './Dashboard.css';
import axios from 'axios';
import { Link } from 'react-router-dom';

const LaptopCRUD = () => {
    const [laptops, setLaptops] = useState([]);

    useEffect(() => {
        fetchLaptops();
    }, []);

    const fetchLaptops = async () => {
        const { data } = await getLaptops();
        setLaptops(data);
    };

    const deleteLaptop = async (id)=>{
        await axios.delete(`http://localhost:9095/api/deletelaptop/${id}`);
        
    }

    const getLaptops = async ()=>{
        const result = await axios.get(`http://localhost:9095/api/viewlaptops`);
        const {data} = result;
        //console.log(data);
        setLaptops(data);
    }

    const handleDelete = async (id) => {
        await deleteLaptop(id);
        fetchLaptops();
    };

    // const handleEdit = async (id) => {
    //     await deleteLaptop(id);
    //     fetchLaptops();
    // };

    return (
        <div>
            <h1>Content : Laptops List</h1>
            <table border="1">
                <thead>
                    <tr className="dashboard-nav" >
                        <th>ID</th>
                        <th>Name</th>
                        <th>Cost</th>
                        <th>Quantity</th>
                        <th>Image</th>
                        <th>Actions</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {laptops.map((laptop) => (
                        <tr key={laptop.pid}>
                            <td>{laptop.pid}</td>
                            <td>{laptop.pname}</td>
                            <td>{laptop.pcost}</td>
                            <td>{laptop.pqty}</td>
                            <td>
                                <img src={laptop.pimage} alt={laptop.pname} width="50" />
                            </td>
                            <td>
                                <button onClick={() => handleDelete(laptop.pid)} className="delete-css">Delete</button>
                                
                            </td>
                            <td>
                                <Link to={`/laptops/edit/${laptop.pid}`} className="edit-css">Edit</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LaptopCRUD;
