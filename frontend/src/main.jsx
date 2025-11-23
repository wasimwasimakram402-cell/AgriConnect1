import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/Home/HomePage.jsx'
import Root from './pages/Root.jsx'
import Login from './pages/Login/Login.jsx'
import SignUp from './pages/Signup/SignUp.jsx'
import Orders from './pages/User/ManageOrders/Orders.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import ProductListing from './pages/User/product/ProductListing.jsx'
import AdminProductListing from './pages/Admin/Products/AdminProductListing.jsx'
import AddProduct from './pages/Admin/Products/AddProduct.jsx'
import Cart from './pages/User/cart/Cart.jsx'
import UpdateProduct from './pages/Admin/Products/UpdateProduct.jsx'
import { UnauthorizedPage } from './pages/Error/UnauthorizedPage.jsx'
import { NotFound } from './pages/Error/NotFoundPage.jsx'
import AdminInfo from './pages/Admin/Accounts/AdminInfo.jsx'
import AdminOrderListing from './pages/Admin/Orders/AdminOrderListing.jsx'
import UserList from './pages/Admin/ManageUsers/UserList.jsx'
import UserProfile from './pages/User/Account/UserProfile/UserProfile.jsx'
import AdminReports from './pages/Admin/SalesReport/SalesFunctionality.jsx'

const roles = ['user', 'admin']

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <RequireAuth redirectTo="/login" role={roles}>
        <Home />
      </RequireAuth>
    ),
  },
  { path: '/not-found', element: <NotFound /> },
  { path: '/unauthorized', element: <UnauthorizedPage /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <SignUp /> },
  {
    path: '/shop',
    element: (
      <RequireAuth redirectTo="/login" role={['user']}>
        <Root />
      </RequireAuth>
    ),
    children: [
      { path: '/shop', element: <ProductListing /> },
      { path: '/shop/orders', element: <Orders /> },
      { path: '/shop/cart', element: <Cart /> },
    ],
  },
  {
    path: '/account',
    element: (
      <RequireAuth redirectTo="/login" role={['user']}>
        <Root />
      </RequireAuth>
    ),
    children: [{ path: '/account', element: <UserProfile /> }],
  },
  {
    path: '/admin',
    element: (
      <RequireAuth redirectTo="/unauthorized" role={['admin']}>
        <Root />
      </RequireAuth>
    ),
    children: [
      { path: '/admin/users', element: <UserList /> },
      { path: '/admin/products', element: <AdminProductListing /> },
      { path: '/admin/products/addproduct', element: <AddProduct /> },
      { path: '/admin/products/update/:product_id', element: <UpdateProduct /> },
      { path: '/admin/orders', element: <AdminOrderListing /> },
      { path: '/admin/reports', element: <AdminReports /> },
      { path: '/admin/account', element: <AdminInfo /> },
    ],
  },
  {
    path: '*', // 404 Error for any other routes
    element: <NotFound />,
  },
])

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <RouterProvider router={router} future={{ v7_startTransition: true }} />
  </React.StrictMode>
)
