import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import OrderList from './OrderList';
import './Orders.css';

export default function Orders() {
    const navigate = useNavigate();
    const email = jwtDecode(localStorage.getItem('token')).email;

    const [orders, setOrders] = useState([]);
    const [status, setStatus] = useState("Filter");
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 10;

    // Fetch orders
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios.get(`http://localhost:3001/orders?email=${encodeURIComponent(email)}`);
                setOrders(res.data.transactions || []);
            } catch (error) {
                console.error("Error getting orders", error);
            }
        };
        fetchOrders();
    }, [email]);

    // Memoize filtered list to avoid setState in effect
    const filteredOrders = useMemo(() => {
        if (status === "Filter" || status === "All") return orders;
        return orders.filter(order => order.ordered_products.order_status == status);
    }, [orders, status]);

    // Pagination
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Cancel an order
    const handleCancelOrder = async (orderId) => {
        try {
            const res = await axios.patch(`http://localhost:3001/orders/cancel?transactId=${encodeURIComponent(orderId)}`);
            const updatedOrders = orders.map(order =>
                order.transaction_id === orderId ? res.data.order : order
            );
            setOrders(updatedOrders);
        } catch (error) {
            console.error('Error canceling order', error);
        }
    };

    const handleOnChange = (e) => setStatus(e.target.value);

    return (
        <div className='order-page'>
            <div className="orders-header">
                <h1>Order Management</h1>
            </div>
            
            <div className='order-box'>
                <div className='box-top'>
                    <button className="new-product-btn" onClick={() => navigate('/shop')}>+ New Product</button>
                    <div className="dropdown">
                        <select className="filter-drp" onChange={handleOnChange} value={status}>
                            <option className="dropdown-item" value="Filter" disabled>Filter</option>
                            <option className="dropdown-item" value="All">All</option>
                            <option className="dropdown-item" value="0">Pending</option>
                            <option className="dropdown-item" value="2">Canceled</option>
                            <option className="dropdown-item" value="1">Confirmed</option>
                        </select>
                    </div>
                </div>

                <table className='order-table'>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Order ID</th>
                            <th>Product Name (ID)</th>
                            <th>QTY</th>
                            <th>Status</th>
                            <th>Date & Time</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentOrders.length > 0 ? (
                            currentOrders.map((order, i) => (
                                <OrderList
                                    key={order.transaction_id}
                                    index={indexOfFirstOrder + i + 1}
                                    data={order}
                                    cancelOrder={handleCancelOrder}
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center' }}>No orders found!</td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {totalPages > 1 && (
                    <div className="pagination">
                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index + 1}
                                onClick={() => paginate(index + 1)}
                                className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
