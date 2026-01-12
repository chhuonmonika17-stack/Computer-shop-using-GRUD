import React, { useState, useEffect } from 'react';
import './ComputerShop.css';

const ComputerShop = () => {
    const [inventory, setInventory] = useState(() => {
        const saved = localStorage.getItem('computerShopInventory');
        return saved ? JSON.parse(saved) : [
            { id: 1, name: 'Gaming PC - Ryzen 9', brand: 'Custom', price: 2500, category: 'Desktop' },
            { id: 2, name: 'MacBook Pro M3', brand: 'Apple', price: 1999, category: 'Laptop' },
            { id: 3, name: 'GeForce RTX 4090', brand: 'NVIDIA', price: 1599, category: 'GPU' }
        ];
    });

    const [formData, setFormData] = useState({
        id: null,
        name: '',
        brand: '',
        price: '',
        category: ''
    });

    const [searchTerm, setSearchTerm] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        localStorage.setItem('computerShopInventory', JSON.stringify(inventory));
    }, [inventory]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.price) return alert("Name and Price are required!");

        if (isEditing) {
            setInventory(inventory.map(item => (item.id === formData.id ? { ...formData, price: Number(formData.price) } : item)));
            setIsEditing(false);
        } else {
            const newItem = {
                ...formData,
                id: Date.now(),
                price: Number(formData.price)
            };
            setInventory([...inventory, newItem]);
        }
        resetForm();
    };

    const handleEdit = (item) => {
        setFormData(item);
        setIsEditing(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            setInventory(inventory.filter(item => item.id !== id));
        }
    };

    const resetForm = () => {
        setFormData({ id: null, name: '', brand: '', price: '', category: '' });
        setIsEditing(false);
    };

    const filteredInventory = inventory.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalItems = filteredInventory.length;
    const totalValue = filteredInventory.reduce((acc, item) => acc + Number(item.price), 0);

    return (
        <div className="shop-container">
            <h1>Computer Shop Inventory</h1>

            <div className="search-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name, brand, or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="stats-container">
                <div>Total Items: <strong>{totalItems}</strong></div>
                <div>Total Value: <strong>${totalValue.toLocaleString()}</strong></div>
            </div>

            <div className="form-container">
                <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Product Name" value={formData.name} onChange={handleInputChange} required />
                    <input type="text" name="brand" placeholder="Brand" value={formData.brand} onChange={handleInputChange} />
                    <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleInputChange} required />
                    <select name="category" value={formData.category} onChange={handleInputChange} required>
                        <option value="">Select Category</option>
                        <option value="Desktop">Desktop</option>
                        <option value="Laptop">Laptop</option>
                        <option value="Peripherals">Peripherals</option>
                        <option value="Components">Components</option>
                    </select>
                    <button type="submit" className="btn save">{isEditing ? 'Update' : 'Add'}</button>
                    {isEditing && <button type="button" className="btn cancel" onClick={resetForm}>Cancel</button>}
                </form>
            </div>

            <div className="list-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Brand</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInventory.length > 0 ? (
                            filteredInventory.map(item => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.brand}</td>
                                    <td>{item.category}</td>
                                    <td>${Number(item.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                    <td>
                                        <button className="btn edit" onClick={() => handleEdit(item)}>Edit</button>
                                        <button className="btn delete" onClick={() => handleDelete(item.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center' }}>No items found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ComputerShop;