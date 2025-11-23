import './Login.css';
import Footer from '../User/footer/Footer';
import { Outlet, Link, useNavigate, Navigate, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import logo from '../../Images/Circular Logo.png';

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation(); // Needed to receive messages from RequireAuth
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Check if a token exists
    const isAuthenticated = !!localStorage.getItem('token');

    // EFFECT 1: Handle Redirect Messages & Cleanup
    useEffect(() => {
        // If RequireAuth sent us here with a message (e.g., "Login Timeout")
        if (location.state?.message) {
            alert(location.state.message);
            localStorage.removeItem('token'); // Clear the bad token immediately
            
            // Clear the browser history state so the alert doesn't show again on refresh
            window.history.replaceState({}, document.title);
            // We don't need to force reload; React will re-render because we modified storage/state
        }
    }, [location]);

    const handleLogin = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('http://localhost:3001/login', { email, password });
            const token = response.data.token;

            // STEP 1: Save the token FIRST
            localStorage.setItem('token', token);

            // STEP 2: Show success
            alert('Login successful');

            // STEP 3: Clear form
            setEmail('');
            setPassword('');

            // STEP 4: Navigate (Do NOT use window.location.reload)
            // If the user tried to go to a specific page before logging in, send them there.
            // Otherwise, go to home.
            const from = location.state?.from?.pathname || "/";
            navigate(from, { replace: true });

        } catch (err) {
            console.error('Login Error:', err);
            alert('Invalid credentials');
        }
    };

    // Render logic
    // If authenticated AND we aren't currently clearing a bad token (no message in state), redirect to home.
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