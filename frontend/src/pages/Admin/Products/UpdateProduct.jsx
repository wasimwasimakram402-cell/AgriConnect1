import { useNavigate, useParams } from 'react-router-dom';
import './AddProduct.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function UpdateProduct() {
    const { product_id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('');
    const [price, setPrice] = useState(0);
    const [qty, setQty] = useState(0);
    const [image, setImage] = useState('');
    const [productState, setProductState] = useState('');

    // ----------------------------
    // Fetch product inside useEffect
    // ----------------------------
    const intToStringType = (inputType) => {
        if (inputType === 1 || inputType === '1') return 'Crop';
        if (inputType === 2 || inputType === '2') return 'Poultry';
        return '';
    };

    const getType = (inputType) => {
        if (!inputType) return 0;
        if (typeof inputType === 'string' && inputType.toLowerCase() === 'crop') return 1;
        if (typeof inputType === 'string' && inputType.toLowerCase() === 'poultry') return 2;
        return 0;
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(
                    `http://localhost:3001/product?productId=${encodeURIComponent(product_id)}`
                );
                const product = res.data.product;
                setName(product.name);
                setDescription(product.description);
                setType(intToStringType(product.type));
                setPrice(product.price);
                setQty(product.qty);
                setImage(product.image);
                setProductState(product.productState);
            } catch (error) {
                console.error('Error fetching product:', error);
            }
        };

        fetchProduct();
    }, [product_id]);

    const handleUpdateProduct = async (event) => {
        event.preventDefault();
        try {
            await axios.patch(`http://localhost:3001/products/${product_id}`, {
                name,
                description,
                type: getType(type),
                price,
                qty,
                productState,
                image
            });
            alert('Changes Successfully Saved');
            navigate('/admin/products');
        } catch (error) {
            console.error('Unable to save changes', error);
            alert('Failed to save changes');
        }
    };

    return (
        <div className="addproduct-page">
            <form onSubmit={handleUpdateProduct}>
                <h1>Update Product</h1>
                <div className="ap-box">
                    <div className="ap-left">
                        <div className="general-box">
                            <h2>General Information</h2>
                            <label>Product Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="name-input"
                                placeholder="Enter Product Name"
                                required
                            />
                            <label>Product Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="desc-input"
                                placeholder="Description"
                            />
                        </div>

                        <div className="price-box">
                            <h2>Price and Stocks</h2>
                            <label>Base Pricing</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                                placeholder="Price"
                                required
                            />
                            <label>Stock</label>
                            <input
                                type="number"
                                value={qty}
                                onChange={(e) => setQty(Number(e.target.value))}
                                placeholder="Quantity"
                            />
                        </div>
                    </div>

                    <div className="ap-right">
                        <div className="addimg-box">
                            <h2>Upload Image</h2>
                            <input
                                type="text"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="Image URL"
                            />
                            <img
                                className="display-img"
                                src={image || 'https://via.placeholder.com/150'}
                                alt="Product Preview"
                            />
                        </div>

                        <div className="type-box">
                            <h2>Type</h2>
                            <label>Product Type</label>
                            <input
                                type="text"
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                placeholder="Type (Crop,Poultry)"
                                required
                            />
                        </div>
                    </div>
                </div>
                <button type="submit" className="ap-button">
                    Save Changes
                </button>
            </form>
        </div>
    );
}
