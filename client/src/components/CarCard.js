import React from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/imageHelper';
import './CarCard.css';

function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-card-image">
        <img 
          src={getImageUrl(car.images[0])} 
          alt={`${car.brand} ${car.model}`}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=Car+Image';
          }}
        />
      </div>
      
      <div className="car-card-content">
        <div className="car-card-header">
          <h3 className="car-card-title">{car.brand} {car.model}</h3>
          <span className="car-card-year">{car.year}</span>
        </div>
        
        <div className="car-card-price">₦{car.price.toLocaleString()}</div>
        
        <div className="car-card-specs">
          <span className="spec-badge">{car.transmission}</span>
          <span className="spec-badge">{car.fuelType}</span>
        </div>
        
        <Link to={`/car/${car._id}`} className="car-card-button">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CarCard;
