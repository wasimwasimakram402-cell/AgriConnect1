import React from 'react';
import './PurchasedItem.css';

const PurchasedItem = ({ item }) => {
  const product = item.ordered_products || {};

  const convertStatus = (status) => {
    if (status === 0) return 'Pending';
    if (status === 1) return 'Confirmed';
    return 'Canceled';
  };

  const formatDateToManila = (date) => {
    if (!date) return '';
    const dateOptions = { timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit' };
    const timeOptions = { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: true };

    const formattedDate = new Intl.DateTimeFormat('en-GB', dateOptions).format(new Date(date));
    const formattedTime = new Intl.DateTimeFormat('en-US', timeOptions).format(new Date(date));

    const [day, month, year] = formattedDate.split('/');
    return `${year}-${month}-${day} ${formattedTime}`;
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="order-status">{convertStatus(product.order_status)}</span>
        <span className="order-date">Order Date: {formatDateToManila(item.order_date)}</span>
      </div>
      <div className="card-body">
        <div className="product-image">
          <img src={product.image} alt={product.product_name} />
        </div>
        <div className="product-details">
          <h4 className="product-name">{product.product_name}</h4>
          <p className="product-price">
            {new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(product.price)}
          </p>
          <p className="product-quantity">Quantity: {product.order_qty}</p>
        </div>
      </div>
      <div className="card-footer">
        <p className="product-total">
          Total: {new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(product.sum_total)}
        </p>
      </div>
    </div>
  );
};

export default PurchasedItem;
