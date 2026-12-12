import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../config/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCars: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalReviews: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [carsRes, ordersRes, reviewsRes] = await Promise.all([
        api.get('/api/cars'),
        api.get('/api/orders', config),
        api.get('/api/reviews/admin/all', config)
      ]);

      setStats({
        totalCars: carsRes.data.length,
        totalOrders: ordersRes.data.length,
        pendingOrders: ordersRes.data.filter(o => o.status === 'pending').length,
        totalReviews: reviewsRes.data.length
      });

      setRecentOrders(ordersRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="admin-dashboard container">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Cars</h3>
          <p className="stat-number">{stats.totalCars}</p>
          <Link to="/admin/add-car" className="stat-link">Add New Car</Link>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">{stats.totalOrders}</p>
          <Link to="/admin/orders" className="stat-link">View All Orders</Link>
        </div>
        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p className="stat-number">{stats.pendingOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Total Reviews</h3>
          <p className="stat-number">{stats.totalReviews}</p>
          <Link to="/admin/reviews" className="stat-link">Manage Reviews</Link>
        </div>
      </div>

      <div className="recent-orders card">
        <h2>Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Car</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order._id}>
                  <td>{order.customerName}</td>
                  <td>{order.car?.brand} {order.car?.model}</td>
                  <td>₦{order.totalPrice.toLocaleString()}</td>
                  <td><span className={`status-badge ${order.status}`}>{order.status}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
