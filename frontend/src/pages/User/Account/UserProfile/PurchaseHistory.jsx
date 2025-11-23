import React, { useState } from 'react';
import './PurchaseHistory.css';
import PurchasedItem from './PurchasedItem';

const PurchaseHistory = ({ items }) => {
  const [activeTab, setActiveTab] = useState('pending');
  
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const convertStatus = (status) => {
    if (status === 'pending') return 0;
    if (status === 'confirmed') return 1;
    return 2; // canceled
  };

  const filterListByStatus = (status) => {
    if (!items || items.length === 0) return [];
    return items.filter(order => order.ordered_products?.order_status === convertStatus(status));
  };

  const filteredList = filterListByStatus(activeTab);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1); // reset page when tab changes
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="purchase-history">
      <h3>Purchase History</h3>
      
      <div className="tabs">
        {['pending','confirmed','canceled'].map(tab => (
          <div 
            key={tab} 
            className={`tab ${activeTab === tab ? 'active' : ''}`} 
            onClick={() => handleTabChange(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </div>
        ))}
      </div>

      <ul>
        {currentItems && currentItems.length > 0 ? currentItems.map((item, index) => (
          <li key={index}><PurchasedItem item={item} /></li>
        )) : <div>No products found!</div>}
      </ul>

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
    </div>
  );
};

export default PurchaseHistory;
