import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../config/api';
import { getImageUrl } from '../../utils/imageHelper';
import './AdminTables.css';

function ManageCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await api.get('/api/cars');
      setCars(response.data);
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, carName) => {
    if (window.confirm(`Are you sure you want to delete ${carName}?`)) {
      try {
        const token = localStorage.getItem('adminToken');
        await api.delete(`/api/cars/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Remove from state
        setCars(cars.filter(car => car._id !== id));
        alert('Car deleted successfully!');
      } catch (error) {
        console.error('Error deleting car:', error);
        alert('Failed to delete car. Please try again.');
      }
    }
  };

  if (loading) return <div className="loading">Loading cars...</div>;

  return (
    <div className="admin-page container">
      <div className="page-header">
        <h1>Manage Cars</h1>
        <Link to="/admin/add-car" className="btn btn-primary">
          Add New Car
        </Link>
      </div>

      {cars.length === 0 ? (
        <div className="card">
          <p>No cars available. Add your first car!</p>
        </div>
      ) : (
        <div className="table-container card">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Brand & Model</th>
                <th>Year</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car._id}>
                  <td>
                    <img 
                      src={getImageUrl(car.images[0])} 
                      alt={`${car.brand} ${car.model}`}
                      style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '4px' }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/80x60?text=No+Image';
                      }}
                    />
                  </td>
                  <td>
                    <strong>{car.brand} {car.model}</strong>
                  </td>
                  <td>{car.year}</td>
                  <td>₦{car.price.toLocaleString()}</td>
                  <td>{car.stock}</td>
                  <td>
                    <span className={`status-badge ${car.isAvailable ? 'approved' : 'pending'}`}>
                      {car.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Link 
                        to={`/admin/edit-car/${car._id}`} 
                        className="btn btn-sm btn-secondary"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(car._id, `${car.brand} ${car.model}`)}
                        className="btn btn-sm btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ManageCars;
