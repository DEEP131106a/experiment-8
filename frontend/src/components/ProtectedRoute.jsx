import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute Component
 * Ensures only authenticated users can access protected pages
 * If no token exists, redirects to login
 */
const ProtectedRoute = ({ children, requiredRole = null }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');

    // Redirect to login if no token
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Check role-specific access if required
    if (requiredRole && userRole !== requiredRole) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center space-y-4">
                    <h1 className="text-2xl font-bold text-red-500">Access Denied</h1>
                    <p className="text-text-dim">Your current role doesn't have access to this page.</p>
                    <p className="text-sm text-text-dim">Required: {requiredRole} | Current: {userRole}</p>
                </div>
            </div>
        );
    }

    return children;
};

export default ProtectedRoute;
