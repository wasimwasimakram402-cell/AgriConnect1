import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Home from './pages/Home/HomePage.js';
import Root from './pages/Root';
import Login from './pages/Login/Login';
import SignUp from './pages/Signup/SignUp.js';
import Orders from './pages/User/ManageOrders/Orders.js';
import RequireAuth from './components/RequireAuth';
import ProductListing from './pages/User/product/ProductListing';
import AdminProductListing from './pages/Admin/Products/AdminProductListing.js';
import AddProduct from './pages/Admin/Products/AddProduct.js';
import Cart from './pages/User/cart/Cart.js';
import UpdateProduct from './pages/Admin/Products/UpdateProduct.js';
import { UnauthorizedPage } from './pages/Error/UnauthorizedPage.js';
import { NotFound } from './pages/Error/NotFoundPage.js';
import AdminInfo from './pages/Admin/Accounts/AdminInfo.js';
import AdminOrderListing from './pages/Admin/Orders/AdminOrderListing.js';
import UserList from './pages/Admin/ManageUsers/UserList.js';
import UserProfile from './pages/User/Account/UserProfile/UserProfile.js';
import AdminReports from './pages/Admin/SalesReport/SalesFunctionality.js';


const router = createBrowserRouter([
  {
  path: '/',
  element: <Home />, // Removed RequireAuth so everyone can see it
},
  { path: '/not-found', element: <NotFound /> },
  { path: '/unauthorized', element: <UnauthorizedPage /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <SignUp /> },
  {
    path: '/shop',
    element: (
      <RequireAuth redirectTo="/login" role="user">
        <Root />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <ProductListing /> }, // Added 'index: true' for clarity
      { path: 'orders', element: <Orders /> },       // Removed leading slash
      { path: 'cart', element: <Cart /> },           // Removed leading slash
    ],
  },
  {
    path: '/account',
    element: (
      <RequireAuth redirectTo="/login" role="user">
        <Root />
      </RequireAuth>
    ),
    children: [{ index: true, element: <UserProfile /> }], // Added 'index: true'
  },
  {
    path: '/admin',
    element: (
      <RequireAuth redirectTo="/unauthorized" role="admin">
        <Root />
      </RequireAuth>
    ),
    children: [
      { path: 'users', element: <UserList /> },
      { path: 'products', element: <AdminProductListing /> },
      { path: 'products/addproduct', element: <AddProduct /> },
      { path: 'products/update/:product_id', element: <UpdateProduct /> },
      { path: 'orders', element: <AdminOrderListing /> },
      { path: 'reports', element: <AdminReports /> },
      { path: 'account', element: <AdminInfo /> },
    ],
  },
  {
    path: '*', // 404 Error for any other routes
    element: <NotFound />,
  },
],
{
  // FIX: This flag suppresses the React Router v7 transition warning
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  },
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);