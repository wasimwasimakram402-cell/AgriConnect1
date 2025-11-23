import { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

export default function RequireAuth({ children, role }) {
    const location = useLocation();
    
    // State to track the result of our check
    const [authStatus, setAuthStatus] = useState({
        isChecked: false,   // Have we finished checking?
        isAuthorized: false, // Is the user allowed?
        redirectTo: null,    // Where should they go if failed?
        message: null        // Error message to show
    });

    useEffect(() => {
        // Function to check authentication
        const checkAuth = () => {
        // We do all "Side Effects" (reading localStorage, checking Time) inside useEffect
        const token = localStorage.getItem('token');

        // 1. No Token Found
        if (!token) {
            setAuthStatus({ 
                isChecked: true, 
                isAuthorized: false, 
                redirectTo: '/login',
                message: null 
            });
            return;
        }

        try {
            const decodedToken = jwtDecode(token);
            const currentTime = Date.now() / 1000; // It is safe to use Date.now() inside useEffect

            // 2. Token Expired
            if (decodedToken.exp < currentTime) {
                setAuthStatus({ 
                    isChecked: true, 
                    isAuthorized: false, 
                    redirectTo: '/login', 
                    message: 'Login Timeout! Please login again.' 
                });
                return;
            }

            // 3. Unauthorized Role
            if (role && !role.includes(decodedToken.user_type)) {
                setAuthStatus({ 
                    isChecked: true, 
                    isAuthorized: false, 
                    redirectTo: '/unauthorized', 
                    message: null 
                });
                return;
            }

            // 4. Success - All checks passed
            setAuthStatus({ 
                isChecked: true, 
                isAuthorized: true, 
                redirectTo: null, 
                message: null 
            });

        } catch (error) {
            // 5. Invalid/Corrupt Token
            console.error("Token error:", error);
            setAuthStatus({ 
                isChecked: true, 
                isAuthorized: false, 
                redirectTo: '/login', 
                message: 'Invalid session.' 
            });
        }
        };
        
        checkAuth();
    }, [role]); // Re-run this effect only if the required 'role' changes

    // --- RENDER PHASE (Must be Pure) ---

    // 1. While checking, show nothing (or you can return a <Spinner />)
    if (!authStatus.isChecked) {
        return null; 
    }

    // 2. If the check failed, Redirect
    if (!authStatus.isAuthorized) {
        return <Navigate 
            to={authStatus.redirectTo} 
            state={authStatus.message ? { message: authStatus.message, from: location } : { from: location }} 
            replace 
        />;
    }

    // 3. If authorized, render the page
    return children;
}