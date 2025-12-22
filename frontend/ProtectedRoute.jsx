import React, { useContext, useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function ProtectedRoute({ children }) {
    const { user, loading } = useContext(AuthContext);
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token && !user) {
            setIsChecking(false);
            return;
        }
        setIsChecking(false);
    }, [user]);

    if (loading || isChecking) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/signin" replace />;
    }

    return children;
}

export default ProtectedRoute;