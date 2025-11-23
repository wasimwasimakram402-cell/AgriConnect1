import React from 'react';

const OrderList = ({ data, index, cancelOrder }) => {
  const getStatusText = (status) => {
    switch (status) {
      case 1:
        return "Confirmed";
      case 2:
        return "Canceled";
      default:
        return "Pending";
    }
  };

  const formatDateToManila = (date) => {
    const options = {
      timeZone: 'Asia/Manila',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };
    return new Intl.DateTimeFormat('en-US', options).format(new Date(date));
  };

  const orderStatus = data.ordered_products.order_status;
  const statusText = getStatusText(orderStatus);

  return (
    <tr>
      <td>{index}</td>
      <td>{data.transaction_id}</td>
      <td>{data.ordered_products.product_name} (ID: {data.ordered_products.product_id})</td>
      <td>{data.ordered_products.order_qty}</td>
      <td className={statusText}>{statusText}</td>
      <td>{formatDateToManila(data.order_date)}</td>
      <td>
        {orderStatus === 0 ? (
          <button className="cancel-btn" onClick={() => cancelOrder(data.transaction_id)}>Cancel</button>
        ) : (
          <button className="cancel-btn" disabled>Cancel</button>
        )}
      </td>
    </tr>
  );
};

export default OrderList;
