import { jwtDecode } from 'jwt-decode';

export default function GetUserRole(token) {
  let isAuthenticated = !!token;
  let userRole = null;

  if (isAuthenticated) {
    try {
      const decodedToken = jwtDecode(token);
      userRole = decodedToken.user_type;
    } catch (error) {
      console.error("Invalid token:", error);
      userRole = null;
    }
  }

  return userRole;
}
