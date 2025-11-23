import './Login.css';
import Footer from '../User/footer/Footer';
import { Outlet, Link, useNavigate, Navigate, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import logo from '../../Images/Circular Logo.png';
// IMPORT ADDED: We need this to check if the user is an admin before redirecting
import GetUserRole from '../../components/GetUserRole.js'; 

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation(); 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Check if a token exists
    const isAuthenticated = !!localStorage.getItem('token');

    // EFFECT: Handle Redirect Messages & Cleanup
    useEffect(() => {
        if (location.state?.message) {
            alert(location.state.message);
            localStorage.removeItem('token'); 
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    const handleLogin = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('http://localhost:3001/login', { email, password });
            const token = response.data.token;

            // STEP 1: Save the token
            localStorage.setItem('token', token);

            // STEP 2: Check the Role IMMEDIATELY
            const userRole = GetUserRole(token);

            // STEP 3: Show success
            alert('Login successful');
            setEmail('');
            setPassword('');

            // STEP 4: Smart Navigation
            // 1. If there is a specific history state (user tried to access a protected link), go there.
            if (location.state?.from?.pathname) {
                navigate(location.state.from.pathname, { replace: true });
            } 
            // 2. If the user is an ADMIN, go to the Admin Dashboard
            else if (userRole === 'admin') {
                navigate('/admin/products', { replace: true }); 
            } 
            // 3. Otherwise (Regular User), go to Home
            else {
                navigate('/', { replace: true });
            }

        } catch (err) {
            console.error('Login Error:', err);
            alert('Invalid credentials');
        }
    };

    // Render logic: If already authenticated (and not showing an error), redirect to home
    if (isAuthenticated && !location.state?.message) {
        return <Navigate to="/" />;
    }

    return (
        <>
            <div className="login-page">
                <img 
                    className="login-bg-img" 
                    src="https://wallpapers.com/images/hd/beautiful-countryside-agriculture-ho7hwjfzpuhqtvnm.jpg" 
                    alt="Background"
                />
                <div className="login-box">
                    <img className='logo' src={logo} alt="Logo" />
                    <h2>Login to your account</h2>
                    <form onSubmit={handleLogin}>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            className="email-input" 
                            placeholder='Email' 
                            required 
                        />
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            className="password-input" 
                            placeholder='Password' 
                            required 
                        />
                        <button type="submit" className='login-button'>
                            Login
                        </button>
                    </form>
                    <p>New here? <Link to={`/signup`}>Sign Up</Link></p>
                </div>
            </div>
            <Footer />
            <Outlet />
        </>
    );
}