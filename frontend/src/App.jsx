import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import useAuth from './hooks/useAuth';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Records from './pages/Records';

// Components
import Layout from './components/Layout';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-surface">
        <div className="text-center p-8 bg-surface-container-lowest shadow-ambient rounded-xl border border-outline-variant/20">
          <h2 className="text-2xl font-manrope font-bold text-on-surface mb-2">Access Restricted</h2>
          <p className="text-on-surface-variant font-inter text-sm mb-6">Your current role access (<span className="font-bold">{user.role}</span>) does not permit viewing this dashboard.</p>
          <button onClick={() => window.location.href='/login'} className="btn-secondary">Return</button>
        </div>
      </div>
    );
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['Viewer', 'Analyst', 'Admin']}>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/records" 
            element={
              <ProtectedRoute allowedRoles={['Analyst', 'Admin']}>
                <Layout>
                  <Records />
                </Layout>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
