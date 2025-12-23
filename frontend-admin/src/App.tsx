import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RestaurantForm from './pages/RestaurantForm';
import AdminOrders from './pages/Orders';
import MenuManagement from './pages/MenuManagement';

function App() {
  const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
    const token = localStorage.getItem('admin_token');
    return token ? children : <Navigate to="/" />;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/orders" element={<PrivateRoute><AdminOrders /></PrivateRoute>} />
        <Route path="/restaurants/new" element={<PrivateRoute><RestaurantForm /></PrivateRoute>} />
        <Route path="/restaurants/:id/menu" element={<PrivateRoute><MenuManagement /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
