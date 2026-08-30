import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

function ProtectedRoute({ children }) {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/auth/me', { withCredentials: true })
      .then(() => setIsAuth(true))
      .catch(() => setIsAuth(false));
  }, []);

  if (isAuth === null) {
    return <div className="min-h-screen flex items-center justify-center font-body text-charcoal">Loading...</div>;
  }

  if (isAuth === false) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;