import './DeleteProduct.css'
import React from 'react';
import axios from 'axios';

export default function DeleteProduct(props) {
    const list = props.list;

    const handleClick = async () => {
        try {
            // Wait for all delete requests to complete
            await Promise.all(list.map(prodId => axios.delete(`http://localhost:3001/products/${prodId}`)));
            // Update parent list
            props.updateList();
        } catch (error) {
            console.error('Error deleting products:', error);
        }
    };

    return (
        <div className='delete-page'>
            <div className='delete-content'>
                <div className='delete-left'>
                    <p>{list.length} product(s) to be deleted</p>
                </div>

                <div className='delete-right'>
                    <button onClick={handleClick} className='delete-btn'>Delete</button>
                </div>
            </div>
        </div>
    );
}
