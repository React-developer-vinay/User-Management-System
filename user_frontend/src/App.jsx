import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Displaypage from './Displaypage'
import Addpage from './Addpage'
import Edituser from './Edituser'
import AdminPanel from './AdminPanel'
import Navbar from './Navbar'
import LoginPage from './LoginPage'
import RegisterPage from './RegisterPage'
import { AuthProvider, useAuth } from './AuthContext'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Admin Protected Route Component
const AdminProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading, isAdmin } = useAuth();
  
  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (!isAdmin) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center" role="alert">
          <h4 className="alert-heading">Access Denied!</h4>
          <p>Only administrators can access this page.</p>
          <hr />
          <p className="mb-0">You have limited access. Contact an admin for more permissions.</p>
        </div>
      </div>
    );
  }
  
  return children;
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to="/" /> : <RegisterPage />} 
        />
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/" /> : <LoginPage />} 
        />
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Displaypage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/addpage" 
          element={
            <AdminProtectedRoute>
              <Addpage />
            </AdminProtectedRoute>
          } 
        />
        <Route 
          path="edit/:id" 
          element={
            <AdminProtectedRoute>
              <Edituser />
            </AdminProtectedRoute>
          } 
        />
        <Route 
          path="/admin-panel" 
          element={
            <AdminProtectedRoute>
              <AdminPanel />
            </AdminProtectedRoute>
          } 
        />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

export default App
