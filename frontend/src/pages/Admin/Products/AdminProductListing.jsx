import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import './AdminProductListing.css';
import axios from 'axios';
import Dropdown from '../../../components/Dropdown';

export default function AdminProductListing() {
  const [productList, setProductList] = useState([]);
  const [toDelete, setToDelete] = useState([]);
  const [isCheckAll, setIsCheckAll] = useState(false);
  const [delVisible, setDelVisible] = useState(false);
  const navigate = useNavigate();

  // --- fetchProducts declared first ---
  const fetchProducts = () => {
    axios.get(`http://localhost:3001/products`)
      .then((res) => {
        console.log(res.data.products);
        setProductList(res.data.products);
      })
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setDelVisible(toDelete.length > 0);
  }, [toDelete]);

  const handleSelectAll = () => {
    if (!isCheckAll) {
      setToDelete(productList.map(item => item.product_id));
    } else {
      setToDelete([]);
    }
    setIsCheckAll(!isCheckAll);
  };

  const handleClick = (e) => {
    const { id, checked } = e.target;
    if (checked) {
      setToDelete(prev => [...prev, id]);
    } else {
      setToDelete(prev => prev.filter(item => item !== id));
    }
  };

  const handleDeleteClick = async () => {
    try {
      await Promise.all(toDelete.map(prodId => axios.delete(`http://localhost:3001/products/${prodId}`)));
      setProductList(prev => prev.filter(item => !toDelete.includes(item.product_id)));
      setToDelete([]);
    } catch (err) {
      console.error('Error deleting products:', err);
    }
  };

  const sort = (sortByValue, orderByValue) => {
    axios.get(`http://localhost:3001/products?sort=${sortByValue}&order=${orderByValue}`)
      .then((res) => {
        setProductList(res.data.products);
      });
  };

  return (
    <div className='admin-product-page'>
      <div className="admin-product-header">
        <h1>My Products</h1>
      </div>

      <div className='admin-product-box'>
        <div className='box-top'>
          <div className='bt-left'>
            <h2>{productList.length} Product{productList.length > 1 ? "s" : ""}</h2>
            {sortMenus.map((sortMenu, index) => (
              <Dropdown sortMenus={sortMenu} sortFunction={sort} key={index} />
            ))}
          </div>
          <div className='bt-right'>
            <button className="add-product-btn" onClick={() => navigate('/admin/products/addproduct')}>+ Add a new Product</button>
          </div>
        </div>

        {productList.length > 0 ? (
          <table className='admin-product-table'>
            <thead>
              <tr>
                <th>
                  <input
                    className="select-all"
                    type="checkbox"
                    name="select"
                    onClick={handleSelectAll}
                    checked={isCheckAll}
                  /> Product(s)
                </th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {productList.map((item) => (
                <tr key={item.product_id}>
                  <td>
                    <div className='col1'>
                      <input
                        className="cb-input"
                        id={item.product_id}
                        type="checkbox"
                        name="select"
                        onClick={handleClick}
                        checked={toDelete.includes(item.product_id)}
                      />
                      <div className='product-box'>
                        <div className='pb-left'>
                          <img className="apl-img" src={item.image} alt={item.name} />
                        </div>
                        <div className='pb-right'>
                          <h3 className='product-name'>{item.name}</h3>
                          <p className='product-detail'>Product ID: {item.product_id}</p>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{"₱" + item.price.toFixed(2)}</td>
                  <td>{item.qty}</td>
                  <td>
                    <button onClick={() => navigate(`/admin/products/update/${item.product_id}`)} className='edit-btn'>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <h1>No Products yet</h1>
        )}
      </div>

      {delVisible && (
        <div className='delete-page'>
          <div className='delete-content'>
            <div className='delete-left'>
              <p>{toDelete.length} product(s) to be deleted</p>
            </div>
            <div className='delete-right'>
              <button onClick={handleDeleteClick} className='delete-btn'>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const sortMenus = [
  {
    title: "Name",
    menus: ["Name: A-Z", "Name: Z-A"],
    sortByValue: "name"
  },
  {
    title: "Type",
    menus: ["Type: Show Crops First", "Type: Show Poultry First"],
    sortByValue: "type"
  },
  {
    title: "Price",
    menus: ["Price: Low-High", "Price: High-Low"],
    sortByValue: "price"
  },
  {
    title: "Quantity",
    menus: ["Quantity: Low-High", "Quantity: High-Low"],
    sortByValue: "qty"
  },
];
