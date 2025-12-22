import React, { useState } from 'react';
import axios from 'axios';

function AddProduct() {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!title || !price || !image) {
            setMessage({ type: 'error', text: 'All fields are required' });
            return;
        }

        if (isNaN(price) || parseFloat(price) <= 0) {
            setMessage({ type: 'error', text: 'Price must be a positive number' });
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/products', 
                { title, price: parseFloat(price), image },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage({ type: 'success', text: 'Product added successfully!' });
            setTitle('');
            setPrice('');
            setImage('');
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to add product' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" />
            <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image URL" />
            <button type="submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add Product'}
            </button>
            {message.text && <div>{message.text}</div>}
        </form>
    );
}

export default AddProduct;