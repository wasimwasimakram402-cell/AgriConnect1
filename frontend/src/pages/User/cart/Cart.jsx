import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Cart.css';
import { jwtDecode } from 'jwt-decode';
import Expire from '../../../components/Expire';


const Cart = () => {
  const [cartList, setCartList] = useState([]);
  const [cartQty, setCartQty] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartEmpty, setIsCartEmpty] = useState(true);
  const [requestMessage, setRequestMessage] = useState('');
  const [key, setKey] = useState(0);
  const [bgColor, setBgColor] = useState("#C62828");
  const shipping = 0;

  const userEmail = jwtDecode(localStorage.getItem('token')).email;

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/cart/?email=${userEmail}`);
        setCartList(res.data.cart_items || []);
        setCartQty(res.data.totalQty || 0);
        setIsCartEmpty(res.data.totalQty === 0);
      } catch (error) {
        console.error(error);
        setIsCartEmpty(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCart();
  }, [userEmail]);

  const getOrderTotal = () => {
    return cartList.reduce((total, item) => total + item.price * item.cart_qty, 0);
  };

  const getSubtotal = () => getOrderTotal() + shipping;

  const updateCartState = (cartItems, totalQty, message, color) => {
    setCartList(cartItems);
    setCartQty(totalQty);
    setIsCartEmpty(totalQty === 0);
    setRequestMessage(message);
    setBgColor(color);
    setKey(prev => prev + 1);
  };

  const addToCart = async (productId) => {
    try {
      const res = await axios.get(`http://localhost:3001/cart/${productId}?email=${userEmail}`);
      updateCartState(res.data.cartItems, res.data.totalCartQty, res.data.message, "#2E7D32");
    } catch (error) {
      if (error.response) {
        const { status, data } = error.response;
        if (status === 409) {
          updateCartState(cartList, cartQty, `${data.message} (Available stock: ${data.quantity_in_stock})`, "#D32F2F");
        } else if (status === 404) {
          updateCartState(data.cartItems, data.totalCartQty, data.message, "#D32F2F");
        } else {
          console.error(error.response.data);
        }
      } else {
        console.error(error.request);
      }
    }
  };

  const removeFromCart = async (productId, clearQty) => {
    try {
      const res = await axios.delete(`http://localhost:3001/cart/${productId}?email=${userEmail}`, {
        params: { clearQty }
      });
      updateCartState(res.data.your_cart.cart_items, res.data.your_cart.total_quantity, res.data.message, "#C62828");
    } catch (error) {
      if (error.response && (error.response.status === 404 || error.response.status === 409)) {
        const data = error.response.data;
        updateCartState(data.your_cart.cart_items, data.your_cart.total_quantity, data.message, "#D32F2F");
      } else {
        console.error(error);
      }
    }
  };

  const checkoutCart = async () => {
    if (cartQty === 0) {
      setRequestMessage("Shopping cart is empty!");
      setBgColor("#D32F2F");
      setKey(prev => prev + 1);
      return;
    }
    try {
      const res = await axios.post(`http://localhost:3001/orders?email=${userEmail}`);
      updateCartState([], 0, res.data.message, "#2E7D32");
    } catch (error) {
      if (error.response && (error.response.status === 409 || error.response.status === 404)) {
        setRequestMessage(error.response.data.message);
        setBgColor("#D32F2F");
        setKey(prev => prev + 1);
      } else {
        console.error(error);
      }
    }
  };

  const clearCart = async () => {
    try {
      const res = await axios.delete(`http://localhost:3001/clearcart?email=${userEmail}`);
      updateCartState([], 0, res.data.message, "#C62828");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div id="shopping-cart">
      <span id="cart-title">Shopping Cart (Total: {cartQty})</span>
      <div id="cart-summary-container">
        <div id="cart-items">
          {isLoading && <h4>Loading...</h4>}
          {!isLoading && isCartEmpty && <h3>Your cart is empty!</h3>}
          {!isLoading && !isCartEmpty &&
            cartList.map((item, index) => (
              <div className="cart-card" id={item.id} key={index}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-name">{item.name}</div>
                <button onClick={() => removeFromCart(item.product_id, 'false')} className="remove-from-cart">-</button>
                <div>QTY: {item.cart_qty}</div>
                <button onClick={() => addToCart(item.product_id)} className="remove-from-cart">+</button>
                <button onClick={() => removeFromCart(item.product_id, 'true')} className="remove-from-cart end">X</button>
              </div>
            ))
          }
          {!isCartEmpty && <button onClick={clearCart} className="clear-cart">Clear Cart</button>}
        </div>
        <div id="summary">
          <div id="summary-container">
            <h2>Summary</h2>
            <p>Order Total: &#8369;{getOrderTotal().toFixed(2)}</p>
            <p>Shipping: &#8369;{shipping.toFixed(2)}</p>
            <p>Subtotal: &#8369;{getSubtotal().toFixed(2)}</p>
          </div>
          <button onClick={checkoutCart}>CHECKOUT</button>
        </div>
      </div>
      <Expire delay={3000} text={requestMessage} bgColor={bgColor} expireKey={key} />
    </div>
  );
};

export default Cart;
