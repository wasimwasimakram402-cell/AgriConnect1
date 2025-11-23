import Header from './User/header/Header.jsx';
import Footer from './User/footer/Footer';
import { Outlet } from 'react-router-dom'; // Standardized to react-router-dom
import GetUserRole from '../components/GetUserRole.js';
import AdminHeader from './Admin/Header/AdminHeader.jsx';

export default function Root() {
    // userRole is the role of logged in user ('user' or 'admin')
    const userRole = GetUserRole(localStorage.getItem('token'));

    return (
        <>
            {/* Logic: If role is STRICTLY admin, show AdminHeader. Everyone else gets User Header */}
            {userRole === "admin" ? <AdminHeader/> : <Header/>}
            
            <div className='root-content'>
                <Outlet />
            </div>
            <Footer />
        </>
    )
}