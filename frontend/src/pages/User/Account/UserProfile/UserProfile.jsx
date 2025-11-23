import React, { useEffect, useState } from 'react';
import PurchaseHistory from './PurchaseHistory';
import './UserProfile.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import Expire from '../../../../components/Expire';

const UserProfile = () => {
  const navigate = useNavigate();

  // User state
  const [user, setUser] = useState({});
  const [formData, setFormData] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  // Purchase history
  const [purchasedProducts, setPurchasedProducts] = useState([]);

  // Popup notification
  const [key, setKey] = useState(0);
  const [requestMessage, setRequestMessage] = useState('');
  const [bgColor, setBgColor] = useState('#0A6847');

  // Pagination (optional if needed)
  const _itemsPerPage = 5;

  // Decode user email from token
  const userEmail = jwtDecode(localStorage.getItem('token')).email;

  
// Fetch both user and orders using Promise.all on mount or when userEmail changes
useEffect(() => {
  const fetchUserData = async () => {
    try {
      const [userRes, ordersRes] = await Promise.all([
        axios.get(`http://localhost:3001/user?email=${encodeURIComponent(userEmail)}`),
        axios.get(`http://localhost:3001/orders?email=${encodeURIComponent(userEmail)}`)
      ]);

      const fetchedUser = userRes.data.user && userRes.data.user[0];
      if (fetchedUser) {
        setUser(fetchedUser);
        setFormData(fetchedUser);
      }

      setPurchasedProducts(ordersRes.data.transactions || []);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  if (userEmail) {
    fetchUserData();
  }
}, [userEmail]);

  // Handle logout
  const handleSignOut = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3001/user', formData);

      setUser(formData);
      setIsEditing(false);
      setRequestMessage(res.data.message || 'Profile updated successfully!');
      setBgColor('#0A6847');
      setKey((prev) => prev + 1);
    } catch (error) {
      setRequestMessage(
        `Failed to update personal info! ${
          error.response ? `(Error: ${error.response.status})` : ''
        }`
      );
      setBgColor('#D32F2F');
      setKey((prev) => prev + 1);
      console.error('Update error:', error);
    }
  };

  // Handle cancel edit
  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  return (
    <div className="user-profile">
      <img
        src="https://via.placeholder.com/150"
        alt={`${user.first_name || ''} ${user.last_name || ''}'s profile`}
        className="profile-picture"
      />
      <h2>{isEditing ? 'Edit Profile' : 'Profile'}</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={formData.first_name || ''}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="middle_name"
              placeholder="Middle Name"
              value={formData.middle_name || ''}
              onChange={handleChange}
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={formData.last_name || ''}
              onChange={handleChange}
              required
            />
          </label>
          <div className="btn-container">
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit">Save</button>
          </div>
        </form>
      ) : (
        <div>
          <div className="user-info">
            <p>
              <strong>Full Name:</strong> {user.first_name} {user.middle_name} {user.last_name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button className="logout-button" onClick={handleSignOut}>
              Logout
            </button>
          </div>
          <hr />
          <PurchaseHistory items={purchasedProducts} />
        </div>
      )}

      {/* Popup notification */}
      <Expire delay={3000} text={requestMessage} bgColor={bgColor} expireKey={key} />
    </div>
  );
};

export default UserProfile;
