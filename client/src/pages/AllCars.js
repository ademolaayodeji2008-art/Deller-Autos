import React, { useState, useEffect } from 'react';
import api from '../config/api';
import CarCard from '../components/CarCard';
import './AllCars.css';

function AllCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await api.get('/api/cars');
      setCars(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Error fetching cars:', error);
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCars = cars.filter(car => {
    if (filter === 'all') return true;
    if (filter === 'automatic') return car.transmission === 'Automatic';
    if (filter === 'manual') return car.transmission === 'Manual';
    if (filter === 'petrol') return car.fuelType === 'Petrol';
    if (filter === 'diesel') return car.fuelType === 'Diesel';
    return true;
  });

  if (loading) {
    return <div className="loading">Loading cars...</div>;
  }

  return (
    <div className="all-cars-page">
      <div className="container">
        {/* Header */}
        <div className="page-header-section">
          <h1>Explore Our Collection</h1>
          <p>Find your dream car from our premium selection</p>
        </div>

        {/* Filters */}
        <div className="filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Cars ({cars.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'automatic' ? 'active' : ''}`}
            onClick={() => setFilter('automatic')}
          >
            Automatic
          </button>
          <button 
            className={`filter-btn ${filter === 'manual' ? 'active' : ''}`}
            onClick={() => setFilter('manual')}
          >
            Manual
          </button>
          <button 
            className={`filter-btn ${filter === 'petrol' ? 'active' : ''}`}
            onClick={() => setFilter('petrol')}
          >
            Petrol
          </button>
          <button 
            className={`filter-btn ${filter === 'diesel' ? 'active' : ''}`}
            onClick={() => setFilter('diesel')}
          >
            Diesel
          </button>
        </div>

        {/* Cars Grid */}
        {filteredCars.length === 0 ? (
          <div className="no-cars-message">
            <h3>No cars found</h3>
            <p>Check back later for new arrivals!</p>
          </div>
        ) : (
          <div className="cars-grid">
            {filteredCars.map(car => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AllCars;
