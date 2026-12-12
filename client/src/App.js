import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import AllCars from './pages/AllCars';
import CarDetails from './pages/CarDetails';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddCar from './pages/admin/AddCar';
import EditCar from './pages/admin/EditCar';
import ManageCars from './pages/admin/ManageCars';
import Orders from './pages/admin/Orders';
import Reviews from './pages/admin/Reviews';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  useEffect(() => {
    // Force scroll to top on mount
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/cars" element={<AllCars />} />
            <Route path="/car/:id" element={<CarDetails />} />
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            } />
            <Route path="/admin/add-car" element={
              <PrivateRoute>
                <AddCar />
              </PrivateRoute>
            } />
            <Route path="/admin/cars" element={
              <PrivateRoute>
                <ManageCars />
              </PrivateRoute>
            } />
            <Route path="/admin/edit-car/:id" element={
              <PrivateRoute>
                <EditCar />
              </PrivateRoute>
            } />
            <Route path="/admin/orders" element={
              <PrivateRoute>
                <Orders />
              </PrivateRoute>
            } />
            <Route path="/admin/reviews" element={
              <PrivateRoute>
                <Reviews />
              </PrivateRoute>
            } />
          </Routes>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
