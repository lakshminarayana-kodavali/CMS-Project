import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import axios from 'axios';
//import { saveLaptop } from './apiService';

const LaptopForm = () => {
    const [laptop, setLaptop] = useState({
        pname: '',
        pcost: '',
        pqty: '',
        pimage: ''
    });
    const navigate = useNavigate();
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setLaptop({ ...laptop, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        //await saveLaptop(laptop);
        try{
            await axios.post(`http://localhost:9095/api/saveLaptop`, laptop);
            
            setLaptop({ pname: '', pcost: '', pqty: '', pimage: '' });
            alert('Laptop saved successfully');
        
        }catch(error) {
            alert('Upload Failed.'+error);
        }
        navigate('/user_dashboard');
    };

    return (
        <div>
            <h1>Add Laptop</h1>
            <form onSubmit={handleSubmit}>
            
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        name="pname"
                        value={laptop.pname}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Cost: </label>
                    <input
                        type="number"
                        name="pcost"
                        value={laptop.pcost}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Quantity: </label>
                    <input
                        type="number"
                        name="pqty"
                        value={laptop.pqty}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Image URL: </label>
                    <input
                        type="text"
                        name="pimage"
                        value={laptop.pimage}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default LaptopForm;